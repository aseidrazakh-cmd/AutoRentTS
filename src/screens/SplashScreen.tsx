import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useAuth } from '../context/AuthContext';
import { COLORS } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export default function SplashScreen({ navigation }: Props) {
  const { user, loading } = useAuth();

  useEffect(() => {
    if (loading) return;

    const timer = setTimeout(() => {
      if (user) {
        navigation.replace('MainTabs');
      } else {
        navigation.replace('Onboarding');
      }
    }, 1800);

    return () => clearTimeout(timer);
  }, [user, loading, navigation]);

  return (
    <LinearGradient
      colors={[COLORS.secondary, COLORS.primary]}
      style={styles.container}
    >
      <View style={styles.logo}>
        <Ionicons name="car-sport" size={70} color={COLORS.white} />
      </View>

      <Text style={styles.title}>AutoRent</Text>
      <Text style={styles.subtitle}>Drive Your Dreams</Text>

      <ActivityIndicator
        size="large"
        color={COLORS.white}
        style={styles.loader}
      />

      <Text style={styles.footer}>Premium Car Rental</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 130,
    height: 130,
    borderRadius: 36,
    backgroundColor: '#FFFFFF22',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    color: COLORS.white,
    fontSize: 48,
    fontWeight: '900',
    letterSpacing: 1,
  },
  subtitle: {
    color: '#DBEAFE',
    fontSize: 17,
    marginTop: 8,
    letterSpacing: 2,
  },
  loader: {
    marginTop: 40,
  },
  footer: {
    position: 'absolute',
    bottom: 45,
    color: '#DBEAFE',
    fontSize: 13,
  },
});
