import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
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

type Props = NativeStackScreenProps<RootStackParamList, 'ForgotPassword'>;

export default function ForgotPasswordScreen({ navigation }: Props) {
  const { resetPassword } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleReset = async () => {
    setError('');

    if (!email.trim() || !password || !confirm) {
      setError('Please complete all fields.');
      return;
    }

    if (password.length < 6) {
      setError('Password must contain at least 6 characters.');
      return;
    }

    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      const result = await resetPassword(email, password);

      if (result) {
        setSuccess(true);
      } else {
        setError('Account not found.');
      }
    } catch {
      setError('Unable to reset password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Reset Password" />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.iconBox}>
          <Ionicons
            name={success ? 'checkmark-circle-outline' : 'key-outline'}
            size={58}
            color={success ? COLORS.success : COLORS.primary}
          />
        </View>

        <Text style={styles.title}>
          {success ? 'Password Updated!' : 'Forgot Password?'}
        </Text>

        <Text style={styles.subtitle}>
          {success
            ? 'Your password has been changed successfully.'
            : 'Enter your registered email and create a new password.'}
        </Text>

        {success ? (
          <CustomButton
            title="Back to Sign In"
            onPress={() => navigation.replace('Login')}
            style={{ marginTop: 32 }}
          />
        ) : (
          <View style={styles.form}>
            <View style={styles.notice}>
              <Text style={styles.noticeText}>
                Demo mode: password reset is local and does not send an email.
              </Text>
            </View>

            <CustomInput
              label="Email Address"
              icon="mail-outline"
              placeholder="example@email.com"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />

            <CustomInput
              label="New Password"
              icon="lock-closed-outline"
              placeholder="Enter new password"
              value={password}
              onChangeText={setPassword}
              password
            />

            <CustomInput
              label="Confirm Password"
              icon="lock-closed-outline"
              placeholder="Repeat new password"
              value={confirm}
              onChangeText={setConfirm}
              password
            />

            {!!error && <Text style={styles.error}>{error}</Text>}

            <CustomButton
              title="Reset Password"
              onPress={handleReset}
              loading={loading}
            />
          </View>
        )}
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
    paddingTop: 36,
  },
  iconBox: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: COLORS.lightBlue,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  title: {
    fontSize: 29,
    fontWeight: '900',
    color: COLORS.text,
    textAlign: 'center',
    marginTop: 26,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.muted,
    textAlign: 'center',
    lineHeight: 23,
    marginTop: 12,
  },
  form: {
    marginTop: 30,
  },
  notice: {
    backgroundColor: COLORS.lightBlue,
    borderRadius: 12,
    padding: 12,
    marginBottom: 18,
  },
  noticeText: {
    color: COLORS.primaryDark,
    fontSize: 12,
    lineHeight: 18,
  },
  error: {
    color: COLORS.error,
    marginBottom: 14,
    fontSize: 13,
  },
});
