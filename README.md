# ai-language-leaner

This repository is a small React Native app: "AI Language Learner". The original source for the screens was embedded in this `README.md` for demonstration; the components have been extracted to `App.js` and `screens/*`.

Where to find code
- `App.js` - main app entry (React Navigation stack).
- `screens/HomeScreen.js` - language selection and navigation.
- `screens/LessonScreen.js` - lesson generation (OpenAI), voice input, and TTS.
- `screens/ProgressScreen.js` - local progress UI and AsyncStorage reads.

Quick setup

Install dependencies and native modules:

```bash
npm install
# iOS only (macOS):
cd ios && pod install
```

Environment
- Provide `OPENAI_API_KEY` in your environment or use a `.env` solution. The code reads `process.env.OPENAI_API_KEY` as a fallback. Do not commit your API key.

Environment variables
- Use `.env` locally or a native env library to provide secrets.

Quick example:

```bash
# copy the example file
cp .env.example .env
# edit .env and add your real key (DO NOT COMMIT .env)
```

Recommended approaches for React Native:
- react-native-config - stores env in native config (recommended for device builds)
- react-native-dotenv - Babel plugin that exposes variables via `@env` during bundling

Notes:
- The code falls back to `process.env.OPENAI_API_KEY` in Node/Jest and will read `process.env` when running tests. For device/emulator builds, prefer one of the libraries above.

Testing guidelines
------------------

To keep unit tests robust and maintainable:

- Prefer querying UI elements by `testID` when writing tests for React Native components. Text-based queries (getByText) can be brittle because React Native may render mixed children arrays (e.g., ['Level ', 3]).
- Use the `test-utils/renderWithProviders.js` helper to render components in tests. It centralizes future wrappers (navigation, theming, or providers) and keeps test setup consistent.
- Keep native modules mocked (see `jest.setup.js`) and use the provided AsyncStorage mock for persistent state tests.

Example
-------
Import the helper in your test:

```javascript
import renderWithProviders from '../test-utils/renderWithProviders';
const { getByTestId } = renderWithProviders(<MyComponent />);
```

This project configures Jest to ignore the `test-utils` folder to prevent helpers from being executed as test suites.
- Never commit your API key. Add `.env` to `.gitignore`.

Running
- Android: `npx react-native run-android` (requires Android SDK)
- iOS: `npx react-native run-ios` (requires macOS + Xcode)

Notes and next steps
- AsyncStorage keys used by the app: `selectedLang`, `lessons`, `streak`, `userLevel`, `consecutiveCorrect`.
- The `LessonScreen` does a POST to OpenAI's chat completions and uses simple regex parsing. Consider extracting a small `lib/openai.js` helper and add tests for the parsing logic.
- Voice and TTS rely on native modules (`react-native-voice`, `react-native-tts`). Ensure permissions (RECORD_AUDIO) and proper linking/pods when testing on devices.

See `docs/ANDROID-PERMISSIONS.md` for detailed Android permission steps, emulator notes, and adb commands.

If you want, I can:
- Move any remaining code from `README.md` into files (done).
- Add `lib/openai.js` and replace the inline axios call.
- Add a small Jest test for the parser logic.

---
Updated files:
- `App.js`
- `screens/HomeScreen.js`
- `screens/LessonScreen.js`
- `screens/ProgressScreen.js`

        <Text style={styles.statNumber}>Level {stats.level}</Text>
        <Text style={styles.statLabel}>Current Level</Text>
      </View>

      <View style={styles.statCard}>
        <Text style={styles.statNumber}>{stats.consecutive}</Text>
        <Text style={styles.statLabel}>Consecutive Correct</Text>
      </View>

      <View style={styles.languagesCard}>
        <Text style={styles.cardTitle}>Language</Text>
        {stats.languages.map(lang => (
          <Text key={lang} style={styles.langChip}>{lang}</Text>
        ))}
      </View>
    </ScrollView>
  );
}

// Update styles to add the new stat cards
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

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Your Progress</Text>
      
      <View style={styles.statCard}>
        <Text style={styles.statNumber}>{stats.lessons}</Text>
        <Text style={styles.statLabel}>Lessons Completed</Text>
      </View>

      <View style={styles.statCard}>
        <Text style={styles.statNumber}>{stats.streak}</Text>
        <Text style={styles.statLabel}>Current Streak</Text>
      </View>

      <View style={styles.languagesCard}>
        <Text style={styles.cardTitle}>Languages</Text>
        {stats.languages.map(lang => (
          <Text key={lang} style={styles.langChip}>{lang}</Text>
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
    marginRight: 10,
    marginBottom: 10,
    alignSelf: 'flex-start'
  },
});
# Replace OPENAI_API_KEY in LessonScreen.js
# Android
npx react-native run-android

# iOS  
npx react-native run-ios
npm install react-native-dotenv
module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  plugins: [
    ['module:react-native-dotenv', {
      moduleName: '@env',
      path: '.env',
    }],
  ],
};
OPENAI_API_KEY=sk-your-actual-key-here
npm install --save-dev @types/react-native-dotenv
import { OPENAI_API_KEY } from '@env';
// DELETE this line:
// const OPENAI_API_KEY = 'YOUR_OPENAI_API_KEY';

