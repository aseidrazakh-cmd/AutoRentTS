import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useAuth } from '../context/AuthContext';
import { COLORS } from '../theme/colors';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import ScreenHeader from '../components/ScreenHeader';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

export default function RegisterScreen({ navigation }: Props) {
  const { register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async () => {
    setError('');

    if (!name.trim() || !email.trim() || !phone.trim() || !password) {
      setError('Please complete all fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must contain at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (!accepted) {
      setError('Please confirm that you understand this is a demo.');
      return;
    }

    setLoading(true);

    try {
      const success = await register(name, email, password, phone);

      if (success) {
        navigation.reset({
          index: 0,
          routes: [{ name: 'MainTabs' }],
        });
      } else {
        setError('This email is already registered.');
      }
    } catch {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Create Account" />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.iconBox}>
          <Ionicons name="person-add-outline" size={36} color={COLORS.primary} />
        </View>

        <Text style={styles.title}>Join AutoRent</Text>
        <Text style={styles.subtitle}>
          Create your account and start your journey.
        </Text>

        <View style={styles.form}>
          <CustomInput
            label="Full Name"
            icon="person-outline"
            placeholder="Enter your name"
            value={name}
            onChangeText={setName}
          />

          <CustomInput
            label="Email Address"
            icon="mail-outline"
            placeholder="example@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <CustomInput
            label="Phone Number"
            icon="call-outline"
            placeholder="+7 700 000 00 00"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />

          <CustomInput
            label="Password"
            icon="lock-closed-outline"
            placeholder="Create a password"
            value={password}
            onChangeText={setPassword}
            password
          />

          <CustomInput
            label="Confirm Password"
            icon="lock-closed-outline"
            placeholder="Repeat your password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            password
          />

          <TouchableOpacity
            style={styles.terms}
            onPress={() => setAccepted(!accepted)}
          >
            <Ionicons
              name={accepted ? 'checkbox' : 'square-outline'}
              size={23}
              color={COLORS.primary}
            />
            <Text style={styles.termsText}>
              I understand this is a demo application.
            </Text>
          </TouchableOpacity>

          {!!error && <Text style={styles.error}>{error}</Text>}

          <CustomButton
            title="Create Account"
            onPress={handleRegister}
            loading={loading}
          />

          <View style={styles.bottom}>
            <Text style={styles.bottomText}>Already have an account? </Text>

            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.link}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  content: {
    padding: 24,
    paddingBottom: 36,
  },
  iconBox: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: COLORS.lightBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  title: {
    fontSize: 30,
    fontWeight: '900',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.muted,
    marginTop: 8,
  },
  form: {
    marginTop: 26,
  },
  terms: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 22,
  },
  termsText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.muted,
  },
  error: {
    color: COLORS.error,
    fontSize: 13,
    marginBottom: 14,
  },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginTop: 25,
  },
  bottomText: {
    color: COLORS.muted,
    fontSize: 14,
  },
  link: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 14,
  },
});
