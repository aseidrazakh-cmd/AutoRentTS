import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { cars, formatPrice } from '../data/cars';
import { COLORS } from '../theme/colors';
import ScreenHeader from '../components/ScreenHeader';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import EmptyState from '../components/EmptyState';

type Props = NativeStackScreenProps<RootStackParamList, 'Booking'>;

const dateString = (offset: number) => {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

const parseDate = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
  const time = Date.parse(value + 'T00:00:00Z');
  if (!Number.isFinite(time)) return NaN;
  return new Date(time).toISOString().slice(0, 10) === value ? time : NaN;
};

export default function BookingScreen({ navigation, route }: Props) {
  const car = cars.find(item => item.id === route.params.carId);
  const [startDate, setStartDate] = useState(dateString(0));
  const [endDate, setEndDate] = useState(dateString(1));
  const [location, setLocation] = useState('City Center');
  const [error, setError] = useState('');

  if (!car) {
    return <SafeAreaView style={styles.container}>
      <ScreenHeader title="Booking" />
      <EmptyState title="Car not found" description="Choose another vehicle." />
    </SafeAreaView>;
  }

  const difference = (parseDate(endDate) - parseDate(startDate)) / 86400000;
  const days = Number.isFinite(difference) ? Math.max(0, difference) : 0;
  const totalPrice = days * car.price;

  const next = () => {
    if (days < 1 || startDate < dateString(0)) {
      setError('Please select valid rental dates.');
      return;
    }

    navigation.navigate('Payment', {
      carId: car.id,
      startDate,
      endDate,
      days,
      totalPrice,
      pickupLocation: car.location + ', ' + location,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Book Your Car" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.label}>{car.category}</Text>
          <Text style={styles.title}>{car.name}</Text>
          <Text style={styles.price}>{formatPrice(car.price)} / day</Text>
        </View>

        <Text style={styles.heading}>Rental Dates</Text>

        <CustomInput label="Pick-up Date" icon="calendar-outline"
          placeholder="YYYY-MM-DD" value={startDate}
          onChangeText={setStartDate} />

        <CustomInput label="Return Date" icon="calendar-outline"
          placeholder="YYYY-MM-DD" value={endDate}
          onChangeText={setEndDate} />

        <Text style={styles.heading}>Rental Duration</Text>

        <View style={styles.options}>
          {[1, 3, 7, 14].map(day => (
            <TouchableOpacity key={day}
              style={[styles.chip, days === day && styles.active]}
              onPress={() => {
                setStartDate(dateString(0));
                setEndDate(dateString(day));
              }}>
              <Text style={{ color: days === day ? COLORS.white : COLORS.text }}>
                {day} days
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.heading}>Pick-up Location</Text>

        {['City Center', 'Airport', 'Railway Station'].map(item => (
          <TouchableOpacity key={item}
            style={[styles.option, location === item && styles.selected]}
            onPress={() => setLocation(item)}>
            <Text style={styles.value}>{car.location} - {item}</Text>
            <Text style={styles.label}>{location === item ? 'Selected' : 'Select'}</Text>
          </TouchableOpacity>
        ))}

        <View style={styles.card}>
          <Text style={styles.heading}>Price Summary</Text>
          <Text style={styles.value}>Rental duration: {days} day(s)</Text>
          <Text style={styles.value}>Daily price: {formatPrice(car.price)}</Text>
          <Text style={styles.total}>Total: {formatPrice(totalPrice)}</Text>
        </View>

        {!!error && <Text style={styles.error}>{error}</Text>}

        <CustomButton title="Continue to Payment" onPress={next}
          disabled={!car.available} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20, paddingBottom: 35 },
  card: { padding: 20, borderRadius: 18, backgroundColor: COLORS.white, marginBottom: 20 },
  title: { fontSize: 25, fontWeight: '900', color: COLORS.text, marginVertical: 8 },
  label: { color: COLORS.primary, fontWeight: '700', fontSize: 13 },
  price: { color: COLORS.primary, fontSize: 20, fontWeight: '800' },
  heading: { fontSize: 19, fontWeight: '800', color: COLORS.text, marginBottom: 15, marginTop: 8 },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 },
  chip: { padding: 12, backgroundColor: COLORS.white, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border },
  active: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  option: { padding: 16, borderRadius: 14, backgroundColor: COLORS.white, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border, gap: 6 },
  selected: { borderColor: COLORS.primary, backgroundColor: COLORS.lightBlue },
  value: { color: COLORS.text, fontSize: 14, marginBottom: 5 },
  total: { color: COLORS.primary, fontSize: 24, fontWeight: '900', marginTop: 15 },
  error: { color: COLORS.error, marginBottom: 15 },
});