// Replace in axios headers:
// headers: { Authorization: `Bearer ${OPENAI_API_KEY}` }
import AsyncStorage from '@react-native-async-storage/async-storage';
const saveProgress = async (isCorrect) => {
  if (isCorrect) {
    const lessons = (await AsyncStorage.getItem('lessons') || '0');
    const streak = (await AsyncStorage.getItem('streak') || '0');
    await AsyncStorage.setItem('lessons', (parseInt(lessons) + 1).toString());
    await AsyncStorage.setItem('streak', (parseInt(streak) + 1).toString());
  } else {
    await AsyncStorage.setItem('streak', '0');
  }
};
const nextLesson = async () => {
  await saveProgress(isCorrect);
  generateLesson();
};
const checkAnswer = async (answer) => {
  const normalizedUser = answer.toLowerCase().trim();
  const normalizedCorrect = lesson.answer.toLowerCase().trim();
  const correct = normalizedUser.includes(normalizedCorrect.split(' ')[0]) || 
                  normalizedCorrect.includes(normalizedUser.split(' ')[0]);
  setIsCorrect(correct);
  
  if (correct) {
    await saveProgress(true);
  }
};# Clear cache
npx react-native start --reset-cache

# New terminal: Android/iOS
npx react-native run-android
# OR
npx react-native run-ios
// Add after existing useState declarations
const [userLevel, setUserLevel] = useState(1);
const [consecutiveCorrect, setConsecutiveCorrect] = useState(0);

// Add after saveProgress function
const loadUserLevel = async () => {
  const level = await AsyncStorage.getItem('userLevel') || '1';
  const consecutive = await AsyncStorage.getItem('consecutiveCorrect') || '0';
  setUserLevel(parseInt(level));
  setConsecutiveCorrect(parseInt(consecutive));
};

const saveLevelProgress = async (isCorrect) => {
  if (isCorrect) {
    const newConsecutive = consecutiveCorrect + 1;
    setConsecutiveCorrect(newConsecutive);
    await AsyncStorage.setItem('consecutiveCorrect', newConsecutive.toString());
    
    // Level up every 5 correct answers
    if (newConsecutive % 5 === 0) {
      const newLevel = userLevel + 1;
      setUserLevel(newLevel);
      await AsyncStorage.setItem('userLevel', newLevel.toString());
    }
  } else {
    setConsecutiveCorrect(0);
    await AsyncStorage.setItem('consecutiveCorrect', '0');
  }
};

// Update saveProgress to use saveLevelProgress
const saveProgress = async (isCorrect) => {
  await saveLevelProgress(isCorrect);
  
  if (isCorrect) {
    const lessons = (await AsyncStorage.getItem('lessons') || '0');
    const streak = (await AsyncStorage.getItem('streak') || '0');
    await AsyncStorage.setItem('lessons', (parseInt(lessons) + 1).toString());
    await AsyncStorage.setItem('streak', (parseInt(streak) + 1).toString());
  } else {
    await AsyncStorage.setItem('streak', '0');
  }
};

// Update generateLesson with difficulty
const generateLesson = async () => {
  const difficultyPrompts = {
    1: 'Generate EASY beginner lesson. Simple greetings, numbers 1-10. Single words or 2-word phrases.',
    2: 'Generate EASY-MEDIUM lesson. Basic sentences, present tense verbs. 3-5 words.',
    3: 'Generate MEDIUM lesson. Common phrases, questions, basic grammar. 5-8 words.',
    4: 'Generate MEDIUM-HARD lesson. Past/future tense, adjectives, connectors. 8-12 words.',
    5: 'Generate HARD lesson. Complex sentences, idioms, cultural context. 12+ words.'
  };

  const prompt = `Generate a level ${userLevel} ${language.name} language lesson:
${difficultyPrompts[userLevel] || difficultyPrompts[1]}

Format exactly:
Prompt: [question]
Answer: [correct answer]
Explanation: [teaching point with grammar/culture note]

Keep conversational, practical.`;

  // ... rest of generateLesson remains same
};
useEffect(() => {
  loadUserLevel(); // Add this
  Voice.onSpeechStart = () => setIsListening(true);
  // ... rest unchanged
}, []);
// Replace langTitle section
<View style={styles.header}>
  <Text style={styles.langTitle}>{language.flag} {language.name}</Text>
  <View style={styles.levelContainer}>
    <Text style={styles.levelLabel}>Level {userLevel}</Text>
    <View style={styles.progressBar}>
      <View style={[styles.progressFill, { width: `${(consecutiveCorrect % 5) * 20}%` }]} />
    </View>
    <Text style={styles.progressText}>
      {consecutiveCorrect % 5}/5 to next level
    </Text>
  </View>
</View>
// Add to styles object
header: { 
  alignItems: 'center', 
  marginBottom: 20 
},
levelContainer: { 
  backgroundColor: 'white', 
  padding: 12, 
  borderRadius: 20, 
  alignItems: 'center',
  shadowColor: '#000', 
  shadowOpacity: 0.1, 
  shadowRadius: 8, 
  elevation: 3,
  marginTop: 10
},
levelLabel: { 
  fontSize: 18, 
  fontWeight: 'bold', 
  color: '#4f46e5' 
},
progressBar: { 
  height: 8, 
  width: 120, 
  backgroundColor: '#e5e7eb', 
  borderRadius: 4, 
  overflow: 'hidden',
  marginVertical: 8 
},
progressFill: { 
  height: '100%', 
  backgroundColor: '#10b981' 
},
progressText: { 
  fontSize: 12, 
  color: '#6b7280' 
},
const loadStats = async () => {
  const lessons = await AsyncStorage.getItem('lessons') || '0';
  const streak = await AsyncStorage.getItem('streak') || '0';
  const level = await AsyncStorage.getItem('userLevel') || '1';
  const consecutive = await AsyncStorage.getItem('consecutiveCorrect') || '0';
  const selectedLang = await AsyncStorage.getItem('selectedLang') || 'None';
  
  setStats({
    lessons: parseInt(lessons),
    streak: parseInt(streak),
    level: parseInt(level),
    consecutive: parseInt(consecutive),
    languages: [selectedLang],
  });
};
# Clear cache & run
npx react-native start --reset-cache
# New terminal:
npx react-native run-android  # or run-ios

