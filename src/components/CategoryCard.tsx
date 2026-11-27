import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Category } from '../types';
import { COLORS } from '../theme/colors';

interface Props {
  category: Category;
  onPress: () => void;
  selected?: boolean;
}

export default function CategoryCard({
  category,
  onPress,
  selected = false,
}: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.card, selected && styles.selected]}
    >
      <View style={[styles.iconBox, { backgroundColor: category.color }]}>
        <Ionicons
          name={category.icon as React.ComponentProps<typeof Ionicons>['name']}
          size={28}
          color={COLORS.secondary}
        />
      </View>

      <Text style={[styles.name, selected && styles.selectedText]}>
        {category.name}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 100,
    minHeight: 105,
    padding: 10,
    marginRight: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 8,
  },
  selected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.lightBlue,
  },
  selectedText: {
    color: COLORS.primary,
  },
});
