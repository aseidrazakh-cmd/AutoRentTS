import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { AuthProvider } from './src/context/AuthContext';
import { BookingProvider } from './src/context/BookingContext';
import { FavoritesProvider } from './src/context/FavoritesContext';
import { ComparisonProvider } from './src/context/ComparisonContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <View style={styles.root}>
      <View style={styles.app}>
        <SafeAreaProvider>
          <AuthProvider>
            <FavoritesProvider>
              <BookingProvider>
                <ComparisonProvider>
                  <NavigationContainer>
                    <StatusBar style="auto" />
                    <AppNavigator />
                  </NavigationContainer>
                </ComparisonProvider>
              </BookingProvider>
            </FavoritesProvider>
          </AuthProvider>
        </SafeAreaProvider>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
  },
  app: {
    flex: 1,
    width: '100%',
    maxWidth: Platform.OS === 'web' ? 450 : undefined,
    backgroundColor: '#FFFFFF',
  },
});
