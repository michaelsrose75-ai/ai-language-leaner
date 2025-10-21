import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet, Alert } from 'react-native';
import Voice from '@react-native-voice/voice';
import Tts from 'react-native-tts';
import { fetchLesson } from '../lib/openai';
import { getTtsLocale, getVoiceLocale } from '../lib/ttsLocales';

export default function LessonScreen({ route, skipLoad = false }) {
  const { language } = route.params;
  const [lesson, setLesson] = useState({ prompt: '', answer: '', explanation: '' });
  const [userAnswer, setUserAnswer] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isCorrect, setIsCorrect] = useState(null);

  useEffect(() => {
    Voice.onSpeechStart = () => setIsListening(true);
    Voice.onSpeechEnd = () => setIsListening(false);
    Voice.onSpeechResults = onSpeechResults;
    Voice.onSpeechError = () => setIsListening(false);
    return () => Voice.destroy();
  }, []);

  // Set TTS language synchronously on language change
  useEffect(() => {
    Tts.setDefaultLanguage(getTtsLocale(language.id));
  }, [language]);

  // Generate lesson unless tests or callers opt out via skipLoad
  useEffect(() => {
    if (!skipLoad) {
      generateLesson();
    }
  }, [language, skipLoad]);

  const generateLesson = async () => {
    try {
      const parsed = await fetchLesson(language.name);
      setLesson({ prompt: parsed.prompt, answer: parsed.answer, explanation: parsed.explanation });
      setUserAnswer('');
      setIsCorrect(null);
    } catch (error) {
      Alert.alert('Error', 'Failed to generate lesson. Check API key.');
    }
  };

  const onSpeechResults = (e) => {
    setUserAnswer(e.value[0]);
    checkAnswer(e.value[0]);
  };

  const checkAnswer = (answer) => {
    const normalizedUser = answer.toLowerCase().trim();
    const normalizedCorrect = lesson.answer.toLowerCase().trim();
    setIsCorrect(normalizedUser.includes(normalizedCorrect.split(' ')[0]) || 
                normalizedCorrect.includes(normalizedUser.split(' ')[0]));
  };

  const speakPrompt = () => Tts.speak(lesson.prompt);
  const speakAnswer = () => Tts.speak(lesson.answer);

  const nextLesson = () => generateLesson();

  return (
    <View style={styles.container}>
      <Text style={styles.langTitle} testID="lesson-language" accessibilityLabel={`${language.name} language`}>{language.flag} {language.name}</Text>
      
      <View style={styles.lessonCard}>
        <Text style={styles.prompt} testID="lesson-prompt" accessibilityLabel={`Prompt: ${lesson.prompt}`}>{lesson.prompt}</Text>
        <TouchableOpacity style={styles.speakButton} onPress={speakPrompt} testID="speak-prompt" accessibilityLabel="Play prompt">
          <Text style={styles.speakButtonText}>🔊 Prompt</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        style={[styles.answerInput, isCorrect === true && styles.correctInput, isCorrect === false && styles.wrongInput]}
        value={userAnswer}
        onChangeText={setUserAnswer}
        placeholder="Type or speak your answer"
        testID="answer-input"
        accessibilityLabel="Answer input"
        onSubmitEditing={() => checkAnswer(userAnswer)}
      />

      <TouchableOpacity
        style={[styles.micButton, isListening && styles.micActive]}
        onPress={isListening ? () => Voice.stop() : () => {
          Voice.start(getVoiceLocale(language.id));
        }}
        testID="mic-button"
        accessibilityLabel={isListening ? 'Stop recording' : 'Start recording'}
      >
        <Text style={styles.micText}>{isListening ? '⏹️' : '🎤'}</Text>
      </TouchableOpacity>

      {isCorrect !== null && (
        <View style={[styles.feedback, isCorrect ? styles.correctFeedback : styles.wrongFeedback]}>
          <Text style={styles.feedbackText}>
            {isCorrect ? '✅ Correct!' : '❌ Try again'}
          </Text>
          {isCorrect && (
            <Text style={styles.explanation}>{lesson.explanation}</Text>
          )}
        </View>
      )}

      <TouchableOpacity style={styles.nextButton} onPress={isCorrect ? nextLesson : () => checkAnswer(userAnswer)} testID="next-button" accessibilityLabel={isCorrect ? 'Next lesson' : 'Check answer'}>
        <Text style={styles.nextButtonText}>{isCorrect ? 'Next Lesson' : 'Check Answer'}</Text>
      </TouchableOpacity>

      {isCorrect && <TouchableOpacity style={styles.speakButton} onPress={speakAnswer} testID="hear-correct-btn" accessibilityLabel="Hear correct answer">
        <Text style={styles.speakButtonText}>🔊 Hear Correct Answer</Text>
      </TouchableOpacity>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8f9fa' },
  langTitle: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  lessonCard: { backgroundColor: 'white', padding: 20, borderRadius: 12, marginBottom: 20, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, elevation: 3 },
  prompt: { fontSize: 20, marginBottom: 15, lineHeight: 24 },
  speakButton: { backgroundColor: '#10b981', padding: 12, borderRadius: 8, alignItems: 'center' },
  speakButtonText: { color: 'white', fontWeight: '600' },
  answerInput: { backgroundColor: 'white', padding: 15, fontSize: 18, borderRadius: 12, marginBottom: 20, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, elevation: 3 },
  correctInput: { borderColor: '#10b981', borderWidth: 2 },
  wrongInput: { borderColor: '#ef4444', borderWidth: 2 },
  micButton: { backgroundColor: '#3b82f6', padding: 20, borderRadius: 50, alignItems: 'center', marginBottom: 20 },
  micActive: { backgroundColor: '#ef4444' },
  micText: { fontSize: 24 },
  feedback: { padding: 15, borderRadius: 12, marginBottom: 20 },
  correctFeedback: { backgroundColor: '#d1fae5' },
  wrongFeedback: { backgroundColor: '#fee2e2' },
  feedbackText: { fontSize: 18, fontWeight: 'bold' },
  explanation: { marginTop: 8, fontSize: 16, color: '#374151' },
  nextButton: { backgroundColor: '#4f46e5', padding: 18, borderRadius: 12, alignItems: 'center', marginBottom: 10 },
  nextButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});
