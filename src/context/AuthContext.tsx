import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types';

interface StoredUser extends User {
  password: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, phone?: string) => Promise<boolean>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<Omit<User, 'id' | 'email'>>) => Promise<void>;
  resetPassword: (email: string, password: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USERS_KEY = 'autorent_users';
const USER_KEY = 'autorent_current_user';

const getUsers = async (): Promise<StoredUser[]> => {
  const value = await AsyncStorage.getItem(USERS_KEY);
  return value ? JSON.parse(value) : [];
};

const publicUser = (account: StoredUser): User => ({
  id: account.id,
  name: account.name,
  email: account.email,
  phone: account.phone,
  city: account.city,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const restore = async () => {
      try {
        const value = await AsyncStorage.getItem(USER_KEY);
        if (value) setUser(JSON.parse(value));
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    restore();
  }, []);

  const saveUser = async (account: User) => {
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(account));
    setUser(account);
  };

  const login = async (email: string, password: string) => {
    const users = await getUsers();
    const account = users.find(
      item =>
        item.email === email.trim().toLowerCase() &&
        item.password === password
    );

    if (!account) return false;

    await saveUser(publicUser(account));
    return true;
  };

  const register = async (
    name: string,
    email: string,
    password: string,
    phone = ''
  ) => {
    const users = await getUsers();
    const normalizedEmail = email.trim().toLowerCase();

    if (users.some(item => item.email === normalizedEmail)) {
      return false;
    }

    const account: StoredUser = {
      id: Date.now().toString(),
      name: name.trim(),
      email: normalizedEmail,
      password,
      phone,
      city: 'Almaty',
    };

    await AsyncStorage.setItem(
      USERS_KEY,
      JSON.stringify([...users, account])
    );

    await saveUser(publicUser(account));
    return true;
  };

  const logout = async () => {
    await AsyncStorage.removeItem(USER_KEY);
    setUser(null);
  };

  const updateProfile = async (
    data: Partial<Omit<User, 'id' | 'email'>>
  ) => {
    if (!user) return;

    const updated = { ...user, ...data };
    const users = await getUsers();

    const nextUsers = users.map(item =>
      item.id === user.id ? { ...item, ...data } : item
    );

    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(nextUsers));
    await saveUser(updated);
  };

  const resetPassword = async (email: string, password: string) => {
    const users = await getUsers();
    const normalizedEmail = email.trim().toLowerCase();

    if (!users.some(item => item.email === normalizedEmail)) {
      return false;
    }

    const updated = users.map(item =>
      item.email === normalizedEmail ? { ...item, password } : item
    );

    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(updated));
    return true;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateProfile,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('AuthProvider is missing');
  return context;
}
