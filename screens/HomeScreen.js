import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import useShowAdmin from '../lib/useShowAdmin';

const languages = [
  { id: 'es', name: 'Spanish', flag: '🇪🇸' },
  { id: 'fr', name: 'French', flag: '🇫🇷' },
  { id: 'de', name: 'German', flag: '🇩🇪' },
  { id: 'it', name: 'Italian', flag: '🇮🇹' },
];

export default function HomeScreen({ navigation }) {
  const [selectedLang, setSelectedLang] = useState(null);
  const showAdmin = useShowAdmin();

  const startLearning = async () => {
    if (selectedLang) {
      await AsyncStorage.setItem('selectedLang', selectedLang.id);
      navigation.navigate('Lesson', { language: selectedLang });
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title} testID="home-title" accessibilityRole="header" accessibilityLabel="Choose Language">Choose Language</Text>
      {languages.map(lang => (
        <TouchableOpacity
          key={lang.id}
          style={[styles.langButton, selectedLang?.id === lang.id && styles.selected]}
          onPress={() => setSelectedLang(lang)}
          testID={`lang-button-${lang.id}`}
          accessibilityLabel={`Select ${lang.name}`}
          accessibilityRole="button"
        >
          <Text style={styles.langFlag} testID={`lang-flag-${lang.id}`}>{lang.flag}</Text>
          <Text style={styles.langName} testID={`lang-name-${lang.id}`}>{lang.name}</Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity style={styles.startButton} onPress={startLearning} disabled={!selectedLang} testID="start-button" accessibilityLabel="Start Learning" accessibilityRole="button">
        <Text style={styles.startButtonText}>Start Learning</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.progressButton} onPress={() => navigation.navigate('Progress')} testID="progress-button" accessibilityLabel="Progress" accessibilityRole="button">
        <Text style={styles.progressButtonText}>Progress</Text>
      </TouchableOpacity>
      {showAdmin && (
        <TouchableOpacity style={[styles.progressButton, { marginTop: 12 }]} onPress={() => navigation.navigate('AdminLocales')} testID="admin-button" accessibilityLabel="Admin">
          <Text style={styles.progressButtonText}>Admin</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8f9fa' },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginVertical: 30 },
  langButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    marginVertical: 10,
    backgroundColor: 'white',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  selected: { borderColor: '#4f46e5', borderWidth: 2 },
  langFlag: { fontSize: 32, marginRight: 15 },
  langName: { fontSize: 18, fontWeight: '600' },
  startButton: {
    backgroundColor: '#4f46e5',
    padding: 18,
    borderRadius: 12,
    marginTop: 20,
    alignItems: 'center',
  },
  startButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  progressButton: {
    backgroundColor: 'transparent',
    padding: 18,
    borderRadius: 12,
    marginTop: 10,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#4f46e5',
  },
  progressButtonText: { color: '#4f46e5', fontSize: 16, fontWeight: '600' },
});
