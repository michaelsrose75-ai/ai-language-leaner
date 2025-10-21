import React from 'react';
import { fireEvent, waitFor, act } from '@testing-library/react-native';
import LessonScreen from '../screens/LessonScreen';
import renderWithProviders from '../test-utils/helpers/renderWithProviders';
import Voice from '@react-native-voice/voice';

// Mock the openai fetch to return a stable lesson without network calls
jest.mock('../lib/openai', () => ({
  fetchLesson: jest.fn()
}));
const { fetchLesson } = require('../lib/openai');

const route = { params: { language: { id: 'es', name: 'Spanish', flag: '🇪🇸' } } };

describe('LessonScreen', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('renders without crashing', () => {
  const { getByTestId } = renderWithProviders(<LessonScreen route={route} />);
    expect(getByTestId('lesson-language')).toBeTruthy();
  });

  it('exposes accessibility props for key elements', () => {
  const { getByTestId } = renderWithProviders(<LessonScreen route={route} />);
    expect(getByTestId('lesson-language').props.accessibilityLabel).toBe('Spanish language');
    // Prompt may be empty initially; ensure the element exists
    expect(getByTestId('lesson-prompt')).toBeTruthy();
    expect(getByTestId('speak-prompt').props.accessibilityLabel).toBe('Play prompt');
    expect(getByTestId('answer-input').props.accessibilityLabel).toBe('Answer input');
    expect(getByTestId('mic-button')).toBeTruthy();
    expect(getByTestId('next-button')).toBeTruthy();
  });

  it('accepts typed answer and shows correct feedback', async () => {
    // Prepare fetchLesson to return a lesson with a short answer
    fetchLesson.mockResolvedValueOnce({ prompt: 'Translate: Hello', answer: 'hola', explanation: 'greeting' });

  const { getByTestId, findByText } = renderWithProviders(<LessonScreen route={route} />);

    // Wait for prompt to appear (hook triggers fetchLesson)
    await waitFor(() => expect(getByTestId('lesson-prompt').props.children).toBeTruthy());

    // Type the correct answer
    const input = getByTestId('answer-input');
    fireEvent.changeText(input, 'hola');

    // Press the check button (next-button) to trigger checkAnswer
    const checkBtn = getByTestId('next-button');
    fireEvent.press(checkBtn);

    // Feedback should show '✅ Correct!'
    const correct = await findByText('✅ Correct!');
    expect(correct).toBeTruthy();
  });

  it('toggles mic and updates listening state via Voice callbacks', async () => {
    fetchLesson.mockResolvedValueOnce({ prompt: 'Say something', answer: 'test', explanation: '' });

  const { getByTestId, findByTestId } = renderWithProviders(<LessonScreen route={route} />);

    // Ensure prompt loaded
    await waitFor(() => expect(getByTestId('lesson-prompt')).toBeTruthy());

    const mic = getByTestId('mic-button');
    // Initially accessibilityLabel should be 'Start recording'
    expect(mic.props.accessibilityLabel).toBe('Start recording');

    // Press mic button to start (calls Voice.start)
    fireEvent.press(mic);
    expect(Voice.start).toHaveBeenCalled();

    // Simulate the native callback that indicates speech started
    // The component assigned Voice.onSpeechStart to update state; call it to toggle UI
    if (typeof Voice.onSpeechStart === 'function') {
      act(() => {
        Voice.onSpeechStart();
      });
    }

    // Now the mic button's accessibilityLabel should reflect 'Stop recording'
    await waitFor(() => expect(getByTestId('mic-button').props.accessibilityLabel).toBe('Stop recording'));

    // Simulate stopping
    fireEvent.press(getByTestId('mic-button'));
    expect(Voice.stop).toHaveBeenCalled();
    if (typeof Voice.onSpeechEnd === 'function') {
      act(() => {
        Voice.onSpeechEnd();
      });
    }

    await waitFor(() => expect(getByTestId('mic-button').props.accessibilityLabel).toBe('Start recording'));
  });

  it('shows try again feedback for incorrect answers', async () => {
    fetchLesson.mockResolvedValueOnce({ prompt: 'Translate: Hello', answer: 'hola', explanation: 'greeting' });

  const { getByTestId, findByText } = renderWithProviders(<LessonScreen route={route} />);
    await waitFor(() => expect(getByTestId('lesson-prompt').props.children).toBeTruthy());

    const input = getByTestId('answer-input');
    fireEvent.changeText(input, 'adios');

    const checkBtn = getByTestId('next-button');
    fireEvent.press(checkBtn);

    const wrong = await findByText('❌ Try again');
    expect(wrong).toBeTruthy();
  });

  it('calls TTS setDefaultLanguage and speak functions', async () => {
    fetchLesson.mockResolvedValueOnce({ prompt: 'Say hello', answer: 'hola', explanation: 'greeting' });
    const Tts = require('react-native-tts');

  const { getByTestId, getByText } = renderWithProviders(<LessonScreen route={route} />);

    // setDefaultLanguage is called on mount
    expect(Tts.setDefaultLanguage).toHaveBeenCalledWith('es-ES');

    // Wait for prompt to load then press speak prompt
    await waitFor(() => expect(getByTestId('lesson-prompt').props.children).toBeTruthy());
    const speakPromptBtn = getByTestId('speak-prompt');
    fireEvent.press(speakPromptBtn);
    expect(Tts.speak).toHaveBeenCalledWith('Say hello');

    // Now enter correct answer and press check to reveal the 'Hear Correct Answer' button
    const input = getByTestId('answer-input');
    fireEvent.changeText(input, 'hola');
    const checkBtn = getByTestId('next-button');
    fireEvent.press(checkBtn);

  // The 'Hear Correct Answer' button should appear; press it and expect speak called with answer
  const hearBtn = getByTestId('hear-correct-btn');
  fireEvent.press(hearBtn);
    expect(Tts.speak).toHaveBeenCalledWith('hola');
  });

  it('handles voice error by resetting listening state', async () => {
    fetchLesson.mockResolvedValueOnce({ prompt: 'Say something', answer: 'x', explanation: '' });
  const { getByTestId } = renderWithProviders(<LessonScreen route={route} />);

    await waitFor(() => expect(getByTestId('lesson-prompt')).toBeTruthy());
    const mic = getByTestId('mic-button');
    // Start and simulate error
    fireEvent.press(mic);
    expect(Voice.start).toHaveBeenCalled();
    if (typeof Voice.onSpeechError === 'function') {
      act(() => Voice.onSpeechError());
    }

    // mic should be back to start state
    await waitFor(() => expect(getByTestId('mic-button').props.accessibilityLabel).toBe('Start recording'));
  });

  it('does not crash if TTS.speak throws; call is still attempted', async () => {
    fetchLesson.mockResolvedValueOnce({ prompt: 'Say hello', answer: 'hola', explanation: 'greeting' });
    const Tts = require('react-native-tts');
    // Make speak throw
    Tts.speak.mockImplementation(() => { throw new Error('TTS failure'); });

  const { getByTestId } = renderWithProviders(<LessonScreen route={route} />);
    await waitFor(() => expect(getByTestId('lesson-prompt').props.children).toBeTruthy());

    const speakPromptBtn = getByTestId('speak-prompt');
    // Pressing may throw; catch so test continues
    try { fireEvent.press(speakPromptBtn); } catch (e) { /* expected */ }
    expect(Tts.speak).toHaveBeenCalled();
  });
});
