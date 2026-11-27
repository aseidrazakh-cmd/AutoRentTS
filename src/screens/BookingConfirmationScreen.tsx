import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useBookings } from '../context/BookingContext';
import { formatPrice } from '../data/cars';
import { COLORS } from '../theme/colors';
import CustomButton from '../components/CustomButton';

type Props = NativeStackScreenProps<RootStackParamList, 'BookingConfirmation'>;

export default function BookingConfirmationScreen({ navigation, route }: Props) {
  const { getBooking } = useBookings();
  const booking = getBooking(route.params.bookingId);

  const openBookings = () => navigation.reset({
    index: 0,
    routes: [{ name: 'MainTabs', params: { screen: 'MyBookings' } }],
  });

  const openHome = () => navigation.reset({
    index: 0,
    routes: [{ name: 'MainTabs', params: { screen: 'Home' } }],
  });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.circle}>
          <Ionicons name="checkmark-circle" size={100} color={COLORS.success} />
        </View>

        <Text style={styles.title}>Booking Confirmed!</Text>
        <Text style={styles.subtitle}>
          Your car rental booking has been successfully created.
        </Text>

        <View style={styles.card}>
          <Text style={styles.label}>BOOKING NUMBER</Text>
          <Text style={styles.id}>{route.params.bookingId}</Text>

          {booking && (
            <>
              <Text style={styles.name}>{booking.car.name}</Text>
              <Text style={styles.detail}>{booking.startDate} - {booking.endDate}</Text>
              <Text style={styles.detail}>{booking.pickupLocation}</Text>
              <Text style={styles.detail}>Payment: {booking.paymentMethod}</Text>
              <Text style={styles.price}>{formatPrice(booking.totalPrice)}</Text>
            </>
          )}
        </View>

        <CustomButton title="View My Bookings" onPress={openBookings} />

        <CustomButton
          title="Back to Home"
          outline
          onPress={openHome}
          style={{ marginTop: 12 }}
        />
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
    flexGrow: 1,
    justifyContent: 'center',
    padding: 25,
  },
  circle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#DCFCE7',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  title: {
    fontSize: 30,
    fontWeight: '900',
    color: COLORS.text,
    textAlign: 'center',
    marginTop: 25,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.muted,
    textAlign: 'center',
    lineHeight: 24,
    marginTop: 12,
  },
  card: {
    padding: 22,
    borderRadius: 18,
    backgroundColor: COLORS.background,
    marginVertical: 28,
  },
  label: {
    fontSize: 12,
    color: COLORS.muted,
    fontWeight: '700',
  },
  id: {
    fontSize: 18,
    color: COLORS.primary,
    fontWeight: '800',
    marginVertical: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
  },
  detail: {
    color: COLORS.muted,
    marginTop: 8,
    fontSize: 14,
  },
  price: {
    fontSize: 25,
    fontWeight: '900',
    color: COLORS.primary,
    marginTop: 18,
  },
});
