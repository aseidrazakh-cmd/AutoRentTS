import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS } from '../theme/colors';
import { useAuth } from '../context/AuthContext';
import ScreenHeader from '../components/ScreenHeader';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

const questions = [
  { question: 'How do I book a car?', answer: 'Choose a car, select your rental dates and confirm the booking.' },
  { question: 'Can I cancel my booking?', answer: 'Open My Bookings and select Cancel Booking.' },
  { question: 'What payment methods are available?', answer: 'The demo supports simulated card payments and cash at pick-up.' },
  { question: 'Where can I pick up my car?', answer: 'Select City Center, Airport or Railway Station during booking.' },
  { question: 'Is this a real rental service?', answer: 'No. AutoRent is an educational mobile application prototype.' },
];

export default function SupportScreen() {
  const { user } = useAuth();
  const [expanded, setExpanded] = useState<number | null>(null);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!subject.trim() || !message.trim()) {
      setStatus('Please complete both fields.');
      return;
    }

    setLoading(true);

    try {
      const key = 'autorent_support_' + (user?.id || 'guest');
      const value = await AsyncStorage.getItem(key);
      const previous = value ? JSON.parse(value) : [];

      await AsyncStorage.setItem(key, JSON.stringify([
        ...previous,
        { id: Date.now(), subject, message, createdAt: new Date().toISOString() },
      ]));

      setSubject('');
      setMessage('');
      setStatus('Your demo request has been saved locally.');
    } catch {
      setStatus('Unable to save your request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Help & Support" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.banner}>
          <Ionicons name="headset-outline" size={55} color={COLORS.white} />
          <Text style={styles.bannerTitle}>How can we help?</Text>
          <Text style={styles.bannerText}>Find answers to your questions.</Text>
        </View>

        <Text style={styles.heading}>Frequently Asked Questions</Text>

        {questions.map((item, index) => (
          <TouchableOpacity key={index} style={styles.card}
            onPress={() => setExpanded(expanded === index ? null : index)}>
            <View style={styles.row}>
              <Text style={styles.question}>{item.question}</Text>
              <Ionicons name={expanded === index ? 'chevron-up' : 'chevron-down'}
                size={20} color={COLORS.primary} />
            </View>
            {expanded === index && <Text style={styles.answer}>{item.answer}</Text>}
          </TouchableOpacity>
        ))}

        <Text style={styles.heading}>Support Request</Text>

        <CustomInput label="Subject" placeholder="Enter subject"
          value={subject} onChangeText={setSubject} />

        <CustomInput label="Message" placeholder="Describe your question"
          value={message} onChangeText={setMessage} multiline
          style={{ minHeight: 100, textAlignVertical: 'top', paddingTop: 14 }} />

        <Text style={styles.note}>
          This demo saves requests locally and does not send them to a support team.
        </Text>

        {!!status && <Text style={styles.status}>{status}</Text>}

        <CustomButton title="Save Request" onPress={submit} loading={loading} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20, paddingBottom: 35 },
  banner: { backgroundColor: COLORS.primary, borderRadius: 22, padding: 25, alignItems: 'center' },
  bannerTitle: { color: COLORS.white, fontSize: 25, fontWeight: '900', marginTop: 15 },
  bannerText: { color: '#DBEAFE', marginTop: 8 },
  heading: { fontSize: 20, fontWeight: '800', color: COLORS.text, marginTop: 25, marginBottom: 18 },
  card: { padding: 17, borderRadius: 14, backgroundColor: COLORS.white, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  question: { flex: 1, fontSize: 14, fontWeight: '700', color: COLORS.text },
  answer: { fontSize: 14, color: COLORS.muted, lineHeight: 22, marginTop: 12 },
  note: { color: COLORS.muted, fontSize: 12, lineHeight: 18, marginBottom: 15 },
  status: { color: COLORS.primary, fontSize: 13, marginBottom: 15 },
});
