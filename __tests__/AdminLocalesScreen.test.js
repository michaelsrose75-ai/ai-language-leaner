import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';

// Use the mocked AsyncStorage from __mocks__
const AsyncStorage = require('@react-native-async-storage/async-storage');

beforeEach(() => {
  AsyncStorage.getItem.mockClear();
  AsyncStorage.setItem.mockClear();
});

describe('AdminLocalesScreen', () => {
  it('renders locale inputs and saves overrides', async () => {
    // No stored overrides initially
    AsyncStorage.getItem.mockImplementation((key) => Promise.resolve(null));

    const Admin = require('../screens/AdminLocalesScreen').default;
  const { getByTestId, getByText } = render(<Admin />);

  // Wait for the inputs to render (FlatList)
  const esInput = await waitFor(() => getByTestId('locale-es'));
    expect(esInput).toBeTruthy();

    // Change the Spanish locale to a different value
    fireEvent.changeText(esInput, 'es-MX');

  // Press Save Overrides using stable testID
  const saveBtn = getByTestId('save-overrides-btn');
  fireEvent.press(saveBtn);

    // Expect AsyncStorage.setItem called with STORAGE_KEY and the overrides JSON
    await waitFor(() => {
      expect(AsyncStorage.setItem).toHaveBeenCalled();
      const [key, val] = AsyncStorage.setItem.mock.calls[0];
      expect(key).toBe('ttsLocaleOverrides');
      const parsed = JSON.parse(val);
      expect(parsed).toHaveProperty('es', 'es-MX');
    });
  });

  it('toggles showAdmin and persists flag', async () => {
    // Return defaults and no showAdmin
    AsyncStorage.getItem.mockImplementation((key) => Promise.resolve(null));

    const Admin = require('../screens/AdminLocalesScreen').default;
  const { getByTestId } = render(<Admin />);

  const toggle = await waitFor(() => getByTestId('toggle-show-admin'));
    expect(toggle).toBeTruthy();

    // Toggle on
    fireEvent(toggle, 'valueChange', true);
    await waitFor(() => expect(AsyncStorage.setItem).toHaveBeenCalledWith('showAdmin', '1'));

    // Toggle off
    fireEvent(toggle, 'valueChange', false);
    await waitFor(() => expect(AsyncStorage.setItem).toHaveBeenCalledWith('showAdmin', '0'));
  });
});
