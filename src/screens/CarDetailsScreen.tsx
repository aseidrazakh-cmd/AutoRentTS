import React, { useState } from 'react';
import {
  View, Text, Image, ScrollView, TouchableOpacity, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { COLORS } from '../theme/colors';
import { cars, formatPrice } from '../data/cars';
import { useFavorites } from '../context/FavoritesContext';
import { useComparison } from '../context/ComparisonContext';
import ScreenHeader from '../components/ScreenHeader';
import RatingStars from '../components/RatingStars';
import CustomButton from '../components/CustomButton';
import EmptyState from '../components/EmptyState';

type Props = NativeStackScreenProps<RootStackParamList, 'CarDetails'>;

export default function CarDetailsScreen({ navigation, route }: Props) {
  const car = cars.find(item => item.id === route.params.carId);
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addToComparison, removeFromComparison, isCompared } = useComparison();
  const [imageError, setImageError] = useState(false);
  const [message, setMessage] = useState('');

  if (!car) {
    return (
      <SafeAreaView style={styles.container}>
        <ScreenHeader title="Car Details" />
        <EmptyState title="Car not found"
          description="This vehicle is unavailable." />
      </SafeAreaView>
    );
  }

  const specs: {
    icon: React.ComponentProps<typeof Ionicons>['name'];
    label: string;
    value: string;
  }[] = [
    { icon: 'settings-outline', label: 'Transmission', value: car.transmission },
    { icon: 'speedometer-outline', label: 'Fuel', value: car.fuel },
    { icon: 'people-outline', label: 'Seats', value: String(car.seats) },
    { icon: 'calendar-outline', label: 'Year', value: String(car.year) },
  ];

  const toggleCompare = () => {
    if (isCompared(car.id)) {
      removeFromComparison(car.id);
      setMessage('Removed from comparison.');
    } else {
      const added = addToComparison(car);
      setMessage(added ? 'Added to comparison.' : 'You can compare up to 3 cars.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Car Details"
        rightIcon={isFavorite(car.id) ? 'heart' : 'heart-outline'}
        onRightPress={() => toggleFavorite(car)} />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.imageBox}>
          {imageError ? (
            <Ionicons name="car-sport" size={110} color={COLORS.muted} />
          ) : (
            <Image source={{ uri: car.image }} style={styles.image}
              onError={() => setImageError(true)} />
          )}
        </View>

        <View style={styles.titleRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.category}>{car.category}</Text>
            <Text style={styles.title}>{car.name}</Text>
            <Text style={styles.location}>
              <Ionicons name="location-outline" size={15} /> {car.location}
            </Text>
          </View>
          <RatingStars rating={car.rating} reviews={car.reviews} compact />
        </View>

        <View style={styles.available}>
          <Ionicons name="checkmark-circle" size={19}
            color={car.available ? COLORS.success : COLORS.error} />
          <Text style={{ color: car.available ? COLORS.success : COLORS.error }}>
            {car.available ? 'Available for rent' : 'Unavailable'}
          </Text>
        </View>

        <Text style={styles.heading}>Specifications</Text>

        <View style={styles.specGrid}>
          {specs.map(spec => (
            <View key={spec.label} style={styles.specCard}>
              <Ionicons name={spec.icon} size={26} color={COLORS.primary} />
              <Text style={styles.specValue}>{spec.value}</Text>
              <Text style={styles.specLabel}>{spec.label}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.heading}>About this car</Text>
        <Text style={styles.description}>{car.description}</Text>

        <Text style={styles.heading}>Features</Text>

        {car.features.map(feature => (
          <View key={feature} style={styles.feature}>
            <Ionicons name="checkmark-circle-outline" size={22} color={COLORS.success} />
            <Text style={styles.featureText}>{feature}</Text>
          </View>
        ))}

        <CustomButton
          title={isCompared(car.id) ? 'Remove from Comparison' : 'Add to Comparison'}
          outline onPress={toggleCompare} style={{ marginTop: 20 }} />

        {!!message && <Text style={styles.message}>{message}</Text>}

        <TouchableOpacity style={styles.compareLink}
          onPress={() => navigation.navigate('Comparison')}>
          <Text style={styles.category}>View Comparison</Text>
        </TouchableOpacity>

      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Text style={styles.specLabel}>Price per day</Text>
          <Text style={styles.price}>{formatPrice(car.price)}</Text>
        </View>

        <CustomButton title="Book Now" disabled={!car.available}
          onPress={() => navigation.navigate('Booking', { carId: car.id })}
          style={{ flex: 1, marginLeft: 20 }} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 18, paddingBottom: 24 },
  imageBox: {
    height: 245, borderRadius: 22, overflow: 'hidden',
    backgroundColor: COLORS.input, alignItems: 'center', justifyContent: 'center',
  },
  image: { width: '100%', height: '100%', resizeMode: 'cover' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 20 },
  category: { color: COLORS.primary, fontWeight: '700', fontSize: 14 },
  title: { fontSize: 27, fontWeight: '900', color: COLORS.text, marginTop: 5 },
  location: { fontSize: 13, color: COLORS.muted, marginTop: 7 },
  available: { flexDirection: 'row', alignItems: 'center', gap: 7, marginTop: 16 },
  heading: { fontSize: 20, fontWeight: '800', color: COLORS.text, marginTop: 25, marginBottom: 15 },
  specGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  specCard: {
    width: '48%', backgroundColor: COLORS.white, borderRadius: 16,
    padding: 16, marginBottom: 12, borderWidth: 1, borderColor: COLORS.border,
  },
  specValue: { fontSize: 16, fontWeight: '800', color: COLORS.text, marginTop: 8 },
  specLabel: { color: COLORS.muted, fontSize: 12, marginTop: 4 },
  description: { fontSize: 15, color: COLORS.muted, lineHeight: 24 },
  feature: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  featureText: { color: COLORS.text, fontSize: 14 },
  message: { color: COLORS.muted, textAlign: 'center', marginTop: 10 },
  compareLink: { alignItems: 'center', padding: 15 },
  footer: {
    flexDirection: 'row', alignItems: 'center', padding: 18,
    backgroundColor: COLORS.white, borderTopWidth: 1, borderColor: COLORS.border,
  },
  price: { fontSize: 23, color: COLORS.primary, fontWeight: '900' },
});
