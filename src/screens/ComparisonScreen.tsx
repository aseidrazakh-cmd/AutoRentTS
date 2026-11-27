import React from 'react';
import {
  View, Text, ScrollView, Image, TouchableOpacity, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useComparison } from '../context/ComparisonContext';
import { COLORS } from '../theme/colors';
import { formatPrice } from '../data/cars';
import ScreenHeader from '../components/ScreenHeader';
import CustomButton from '../components/CustomButton';
import EmptyState from '../components/EmptyState';

type Props = NativeStackScreenProps<RootStackParamList, 'Comparison'>;

export default function ComparisonScreen({ navigation }: Props) {
  const { comparison, removeFromComparison, clearComparison } = useComparison();

  const explore = () => navigation.navigate('MainTabs', {
    screen: 'Search',
  });

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Compare Cars"
        rightIcon={comparison.length > 0 ? 'trash-outline' : undefined}
        onRightPress={clearComparison} />

      {comparison.length === 0 ? (
        <EmptyState icon="git-compare-outline"
          title="Compare your cars"
          description="Add up to three cars to compare prices and specifications."
          buttonTitle="Explore Cars" onPress={explore} />
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>Find the best choice</Text>
          <Text style={styles.subtitle}>
            {comparison.length} of 3 cars selected
          </Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {comparison.map(car => (
              <View key={car.id} style={styles.card}>
                <TouchableOpacity style={styles.remove}
                  onPress={() => removeFromComparison(car.id)}>
                  <Ionicons name="close-circle" size={25} color={COLORS.error} />
                </TouchableOpacity>

                <Image source={{ uri: car.image }} style={styles.image} />

                <Text style={styles.name} numberOfLines={2}>{car.name}</Text>
                <Text style={styles.price}>{formatPrice(car.price)}</Text>
                <Text style={styles.label}>Per day</Text>

                {[
                  ['Category', car.category],
                  ['Rating', car.rating.toFixed(1) + ' / 5'],
                  ['Year', String(car.year)],
                  ['Transmission', car.transmission],
                  ['Fuel', car.fuel],
                  ['Seats', String(car.seats)],
                  ['Location', car.location],
                ].map(([label, value]) => (
                  <View key={label} style={styles.spec}>
                    <Text style={styles.label}>{label}</Text>
                    <Text style={styles.value}>{value}</Text>
                  </View>
                ))}

                <CustomButton title="View Car"
                  onPress={() => navigation.navigate('CarDetails', {
                    carId: car.id,
                  })} style={{ marginTop: 15 }} />
              </View>
            ))}
          </ScrollView>

          {comparison.length < 3 && (
            <CustomButton title="Add Another Car"
              outline onPress={explore} style={{ marginTop: 24 }} />
          )}

        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 18, paddingBottom: 30 },
  title: { fontSize: 25, fontWeight: '900', color: COLORS.text },
  subtitle: { color: COLORS.muted, fontSize: 14, marginTop: 8, marginBottom: 22 },
  card: {
    width: 215, padding: 15, backgroundColor: COLORS.white,
    borderRadius: 20, marginRight: 12, borderWidth: 1, borderColor: COLORS.border,
  },
  remove: { alignSelf: 'flex-end', marginBottom: 10 },
  image: { width: '100%', height: 120, borderRadius: 12, backgroundColor: COLORS.input },
  name: { fontSize: 18, fontWeight: '800', color: COLORS.text, marginTop: 14, minHeight: 46 },
  price: { fontSize: 22, fontWeight: '900', color: COLORS.primary, marginTop: 8 },
  label: { color: COLORS.muted, fontSize: 12, marginTop: 3 },
  spec: { borderTopWidth: 1, borderColor: COLORS.border, paddingVertical: 12, marginTop: 8 },
  value: { color: COLORS.text, fontSize: 15, fontWeight: '700', marginTop: 5 },
});
