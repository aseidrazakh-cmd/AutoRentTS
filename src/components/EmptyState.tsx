import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import CustomButton from './CustomButton';

interface Props {
  icon?: React.ComponentProps<typeof Ionicons>['name'];
  title: string;
  description: string;
  buttonTitle?: string;
  onPress?: () => void;
}

export default function EmptyState({
  icon = 'car-outline',
  title,
  description,
  buttonTitle,
  onPress,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.circle}>
        <Ionicons name={icon} size={54} color={COLORS.primary} />
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>

      {buttonTitle && onPress && (
        <CustomButton
          title={buttonTitle}
          onPress={onPress}
          style={styles.button}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    minHeight: 300,
  },
  circle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: COLORS.lightBlue,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: COLORS.muted,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 10,
  },
  button: {
    marginTop: 24,
    minWidth: 180,
  },
});
