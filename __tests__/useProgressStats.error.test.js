const { fetchStatsFromStorage } = require('../lib/useProgressStats');
const AsyncStorage = require('@react-native-async-storage/async-storage');

describe('fetchStatsFromStorage error handling', () => {
  beforeEach(() => jest.resetAllMocks());

  it('throws/rejects if AsyncStorage.getItem rejects', async () => {
    AsyncStorage.getItem = jest.fn(() => Promise.reject(new Error('DB error')));
    await expect(fetchStatsFromStorage()).rejects.toThrow('DB error');
  });
});
