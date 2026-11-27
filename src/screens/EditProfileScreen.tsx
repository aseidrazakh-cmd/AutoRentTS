import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useAuth } from '../context/AuthContext';
import { COLORS } from '../theme/colors';
import ScreenHeader from '../components/ScreenHeader';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

type Props = NativeStackScreenProps<RootStackParamList, 'EditProfile'>;

export default function EditProfileScreen({ navigation }: Props) {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [city, setCity] = useState(user?.city || 'Almaty');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const save = async () => {
    if (!name.trim() || !phone.trim()) {
      setError('Please complete all fields.');
      return;
    }

    setLoading(true);
    try {
      await updateProfile({ name: name.trim(), phone: phone.trim(), city });
      navigation.goBack();
    } catch {
      setError('Unable to save profile.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Edit Profile" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={55} color={COLORS.white} />
        </View>

        <CustomInput label="Full Name" icon="person-outline"
          value={name} onChangeText={setName} />

        <CustomInput label="Email Address" icon="mail-outline"
          value={user?.email || ''} editable={false} />

        <CustomInput label="Phone Number" icon="call-outline"
          value={phone} onChangeText={setPhone} keyboardType="phone-pad" />

        <Text style={styles.heading}>Choose City</Text>

        <View style={styles.cities}>
          {['Almaty', 'Astana', 'Shymkent', 'Karaganda'].map(item => (
            <TouchableOpacity key={item}
              style={[styles.city, city === item && styles.selected]}
              onPress={() => setCity(item)}>
              <Text style={{ color: city === item ? COLORS.white : COLORS.text }}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {!!error && <Text style={styles.error}>{error}</Text>}

        <CustomButton title="Save Changes" onPress={save} loading={loading} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  content: { padding: 24 },
  avatar: { width: 110, height: 110, borderRadius: 55, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginBottom: 30 },
  heading: { fontSize: 16, fontWeight: '700', color: COLORS.text, marginBottom: 12 },
  cities: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 28 },
  city: { padding: 14, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border },
  selected: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  error: { color: COLORS.error, marginBottom: 15 },
});
