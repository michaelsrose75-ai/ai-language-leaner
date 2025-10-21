import React from 'react';
import { render, waitFor } from '@testing-library/react-native';
import LessonScreen from '../screens/LessonScreen';

const route = { params: { language: { id: 'fr', name: 'French', flag: '🇫🇷' } } };

jest.mock('../lib/openai', () => ({ fetchLesson: jest.fn().mockResolvedValue({ prompt: 'Bonjour', answer: 'bonjour', explanation: '' }) }));

describe('LessonScreen TTS French', () => {
  it('sets French TTS language on mount', async () => {
    const Tts = require('react-native-tts');
  render(<LessonScreen route={route} skipLoad={true} />);
    expect(Tts.setDefaultLanguage).toHaveBeenCalledWith('fr-FR');
  });
});
