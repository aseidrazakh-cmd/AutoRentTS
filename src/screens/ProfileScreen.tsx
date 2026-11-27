import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabParamList, RootStackParamList } from '../navigation/types';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingContext';
import { useFavorites } from '../context/FavoritesContext';
import { useComparison } from '../context/ComparisonContext';
import { COLORS } from '../theme/colors';
import ScreenHeader from '../components/ScreenHeader';
import ProfileRow from '../components/ProfileRow';
import CustomButton from '../components/CustomButton';

type Props = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParamList, 'Profile'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function ProfileScreen({ navigation }: Props) {
  const { user, logout } = useAuth();
  const { bookings } = useBookings();
  const { favorites } = useFavorites();
  const { clearComparison } = useComparison();
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState('');

  const handleLogout = async () => {
    try {
      await logout();
      clearComparison();
      navigation.getParent()?.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    } catch {
      setError('Unable to sign out.');
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="My Profile" showBack={false} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profile}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={48} color={COLORS.white} />
          </View>
          <Text style={styles.name}>{user?.name || 'Driver'}</Text>
          <Text style={styles.email}>{user?.email}</Text>
          <Text style={styles.email}>{user?.city}, Kazakhstan</Text>
        </View>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.number}>{bookings.length}</Text>
            <Text style={styles.email}>Bookings</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.number}>{favorites.length}</Text>
            <Text style={styles.email}>Favorites</Text>
          </View>
        </View>

        <Text style={styles.heading}>Account</Text>
        <View style={styles.menu}>
          <ProfileRow icon="person-outline" title="Edit Profile"
            onPress={() => navigation.navigate('EditProfile')} />
          <ProfileRow icon="calendar-outline" title="My Bookings"
            onPress={() => navigation.navigate('MyBookings')} />
          <ProfileRow icon="heart-outline" title="Favorites"
            onPress={() => navigation.navigate('Favorites')} />
          <ProfileRow icon="git-compare-outline" title="Compare Cars"
            onPress={() => navigation.navigate('Comparison')} />
        </View>

        <Text style={styles.heading}>Preferences</Text>
        <View style={styles.menu}>
          <ProfileRow icon="notifications-outline" title="Notifications"
            onPress={() => navigation.navigate('Notifications')} />
          <ProfileRow icon="settings-outline" title="Settings"
            onPress={() => navigation.navigate('Settings')} />
          <ProfileRow icon="help-circle-outline" title="Help & Support"
            onPress={() => navigation.navigate('Support')} />
          <ProfileRow icon="log-out-outline" title="Sign Out" danger
            onPress={() => setConfirm(true)} />
        </View>

        {confirm && (
          <View style={styles.confirm}>
            <Text style={styles.heading}>Sign out of your account?</Text>
            <CustomButton title="Sign Out" onPress={handleLogout} />
            <CustomButton title="Cancel" outline onPress={() => setConfirm(false)}
              style={{ marginTop: 10 }} />
          </View>
        )}

        {!!error && <Text style={{ color: COLORS.error }}>{error}</Text>}
        <Text style={styles.footer}>AutoRent v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 18, paddingBottom: 35 },
  profile: { backgroundColor: COLORS.white, borderRadius: 22, padding: 24, alignItems: 'center' },
  avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 25, fontWeight: '900', color: COLORS.text, marginTop: 15 },
  email: { fontSize: 13, color: COLORS.muted, marginTop: 6 },
  stats: { flexDirection: 'row', gap: 12, marginVertical: 18 },
  stat: { flex: 1, backgroundColor: COLORS.white, padding: 20, borderRadius: 16, alignItems: 'center' },
  number: { color: COLORS.primary, fontSize: 28, fontWeight: '900' },
  heading: { fontSize: 18, fontWeight: '800', color: COLORS.text, marginVertical: 15 },
  menu: { borderRadius: 16, overflow: 'hidden' },
  confirm: { padding: 16, marginTop: 16, backgroundColor: COLORS.lightBlue, borderRadius: 16 },
  footer: { color: COLORS.muted, textAlign: 'center', marginTop: 25 },
});
