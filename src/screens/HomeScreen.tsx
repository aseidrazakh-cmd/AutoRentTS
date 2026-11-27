import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabParamList, RootStackParamList } from '../navigation/types';
import { COLORS } from '../theme/colors';
import { cars } from '../data/cars';
import { categories } from '../data/categories';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import CarCard from '../components/CarCard';
import CategoryCard from '../components/CategoryCard';

type Props = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function HomeScreen({ navigation }: Props) {
  const { user } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}>

        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello, {user?.name || 'Driver'}!</Text>
            <Text style={styles.location}>
              <Ionicons name="location" size={15} color={COLORS.primary} />
              {' '}{user?.city || 'Almaty'}, Kazakhstan
            </Text>
          </View>

          <TouchableOpacity style={styles.iconButton}
            onPress={() => navigation.navigate('Notifications')}>
            <Ionicons name="notifications-outline" size={25} color={COLORS.text} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.search}
          onPress={() => navigation.navigate('Search')}>
          <Ionicons name="search-outline" size={23} color={COLORS.muted} />
          <Text style={styles.searchText}>Find your perfect car</Text>
          <Ionicons name="options-outline" size={22} color={COLORS.primary} />
        </TouchableOpacity>

        <LinearGradient colors={['#0F172A', '#2563EB']}
          style={styles.banner}>
          <Text style={styles.bannerLabel}>PREMIUM CAR RENTAL</Text>
          <Text style={styles.bannerTitle}>Your journey.{'\n'}Your choice.</Text>
          <Text style={styles.bannerText}>Explore our collection of cars.</Text>

          <TouchableOpacity style={styles.bannerButton}
            onPress={() => navigation.navigate('Search')}>
            <Text style={styles.bannerButtonText}>Explore Cars</Text>
            <Ionicons name="arrow-forward" size={17} color={COLORS.primary} />
          </TouchableOpacity>

          <View style={styles.bannerIcon}>
            <Ionicons name="car-sport" size={100} color="#FFFFFF35" />
          </View>
        </LinearGradient>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Categories')}>
            <Text style={styles.link}>See All</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map(category => (
            <CategoryCard key={category.id} category={category}
              onPress={() => navigation.navigate('Search', {
                category: category.name,
              })} />
          ))}
        </ScrollView>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Cars</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Search')}>
            <Text style={styles.link}>See All</Text>
          </TouchableOpacity>
        </View>

        {cars.slice(0, 6).map(car => (
          <CarCard key={car.id} car={car}
            favorite={isFavorite(car.id)}
            onFavorite={() => toggleFavorite(car)}
            onPress={() => navigation.navigate('CarDetails', { carId: car.id })}
          />
        ))}

        <TouchableOpacity style={styles.compare}
          onPress={() => navigation.navigate('Comparison')}>
          <Ionicons name="git-compare-outline" size={24} color={COLORS.primary} />
          <Text style={styles.link}>Compare Cars</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 18, paddingBottom: 30 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 22,
  },
  greeting: { fontSize: 25, fontWeight: '900', color: COLORS.text },
  location: { fontSize: 13, color: COLORS.muted, marginTop: 5 },
  iconButton: {
    width: 46, height: 46, borderRadius: 15,
    backgroundColor: COLORS.white, alignItems: 'center',
    justifyContent: 'center', borderWidth: 1, borderColor: COLORS.border,
  },
  search: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    padding: 16, borderRadius: 15, backgroundColor: COLORS.white,
    borderWidth: 1, borderColor: COLORS.border, marginBottom: 20,
  },
  searchText: { flex: 1, color: COLORS.muted, fontSize: 14 },
  banner: { borderRadius: 24, padding: 24, overflow: 'hidden' },
  bannerLabel: { color: '#93C5FD', fontSize: 10, fontWeight: '800' },
  bannerTitle: {
    fontSize: 31, fontWeight: '900', color: COLORS.white, marginTop: 12,
  },
  bannerText: { color: '#DBEAFE', fontSize: 13, marginTop: 10 },
  bannerButton: {
    backgroundColor: COLORS.white, borderRadius: 12,
    flexDirection: 'row', alignItems: 'center', gap: 10,
    alignSelf: 'flex-start', padding: 13, marginTop: 20,
  },
  bannerButtonText: { color: COLORS.primary, fontWeight: '800' },
  bannerIcon: { position: 'absolute', right: -8, bottom: 5 },
  section: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', marginTop: 26, marginBottom: 15,
  },
  sectionTitle: { fontSize: 21, fontWeight: '800', color: COLORS.text },
  link: { color: COLORS.primary, fontSize: 14, fontWeight: '700' },
  compare: {
    padding: 18, borderRadius: 15, backgroundColor: COLORS.lightBlue,
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 12,
  },
});
