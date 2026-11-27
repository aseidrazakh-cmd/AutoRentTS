import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { COLORS } from '../theme/colors';
import CustomButton from '../components/CustomButton';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

const slides = [
  {
    title: 'Find Your Perfect Car',
    description: 'Choose from a wide selection of premium, comfortable and affordable vehicles.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
  },
  {
    title: 'Book In Seconds',
    description: 'Select your car, choose rental dates and confirm your booking easily.',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800',
  },
  {
    title: 'Enjoy Every Journey',
    description: 'Explore new destinations with comfort, freedom and confidence.',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800',
  },
];

export default function OnboardingScreen({ navigation }: Props) {
  const [index, setIndex] = useState(0);
  const [imageError, setImageError] = useState(false);
  const slide = slides[index];

  const next = () => {
    if (index === slides.length - 1) {
      navigation.replace('Login');
    } else {
      setImageError(false);
      setIndex(index + 1);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.top}>
        <View style={styles.brand}>
          <Ionicons name="car-sport" size={30} color={COLORS.primary} />
          <Text style={styles.brandText}>AutoRent</Text>
        </View>

        <TouchableOpacity onPress={() => navigation.replace('Login')}>
          <Text style={styles.skip}>Skip</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.imageBox}>
        {imageError ? (
          <Ionicons name="car-sport" size={110} color={COLORS.primary} />
        ) : (
          <Image
            key={slide.image}
            source={{ uri: slide.image }}
            style={styles.image}
            onError={() => setImageError(true)}
          />
        )}
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.description}>{slide.description}</Text>

        <View style={styles.dots}>
          {slides.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, index === i && styles.activeDot]}
            />
          ))}
        </View>

        <CustomButton
          title={index === slides.length - 1 ? 'Get Started' : 'Next'}
          onPress={next}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: 24,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandText: {
    fontSize: 23,
    fontWeight: '900',
    color: COLORS.text,
  },
  skip: {
    color: COLORS.muted,
    fontWeight: '600',
    fontSize: 15,
  },
  imageBox: {
    flex: 1,
    minHeight: 150,
    borderRadius: 28,
    overflow: 'hidden',
    backgroundColor: COLORS.lightBlue,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  content: {
    paddingTop: 28,
    paddingBottom: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: COLORS.text,
    textAlign: 'center',
  },
  description: {
    color: COLORS.muted,
    fontSize: 15,
    lineHeight: 24,
    textAlign: 'center',
    marginTop: 14,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 7,
    marginVertical: 26,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: COLORS.border,
  },
  activeDot: {
    width: 28,
    backgroundColor: COLORS.primary,
  },
});
