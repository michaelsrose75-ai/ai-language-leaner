import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './screens/HomeScreen';
import LessonScreen from './screens/LessonScreen';
import ProgressScreen from './screens/ProgressScreen';
import AdminLocalesScreen from './screens/AdminLocalesScreen';
import { loadOverrides } from './lib/ttsLocales';

const Stack = createStackNavigator();

export default function App() {
  useEffect(() => {
    // Load any persisted TTS locale overrides at startup. This is async and
    // non-blocking for the UI.
    loadOverrides().catch(() => {
      /* ignore errors */
    });
  }, []);
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'AI Language Learner' }} />
        <Stack.Screen name="Lesson" component={LessonScreen} />
        <Stack.Screen name="Progress" component={ProgressScreen} />
        <Stack.Screen name="AdminLocales" component={AdminLocalesScreen} options={{ title: 'Admin - Locales' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
