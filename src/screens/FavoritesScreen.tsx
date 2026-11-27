import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabParamList, RootStackParamList } from '../navigation/types';
import { useFavorites } from '../context/FavoritesContext';
import { COLORS } from '../theme/colors';
import ScreenHeader from '../components/ScreenHeader';
import CarCard from '../components/CarCard';
import EmptyState from '../components/EmptyState';

type Props = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParamList, 'Favorites'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function FavoritesScreen({ navigation }: Props) {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="My Favorites" showBack={false} />

      {favorites.length === 0 ? (
        <EmptyState icon="heart-outline"
          title="No favorites yet"
          description="Save your favorite cars and find them here."
          buttonTitle="Explore Cars"
          onPress={() => navigation.navigate('Search')} />
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.heading}>
            <Text style={styles.title}>Saved Cars</Text>
            <Text style={styles.count}>{favorites.length} cars</Text>
          </View>

          {favorites.map(car => (
            <CarCard key={car.id} car={car} favorite
              onFavorite={() => removeFavorite(car.id)}
              onPress={() => navigation.navigate('CarDetails', {
                carId: car.id,
              })} />
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 18, paddingBottom: 30 },
  heading: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', marginBottom: 18,
  },
  title: { fontSize: 22, fontWeight: '800', color: COLORS.text },
  count: { fontSize: 14, color: COLORS.muted },
});
