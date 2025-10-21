import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useProgressStats } from '../lib/useProgressStats';

export default function ProgressScreen({ initialStats = null, skipLoad = false }) {
  // useProgressStats handles async loading from storage; tests can pass initialStats or skipLoad to avoid the async load
  const [stats] = useProgressStats(initialStats, { skipLoad });

  return (
    <ScrollView style={styles.container}>
  <Text style={styles.title} testID="progress-title" accessibilityRole="header" accessibilityLabel="Your Progress">Your Progress</Text>
      
      <View style={styles.statCard}>
        <Text style={styles.statNumber} testID="lessons-number" accessibilityLabel={`Lessons completed ${stats.lessons}`}>{stats.lessons}</Text>
        <Text style={styles.statLabel}>Lessons Completed</Text>
      </View>

      <View style={styles.statCard}>
        <Text style={styles.statNumber} testID="streak-number" accessibilityLabel={`Current streak ${stats.streak}`}>{stats.streak}</Text>
        <Text style={styles.statLabel}>🔥 Current Streak</Text>
      </View>

      <View style={styles.statCard}>
        <Text style={styles.statNumber} testID="level-number" accessibilityLabel={`Level ${stats.level}`}>Level {stats.level}</Text>
        <Text style={styles.statLabel}>Current Level</Text>
      </View>

      <View style={styles.statCard}>
        <Text style={styles.statNumber} testID="consecutive-number" accessibilityLabel={`Consecutive correct ${stats.consecutive}`}>{stats.consecutive}</Text>
        <Text style={styles.statLabel}>Consecutive Correct</Text>
      </View>

      <View style={styles.languagesCard}>
        <Text style={styles.cardTitle}>Language</Text>
        {stats.languages.map(lang => (
          <Text key={lang} style={styles.langChip} testID={`lang-${lang}`} accessibilityLabel={`Language ${lang}`}>{lang}</Text>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8f9fa' },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginVertical: 30 },
  statCard: { 
    backgroundColor: 'white', 
    padding: 25, 
    borderRadius: 12, 
    alignItems: 'center', 
    marginBottom: 20,
    shadowColor: '#000', 
    shadowOpacity: 0.1, 
    shadowRadius: 8, 
    elevation: 3 
  },
  statNumber: { fontSize: 48, fontWeight: 'bold', color: '#4f46e5' },
  statLabel: { fontSize: 16, color: '#6b7280', marginTop: 5 },
  languagesCard: { 
    backgroundColor: 'white', 
    padding: 20, 
    borderRadius: 12,
    shadowColor: '#000', 
    shadowOpacity: 0.1, 
    shadowRadius: 8, 
    elevation: 3 
  },
  cardTitle: { fontSize: 18, fontWeight: '600', marginBottom: 15 },
  langChip: { 
    backgroundColor: '#e0e7ff', 
    color: '#4f46e5', 
    paddingHorizontal: 12, 
    paddingVertical: 6, 
    borderRadius: 20, 
    fontSize: 14,
    alignSelf: 'center'
  },
});
