import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Car } from '../types';
import { useAuth } from './AuthContext';

interface FavoritesContextType {
  favorites: Car[];
  toggleFavorite: (car: Car) => void;
  isFavorite: (id: string) => boolean;
  removeFavorite: (id: string) => void;
  clearFavorites: () => void;
}

const FavoritesContext =
  createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const key = 'autorent_favorites_' + (user?.id ?? 'guest');

  const [favorites, setFavorites] = useState<Car[]>([]);
  const [loadedKey, setLoadedKey] = useState('');

  useEffect(() => {
    let active = true;

    AsyncStorage.getItem(key)
      .then(value => {
        if (active) {
          setFavorites(value ? JSON.parse(value) : []);
          setLoadedKey(key);
        }
      })
      .catch(console.log);

    return () => { active = false; };
  }, [key]);

  useEffect(() => {
    if (loadedKey === key) {
      AsyncStorage.setItem(key, JSON.stringify(favorites))
        .catch(console.log);
    }
  }, [favorites, loadedKey, key]);

  const toggleFavorite = (car: Car) => {
    if (loadedKey !== key) return;

    setFavorites(previous =>
      previous.some(item => item.id === car.id)
        ? previous.filter(item => item.id !== car.id)
        : [...previous, car]
    );
  };

  const isFavorite = (id: string) =>
    loadedKey === key && favorites.some(item => item.id === id);

  const removeFavorite = (id: string) => {
    if (loadedKey !== key) return;
    setFavorites(previous => previous.filter(item => item.id !== id));
  };

  const clearFavorites = () => {
    if (loadedKey === key) setFavorites([]);
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites: loadedKey === key ? favorites : [],
        toggleFavorite,
        isFavorite,
        removeFavorite,
        clearFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('FavoritesProvider is missing');
  return context;
}
