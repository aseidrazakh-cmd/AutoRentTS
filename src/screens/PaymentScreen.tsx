import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { PaymentMethod } from '../types';
import { COLORS } from '../theme/colors';
import { cars, formatPrice } from '../data/cars';
import { useBookings } from '../context/BookingContext';
import ScreenHeader from '../components/ScreenHeader';
import CustomButton from '../components/CustomButton';
import EmptyState from '../components/EmptyState';

type Props = NativeStackScreenProps<RootStackParamList, 'Payment'>;

export default function PaymentScreen({ navigation, route }: Props) {
  const params = route.params;
  const car = cars.find(item => item.id === params.carId);
  const { createBooking, loading } = useBookings();
  const [method, setMethod] = useState<PaymentMethod>('Card');
  const [accepted, setAccepted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!car) {
    return <SafeAreaView style={styles.container}>
      <ScreenHeader title="Payment" />
      <EmptyState title="Car not found" description="Choose another vehicle." />
    </SafeAreaView>;
  }

  const confirm = () => {
    if (!accepted || loading || submitted) return;
    setSubmitted(true);

    try {
      const booking = createBooking({
        car,
        startDate: params.startDate,
        endDate: params.endDate,
        days: params.days,
        totalPrice: params.totalPrice,
        pickupLocation: params.pickupLocation,
        paymentMethod: method,
      });

      navigation.replace('BookingConfirmation', { bookingId: booking.id });
    } catch {
      setError('Unable to create booking. Please try again.');
      setSubmitted(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Payment" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.label}>TOTAL AMOUNT</Text>
          <Text style={styles.amount}>{formatPrice(params.totalPrice)}</Text>
          <Text style={styles.description}>{car.name} - {params.days} day(s)</Text>
        </View>

        <Text style={styles.heading}>Payment Method</Text>

        {(['Card', 'Cash'] as PaymentMethod[]).map(item => (
          <TouchableOpacity key={item}
            style={[styles.method, method === item && styles.selected]}
            onPress={() => setMethod(item)}>
            <Ionicons name={item === 'Card' ? 'card-outline' : 'cash-outline'}
              size={30} color={COLORS.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item === 'Card' ? 'Bank Card' : 'Cash'}</Text>
              <Text style={styles.description}>
                {item === 'Card' ? 'Simulated card payment' : 'Pay at pick-up'}
              </Text>
            </View>
            <Ionicons name={method === item ? 'radio-button-on' : 'radio-button-off'}
              size={24} color={COLORS.primary} />
          </TouchableOpacity>
        ))}

        <View style={styles.notice}>
          <Ionicons name="shield-checkmark-outline" size={28} color={COLORS.primary} />
          <Text style={styles.noticeText}>
            This is a demo payment. No real money will be charged.
          </Text>
        </View>

        <Text style={styles.heading}>Booking Summary</Text>

        <View style={styles.summary}>
          <Text style={styles.name}>{car.name}</Text>
          <Text style={styles.description}>{params.startDate} - {params.endDate}</Text>
          <Text style={styles.description}>{params.pickupLocation}</Text>
          <Text style={styles.description}>{params.days} rental days</Text>
        </View>

        <TouchableOpacity style={styles.terms} onPress={() => setAccepted(!accepted)}>
          <Ionicons name={accepted ? 'checkbox' : 'square-outline'}
            size={25} color={COLORS.primary} />
          <Text style={styles.noticeText}>I confirm this demo booking.</Text>
        </TouchableOpacity>

        {!!error && <Text style={{ color: COLORS.error, marginBottom: 12 }}>{error}</Text>}

        <CustomButton title="Confirm Booking" onPress={confirm}
          disabled={!accepted || loading || submitted} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20, paddingBottom: 35 },
  card: { backgroundColor: COLORS.secondary, padding: 25, borderRadius: 22, marginBottom: 25 },
  label: { color: '#93C5FD', fontWeight: '700', fontSize: 12 },
  amount: { color: COLORS.white, fontSize: 36, fontWeight: '900', marginVertical: 12 },
  description: { color: COLORS.muted, fontSize: 13, marginTop: 6 },
  heading: { color: COLORS.text, fontSize: 20, fontWeight: '800', marginBottom: 15 },
  method: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 18, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.white, marginBottom: 12 },
  selected: { borderColor: COLORS.primary, backgroundColor: COLORS.lightBlue },
  name: { fontSize: 17, color: COLORS.text, fontWeight: '700' },
  notice: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 14, backgroundColor: COLORS.lightBlue, marginVertical: 20 },
  noticeText: { flex: 1, color: COLORS.primaryDark, fontSize: 13, lineHeight: 20 },
  summary: { padding: 20, backgroundColor: COLORS.white, borderRadius: 16 },
  terms: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 24 },
});
