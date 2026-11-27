import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useBookings } from '../context/BookingContext';
import { COLORS } from '../theme/colors';
import ScreenHeader from '../components/ScreenHeader';

export default function NotificationsScreen() {
  const { bookings } = useBookings();
  const [read, setRead] = useState<string[]>([]);

  const notifications = [
    ...bookings.map(item => ({
      id: item.id + item.status,
      title: 'Booking ' + item.status,
      message: item.car.name + ' - ' + item.startDate,
      icon: 'calendar-outline' as const,
    })),
    {
      id: 'welcome',
      title: 'Welcome to AutoRent!',
      message: 'Discover our collection and book your perfect car.',
      icon: 'car-sport-outline' as const,
    },
    {
      id: 'offer',
      title: 'Explore Our Collection',
      message: 'Find economy, business and luxury vehicles.',
      icon: 'pricetag-outline' as const,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Notifications" rightIcon="checkmark-done-outline"
        onRightPress={() => setRead(notifications.map(item => item.id))} />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>
          {notifications.filter(item => !read.includes(item.id)).length} unread notifications
        </Text>

        {notifications.map(item => (
          <TouchableOpacity key={item.id}
            style={[styles.card, !read.includes(item.id) && styles.unread]}
            onPress={() => setRead(previous => [...new Set([...previous, item.id])])}>
            <View style={styles.icon}>
              <Ionicons name={item.icon} size={25} color={COLORS.primary} />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.message}>{item.message}</Text>
            </View>

            {!read.includes(item.id) && <View style={styles.dot} />}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 18 },
  heading: { fontSize: 14, color: COLORS.muted, marginBottom: 18 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: COLORS.white, padding: 17, borderRadius: 16, marginBottom: 12, borderWidth: 1, borderColor: COLORS.border },
  unread: { backgroundColor: COLORS.lightBlue, borderColor: '#BFDBFE' },
  icon: { width: 48, height: 48, borderRadius: 14, backgroundColor: COLORS.white, alignItems: 'center', justifyContent: 'center' },
  title: { color: COLORS.text, fontSize: 15, fontWeight: '800' },
  message: { color: COLORS.muted, fontSize: 13, lineHeight: 20, marginTop: 6 },
  dot: { width: 9, height: 9, borderRadius: 5, backgroundColor: COLORS.primary },
});
