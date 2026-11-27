import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Car } from '../types';
import { COLORS } from '../theme/colors';
import { formatPrice } from '../data/cars';
import RatingStars from './RatingStars';

interface Props {
  car: Car;
  onPress: () => void;
  favorite?: boolean;
  onFavorite?: () => void;
}

export default function CarCard({
  car,
  onPress,
  favorite = false,
  onFavorite,
}: Props) {
  const [imageError, setImageError] = useState(false);

  return (
    <View style={styles.card}>
      <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
        <View style={styles.imageBox}>
          {imageError ? (
            <Ionicons name="car-sport" size={70} color={COLORS.muted} />
          ) : (
            <Image
              source={{ uri: car.image }}
              style={styles.image}
              resizeMode="cover"
              onError={() => setImageError(true)}
            />
          )}

          <View style={styles.category}>
            <Text style={styles.categoryText}>{car.category}</Text>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.titleRow}>
            <Text style={styles.name} numberOfLines={1}>{car.name}</Text>
            <RatingStars rating={car.rating} compact />
          </View>

          <Text style={styles.location}>
            <Ionicons name="location-outline" size={13} /> {car.location}
          </Text>

          <View style={styles.specs}>
            <Text style={styles.spec}>
              <Ionicons name="settings-outline" size={15} /> {car.transmission}
            </Text>
            <Text style={styles.spec}>
              <Ionicons name="people-outline" size={15} /> {car.seats} seats
            </Text>
            <Text style={styles.spec}>
              <Ionicons name="speedometer-outline" size={15} /> {car.fuel}
            </Text>
          </View>

          <View style={styles.bottom}>
            <View style={styles.priceRow}>
              <Text style={styles.price}>{formatPrice(car.price)}</Text>
              <Text style={styles.day}> / day</Text>
            </View>

            <View style={styles.arrow}>
              <Ionicons name="arrow-forward" size={20} color={COLORS.white} />
            </View>
          </View>
        </View>
      </TouchableOpacity>

      {onFavorite && (
        <TouchableOpacity style={styles.favorite} onPress={onFavorite}>
          <Ionicons
            name={favorite ? 'heart' : 'heart-outline'}
            size={23}
            color={favorite ? COLORS.error : COLORS.text}
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 16,
    overflow: 'hidden',
  },
  imageBox: {
    height: 185,
    backgroundColor: COLORS.input,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  category: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  categoryText: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '700',
  },
  favorite: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: 15,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  name: {
    flex: 1,
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
  },
  location: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 5,
  },
  specs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginVertical: 14,
  },
  spec: {
    color: COLORS.muted,
    fontSize: 12,
  },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: COLORS.border,
    paddingTop: 12,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  price: {
    fontSize: 21,
    color: COLORS.primary,
    fontWeight: '800',
  },
  day: {
    fontSize: 12,
    color: COLORS.muted,
  },
  arrow: {
    backgroundColor: COLORS.primary,
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
