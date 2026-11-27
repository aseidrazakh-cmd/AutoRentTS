import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Booking, BookingStatus } from '../types';
import { COLORS } from '../theme/colors';
import { formatPrice } from '../data/cars';

interface Props {
  booking: Booking;
  onPress?: () => void;
  onCancel?: () => void;
}

const statusColors: Record<BookingStatus, string> = {
  Pending: COLORS.warning,
  Confirmed: COLORS.success,
  Completed: COLORS.primary,
  Cancelled: COLORS.error,
};

export default function BookingCard({
  booking,
  onPress,
  onCancel,
}: Props) {
  const [imageError, setImageError] = useState(false);
  const statusColor = statusColors[booking.status];

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.id}>#{booking.id}</Text>

        <View style={[styles.status, { backgroundColor: statusColor + '18' }]}>
          <Text style={[styles.statusText, { color: statusColor }]}>
            {booking.status}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.carRow}
        onPress={onPress}
        disabled={!onPress}
        activeOpacity={0.8}
      >
        {imageError ? (
          <View style={[styles.image, styles.fallback]}>
            <Ionicons name="car-sport" size={36} color={COLORS.muted} />
          </View>
        ) : (
          <Image
            source={{ uri: booking.car.image }}
            style={styles.image}
            onError={() => setImageError(true)}
          />
        )}

        <View style={styles.info}>
          <Text style={styles.name}>{booking.car.name}</Text>
          <Text style={styles.category}>{booking.car.category}</Text>
          <Text style={styles.price}>{formatPrice(booking.totalPrice)}</Text>
        </View>
      </TouchableOpacity>

      <View style={styles.details}>
        <View style={styles.detailRow}>
          <Ionicons name="calendar-outline" size={18} color={COLORS.muted} />
          <Text style={styles.detailText}>
            {booking.startDate} - {booking.endDate}
          </Text>
        </View>

        <View style={styles.detailRow}>
          <Ionicons name="time-outline" size={18} color={COLORS.muted} />
          <Text style={styles.detailText}>{booking.days} day(s)</Text>
        </View>

        <View style={styles.detailRow}>
          <Ionicons name="location-outline" size={18} color={COLORS.muted} />
          <Text style={styles.detailText}>{booking.pickupLocation}</Text>
        </View>
      </View>

      {onCancel &&
        (booking.status === 'Confirmed' || booking.status === 'Pending') && (
          <TouchableOpacity style={styles.cancel} onPress={onCancel}>
            <Text style={styles.cancelText}>Cancel Booking</Text>
          </TouchableOpacity>
        )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  id: {
    fontSize: 11,
    color: COLORS.muted,
    flexShrink: 1,
  },
  status: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  carRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  image: {
    width: 110,
    height: 80,
    borderRadius: 12,
    backgroundColor: COLORS.input,
  },
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
  },
  category: {
    fontSize: 12,
    color: COLORS.muted,
    marginVertical: 5,
  },
  price: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primary,
  },
  details: {
    borderTopWidth: 1,
    borderColor: COLORS.border,
    marginTop: 15,
    paddingTop: 12,
    gap: 9,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  detailText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.muted,
  },
  cancel: {
    borderWidth: 1,
    borderColor: COLORS.error,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  cancelText: {
    color: COLORS.error,
    fontWeight: '700',
    fontSize: 14,
  },
});
