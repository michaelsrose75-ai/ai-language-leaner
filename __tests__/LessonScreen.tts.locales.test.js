import React from 'react';
import { render } from '@testing-library/react-native';
import LessonScreen from '../screens/LessonScreen';

jest.mock('../lib/openai', () => ({ fetchLesson: jest.fn().mockResolvedValue({ prompt: '', answer: '', explanation: '' }) }));

describe('LessonScreen TTS locales', () => {
  it('sets German locale for de', () => {
    const route = { params: { language: { id: 'de', name: 'German', flag: '🇩🇪' } } };
    const Tts = require('react-native-tts');
  render(<LessonScreen route={route} skipLoad={true} />);
    expect(Tts.setDefaultLanguage).toHaveBeenCalledWith('de-DE');
  });

  it('sets Italian locale for it', () => {
    const route = { params: { language: { id: 'it', name: 'Italian', flag: '🇮🇹' } } };
    const Tts = require('react-native-tts');
  render(<LessonScreen route={route} skipLoad={true} />);
    expect(Tts.setDefaultLanguage).toHaveBeenCalledWith('it-IT');
  });

  it('falls back to en-US for unknown ids', () => {
    const route = { params: { language: { id: 'xx', name: 'Xx', flag: '❓' } } };
    const Tts = require('react-native-tts');
    render(<LessonScreen route={route} skipLoad={true} />);
    expect(Tts.setDefaultLanguage).toHaveBeenCalledWith('en-US');
  });

  it('sets Portuguese (Brazil) for pt', () => {
    const route = { params: { language: { id: 'pt', name: 'Portuguese', flag: '🇧🇷' } } };
    const Tts = require('react-native-tts');
    render(<LessonScreen route={route} skipLoad={true} />);
    expect(Tts.setDefaultLanguage).toHaveBeenCalledWith('pt-BR');
  });

  it('sets Russian for ru', () => {
    const route = { params: { language: { id: 'ru', name: 'Russian', flag: '🇷🇺' } } };
    const Tts = require('react-native-tts');
    render(<LessonScreen route={route} skipLoad={true} />);
    expect(Tts.setDefaultLanguage).toHaveBeenCalledWith('ru-RU');
  });

  it('sets Japanese for ja', () => {
    const route = { params: { language: { id: 'ja', name: 'Japanese', flag: '🇯🇵' } } };
    const Tts = require('react-native-tts');
    render(<LessonScreen route={route} skipLoad={true} />);
    expect(Tts.setDefaultLanguage).toHaveBeenCalledWith('ja-JP');
  });
});
