import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, Alert, Switch } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { localeMap as defaultMap } from '../lib/ttsLocales';

const STORAGE_KEY = 'ttsLocaleOverrides';

export default function AdminLocalesScreen() {
  const [map, setMap] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          setMap({ ...defaultMap, ...parsed });
        } else {
          setMap({ ...defaultMap });
        }
        // load showAdmin flag
        const showVal = await AsyncStorage.getItem('showAdmin');
        setShowAdmin(showVal === '1' || showVal === 'true');
      } catch (e) {
        setMap({ ...defaultMap });
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const save = async () => {
    try {
      // Only persist keys that differ from defaultMap
      const overrides = {};
      Object.keys(map).forEach((k) => {
        if (map[k] !== defaultMap[k]) overrides[k] = map[k];
      });
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
      Alert.alert('Saved', 'Locale overrides saved');
    } catch (e) {
      Alert.alert('Error', 'Failed to save overrides');
    }
  };

  const [showAdmin, setShowAdmin] = useState(false);

  const toggleShowAdmin = async (val) => {
    try {
      setShowAdmin(val);
      await AsyncStorage.setItem('showAdmin', val ? '1' : '0');
      Alert.alert('Saved', `Admin access ${val ? 'enabled' : 'disabled'}`);
    } catch (e) {
      Alert.alert('Error', 'Failed to save admin toggle');
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <Text style={styles.key}>{item}</Text>
      <TextInput
        style={styles.input}
        value={map[item]}
        onChangeText={(text) => setMap((m) => ({ ...m, [item]: text }))}
        accessibilityLabel={`locale-${item}`}
        testID={`locale-${item}`}
      />
    </View>
  );

  if (loading) return <Text>Loading...</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TTS Locale Overrides</Text>
      <FlatList
        data={Object.keys(map)}
        keyExtractor={(k) => k}
        renderItem={renderItem}
      />
      <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 12 }}>
        <Text style={{ marginRight: 12 }}>Show Admin</Text>
        <Switch value={showAdmin} onValueChange={toggleShowAdmin} testID="toggle-show-admin" />
      </View>
      <Button title="Save Overrides" onPress={save} testID="save-overrides-btn" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  key: { width: 60, fontWeight: '600' },
  input: { flex: 1, borderWidth: 1, borderColor: '#ddd', padding: 8, borderRadius: 6 },
});
