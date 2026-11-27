import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

interface Props {
  rating: number;
  reviews?: number;
  size?: number;
  compact?: boolean;
}

export default function RatingStars({
  rating,
  reviews,
  size = 16,
  compact = false,
}: Props) {
  return (
    <View style={styles.container}>
      {compact ? (
        <Ionicons name="star" size={size} color={COLORS.warning} />
      ) : (
        Array.from({ length: 5 }, (_, index) => (
          <Ionicons
            key={index}
            name={
              rating >= index + 1
                ? 'star'
                : rating >= index + 0.5
                  ? 'star-half'
                  : 'star-outline'
            }
            size={size}
            color={COLORS.warning}
          />
        ))
      )}

      <Text style={styles.rating}>{rating.toFixed(1)}</Text>

      {reviews !== undefined && (
        <Text style={styles.reviews}>({reviews})</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  rating: {
    color: COLORS.text,
    fontWeight: '700',
    fontSize: 13,
    marginLeft: 3,
  },
  reviews: {
    color: COLORS.muted,
    fontSize: 12,
  },
});
