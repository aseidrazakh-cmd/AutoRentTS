import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabParamList, RootStackParamList } from '../navigation/types';
import { useBookings } from '../context/BookingContext';
import { COLORS } from '../theme/colors';
import ScreenHeader from '../components/ScreenHeader';
import BookingCard from '../components/BookingCard';
import EmptyState from '../components/EmptyState';
import CustomButton from '../components/CustomButton';

type Props = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParamList, 'MyBookings'>,
  NativeStackScreenProps<RootStackParamList>
>;

type Filter = 'All' | 'Active' | 'Completed' | 'Cancelled';

export default function MyBookingsScreen({ navigation }: Props) {
  const { bookings, cancelBooking, loading } = useBookings();
  const [filter, setFilter] = useState<Filter>('All');
  const [cancelId, setCancelId] = useState<string | null>(null);

  const filtered = bookings.filter(item =>
    filter === 'All' ||
    (filter === 'Active' && ['Pending', 'Confirmed'].includes(item.status)) ||
    item.status === filter
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="My Bookings" showBack={false} />

      <View style={styles.filters}>
        {(['All', 'Active', 'Completed', 'Cancelled'] as Filter[]).map(item => (
          <TouchableOpacity key={item}
            style={[styles.chip, filter === item && styles.active]}
            onPress={() => setFilter(item)}>
            <Text style={{ color: filter === item ? COLORS.white : COLORS.muted, fontSize: 12 }}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {cancelId && (
        <View style={styles.confirm}>
          <Text style={styles.title}>Cancel this booking?</Text>
          <CustomButton title="Yes, Cancel" onPress={() => {
            cancelBooking(cancelId);
            setCancelId(null);
          }} />
          <CustomButton title="Keep Booking" outline
            onPress={() => setCancelId(null)} style={{ marginTop: 8 }} />
        </View>
      )}

      {loading ? (
        <ActivityIndicator color={COLORS.primary} size="large" />
      ) : filtered.length === 0 ? (
        <EmptyState icon="calendar-outline" title="No bookings"
          description="Your rental bookings will appear here."
          buttonTitle="Explore Cars" onPress={() => navigation.navigate('Search')} />
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          {filtered.map(booking => (
            <BookingCard key={booking.id} booking={booking}
              onPress={() => navigation.navigate('CarDetails', { carId: booking.car.id })}
              onCancel={() => setCancelId(booking.id)} />
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, padding: 16 },
  chip: { paddingHorizontal: 12, paddingVertical: 10, borderRadius: 20, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border },
  active: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  content: { padding: 18, paddingBottom: 30 },
  confirm: { margin: 16, padding: 16, backgroundColor: COLORS.lightBlue, borderRadius: 16 },
  title: { fontSize: 17, fontWeight: '800', color: COLORS.text, marginBottom: 15 },
});
