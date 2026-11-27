import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, Switch, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { COLORS } from '../theme/colors';
import ScreenHeader from '../components/ScreenHeader';
import ProfileRow from '../components/ProfileRow';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

interface Preferences {
  notifications: boolean;
  offers: boolean;
  reminders: boolean;
}

export default function SettingsScreen({ navigation }: Props) {
  const [preferences, setPreferences] = useState<Preferences>({
    notifications: true,
    offers: false,
    reminders: true,
  });

  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('autorent_settings')
      .then(value => {
        if (value) setPreferences(JSON.parse(value));
      })
      .catch(console.log)
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (ready) {
      AsyncStorage.setItem(
        'autorent_settings',
        JSON.stringify(preferences)
      ).catch(console.log);
    }
  }, [preferences, ready]);

  const options: {
    key: keyof Preferences;
    title: string;
    subtitle: string;
  }[] = [
    {
      key: 'notifications',
      title: 'Notifications',
      subtitle: 'Booking notification preference',
    },
    {
      key: 'offers',
      title: 'Special Offers',
      subtitle: 'Promotional message preference',
    },
    {
      key: 'reminders',
      title: 'Rental Reminders',
      subtitle: 'Rental reminder preference',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Settings" />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Notification Preferences</Text>

        <View style={styles.group}>
          {options.map(item => (
            <View key={item.key} style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.subtitle}>{item.subtitle}</Text>
              </View>

              <Switch
                disabled={!ready}
                value={preferences[item.key]}
                trackColor={{
                  false: COLORS.border,
                  true: COLORS.primary,
                }}
                onValueChange={value =>
                  setPreferences(previous => ({
                    ...previous,
                    [item.key]: value,
                  }))
                }
              />
            </View>
          ))}
        </View>

        <Text style={styles.note}>
          Preferences are saved locally. Push notifications are not connected in this demo.
        </Text>

        <Text style={styles.heading}>General</Text>

        <View style={styles.group}>
          <View style={styles.row}>
            <Text style={styles.title}>Language</Text>
            <Text style={styles.subtitle}>English</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.title}>Currency</Text>
            <Text style={styles.subtitle}>KZT</Text>
          </View>

          <ProfileRow
            icon="person-outline"
            title="Account Settings"
            onPress={() => navigation.navigate('EditProfile')}
          />

          <ProfileRow
            icon="help-circle-outline"
            title="Help Center"
            onPress={() => navigation.navigate('Support')}
          />
        </View>

        <Text style={styles.heading}>About Application</Text>

        <View style={styles.group}>
          <View style={styles.row}>
            <Text style={styles.title}>Application</Text>
            <Text style={styles.subtitle}>AutoRent</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.title}>Version</Text>
            <Text style={styles.subtitle}>1.0.0</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.title}>Technology</Text>
            <Text style={styles.subtitle}>React Native / TypeScript</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 18,
    paddingBottom: 35,
  },
  heading: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.text,
    marginVertical: 15,
  },
  group: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    padding: 16,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 5,
  },
  note: {
    fontSize: 12,
    color: COLORS.muted,
    lineHeight: 18,
    marginTop: 12,
  },
});
