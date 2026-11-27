import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabParamList, RootStackParamList } from '../navigation/types';
import { CarCategory } from '../types';
import { COLORS } from '../theme/colors';
import { cars } from '../data/cars';
import { categories } from '../data/categories';
import { useFavorites } from '../context/FavoritesContext';
import ScreenHeader from '../components/ScreenHeader';
import SearchBar from '../components/SearchBar';
import CarCard from '../components/CarCard';
import EmptyState from '../components/EmptyState';

type Props = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParamList, 'Search'>,
  NativeStackScreenProps<RootStackParamList>
>;

type Sort = 'Default' | 'Low Price' | 'High Price' | 'Top Rated';

export default function SearchScreen({ navigation, route }: Props) {
  const [query, setQuery] = useState(route.params?.query || '');
  const [category, setCategory] = useState<CarCategory | 'All'>(
    route.params?.category || 'All'
  );
  const [sort, setSort] = useState<Sort>('Default');
  const [showFilters, setShowFilters] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    if (route.params?.category) {
      setCategory(route.params.category);
      navigation.setParams({ category: undefined });
    }
    if (route.params?.query !== undefined) {
      setQuery(route.params.query);
      navigation.setParams({ query: undefined });
    }
  }, [route.params, navigation]);

  const filtered = cars.filter(car => {
    const text = `${car.name} ${car.brand} ${car.location} ${car.category}`;
    return text.toLowerCase().includes(query.trim().toLowerCase()) &&
      (category === 'All' || car.category === category);
  });

  if (sort === 'Low Price') filtered.sort((a, b) => a.price - b.price);
  if (sort === 'High Price') filtered.sort((a, b) => b.price - a.price);
  if (sort === 'Top Rated') filtered.sort((a, b) => b.rating - a.rating);

  const options: Sort[] = ['Default', 'Low Price', 'High Price', 'Top Rated'];
  const categoryOptions: (CarCategory | 'All')[] = [
    'All', ...categories.map(item => item.name),
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="Explore Cars" showBack={false} />

      <ScrollView contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled">

        <SearchBar value={query} onChangeText={setQuery}
          onFilter={() => setShowFilters(!showFilters)} />

        <ScrollView horizontal showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 16 }}>
          {categoryOptions.map(item => (
            <TouchableOpacity key={item}
              style={[styles.chip, category === item && styles.active]}
              onPress={() => setCategory(item)}>
              <Text style={[styles.chipText, category === item && styles.activeText]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {showFilters && (
          <View style={styles.filters}>
            <Text style={styles.heading}>Sort by</Text>
            <View style={styles.options}>
              {options.map(item => (
                <TouchableOpacity key={item}
                  style={[styles.chip, sort === item && styles.active]}
                  onPress={() => setSort(item)}>
                  <Text style={[styles.chipText, sort === item && styles.activeText]}>
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        <Text style={styles.results}>{filtered.length} cars found</Text>

        {filtered.length === 0 ? (
          <EmptyState icon="search-outline"
            title="No cars found"
            description="Try another name or category."
            buttonTitle="Clear Filters"
            onPress={() => {
              setQuery('');
              setCategory('All');
              setSort('Default');
            }} />
        ) : filtered.map(car => (
          <CarCard key={car.id} car={car}
            favorite={isFavorite(car.id)}
            onFavorite={() => toggleFavorite(car)}
            onPress={() => navigation.navigate('CarDetails', { carId: car.id })}
          />
        ))}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 18, paddingBottom: 30 },
  chip: {
    paddingHorizontal: 17, paddingVertical: 11,
    borderRadius: 22, backgroundColor: COLORS.white,
    borderWidth: 1, borderColor: COLORS.border, marginRight: 8,
  },
  active: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { color: COLORS.muted, fontWeight: '600', fontSize: 13 },
  activeText: { color: COLORS.white },
  filters: {
    padding: 16, backgroundColor: COLORS.white,
    borderRadius: 16, marginBottom: 16,
  },
  heading: { fontSize: 16, fontWeight: '800', color: COLORS.text, marginBottom: 12 },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  results: { fontSize: 14, color: COLORS.muted, marginBottom: 16 },
});
