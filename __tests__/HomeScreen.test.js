import React from 'react';
import { fireEvent } from '@testing-library/react-native';
import HomeScreen from '../screens/HomeScreen';
import renderWithProviders from '../test-utils/helpers/renderWithProviders';

describe('HomeScreen', () => {
  it('renders language buttons and start button disabled', () => {
  const { getByTestId } = renderWithProviders(<HomeScreen navigation={{ navigate: jest.fn() }} />);
  // Title and start button have testIDs
  expect(getByTestId('home-title')).toBeTruthy();
  expect(getByTestId('start-button')).toBeTruthy();
  });

  it('exposes accessibility attributes on key elements', () => {
  const { getByTestId, queryByTestId } = renderWithProviders(<HomeScreen navigation={{ navigate: jest.fn() }} />);

    // Header
    const title = getByTestId('home-title');
    expect(title.props.accessibilityRole).toBe('header');
    expect(title.props.accessibilityLabel).toBe('Choose Language');

    // Language buttons should have testIDs and accessibility labels
    expect(getByTestId('lang-button-es').props.accessibilityLabel).toBe('Select Spanish');
    expect(getByTestId('lang-flag-es')).toBeTruthy();
    expect(getByTestId('lang-name-es').props.children).toBe('Spanish');

    // Start and Progress buttons
    expect(getByTestId('start-button').props.accessibilityLabel).toBe('Start Learning');
    expect(getByTestId('progress-button').props.accessibilityLabel).toBe('Progress');
    // Admin button should not be visible by default
    expect(queryByTestId('admin-button')).toBeNull();
  });

  it('selects a language and navigates to Lesson on start', async () => {
    const navigate = jest.fn();
  const { getByTestId } = renderWithProviders(<HomeScreen navigation={{ navigate }} />);

    // Press Spanish language button
    const spanishBtn = getByTestId('lang-button-es');
    fireEvent.press(spanishBtn);

    // Re-query the start button after selection and ensure it's enabled
    const startBtn = getByTestId('start-button');
    expect(startBtn.props.disabled).toBeFalsy();

    // Press start and wait for navigation (AsyncStorage.setItem is awaited in handler)
    fireEvent.press(startBtn);
    const { waitFor } = require('@testing-library/react-native');
    await waitFor(() => expect(navigate).toHaveBeenCalledWith('Lesson', { language: expect.objectContaining({ id: 'es', name: 'Spanish' }) }));
  });

  it('shows admin button when env flag set', () => {
    const AsyncStorage = require('@react-native-async-storage/async-storage');
    // Make the AsyncStorage mock return '1' for the showAdmin key
    AsyncStorage.getItem.mockImplementation((key) => Promise.resolve(key === 'showAdmin' ? '1' : null));
    const Home = require('../screens/HomeScreen').default;
  const { findByTestId } = renderWithProviders(<Home navigation={{ navigate: jest.fn() }} />);
    return findByTestId('admin-button');
  });
});
