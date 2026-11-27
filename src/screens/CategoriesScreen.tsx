import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { COLORS } from '../theme/colors';
import { categories } from '../data/categories';
import { cars } from '../data/cars';
import ScreenHeader from '../components/ScreenHeader';

type Props = NativeStackScreenProps<RootStackParamList, 'Categories'>;

export default function CategoriesScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Categories" />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Choose your car type</Text>
        <Text style={styles.subtitle}>
          Find the right vehicle for every journey.
        </Text>

        <View style={styles.grid}>
          {categories.map(category => (
            <TouchableOpacity key={category.id}
              style={[styles.card, { backgroundColor: category.color }]}
              onPress={() => navigation.navigate('MainTabs', {
                screen: 'Search',
                params: { category: category.name },
              })}>

              <Ionicons
                name={category.icon as React.ComponentProps<typeof Ionicons>['name']}
                size={48} color={COLORS.secondary} />

              <Text style={styles.name}>{category.name}</Text>
              <Text style={styles.count}>
                {cars.filter(car => car.category === category.name).length} cars
              </Text>

              <View style={styles.arrow}>
                <Ionicons name="arrow-forward" size={20} color={COLORS.text} />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20 },
  title: { fontSize: 27, fontWeight: '900', color: COLORS.text },
  subtitle: { fontSize: 14, color: COLORS.muted, marginTop: 8, marginBottom: 25 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { width: '48%', minHeight: 175, borderRadius: 22, padding: 18, marginBottom: 16 },
  name: { fontSize: 19, fontWeight: '800', color: COLORS.text, marginTop: 15 },
  count: { color: COLORS.muted, fontSize: 13, marginTop: 5 },
  arrow: {
    alignSelf: 'flex-end', width: 32, height: 32,
    backgroundColor: COLORS.white, borderRadius: 16,
    alignItems: 'center', justifyContent: 'center', marginTop: 8,
  },
});
