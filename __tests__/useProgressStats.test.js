const { fetchStatsFromStorage } = require('../lib/useProgressStats');
const AsyncStorage = require('@react-native-async-storage/async-storage');

const React = require('react');
const { render, waitFor } = require('@testing-library/react-native');
const { useProgressStats } = require('../lib/useProgressStats');

function HookTestComponent({ initial, skipLoad }) {
  const [stats] = useProgressStats(initial, { skipLoad });
  return React.createElement('Text', { testID: 'lessons' }, String(stats.lessons));
}

describe('fetchStatsFromStorage', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('parses numeric values and selectedLang', async () => {
    AsyncStorage.getItem = jest.fn((key) => {
      switch (key) {
        case 'lessons': return Promise.resolve('5');
        case 'streak': return Promise.resolve('3');
        case 'userLevel': return Promise.resolve('2');
        case 'consecutiveCorrect': return Promise.resolve('4');
        case 'selectedLang': return Promise.resolve('es');
        default: return Promise.resolve(null);
      }
    });

    const stats = await fetchStatsFromStorage();
    expect(stats.lessons).toBe(5);
    expect(stats.streak).toBe(3);
    expect(stats.level).toBe(2);
    expect(stats.consecutive).toBe(4);
    expect(stats.languages).toEqual(['es']);
  });

  it('falls back to defaults when storage returns null', async () => {
    AsyncStorage.getItem = jest.fn(() => Promise.resolve(null));
    const stats = await fetchStatsFromStorage();
    expect(stats.lessons).toBe(0);
    expect(stats.streak).toBe(0);
    expect(stats.level).toBe(1);
    expect(stats.consecutive).toBe(0);
    expect(stats.languages).toEqual([]);
  });

  it('hook returns initial stats when skipLoad is true', () => {
    const initial = { lessons: 11, streak: 2, level: 3, consecutive: 1, languages: ['fr'] };
    const { getByTestId } = render(React.createElement(HookTestComponent, { initial, skipLoad: true }));
    expect(getByTestId('lessons').props.children).toBe(String(initial.lessons));
  });

  it('hook updates after loading from storage when not skipped', async () => {
    AsyncStorage.getItem = jest.fn((key) => {
      switch (key) {
        case 'lessons': return Promise.resolve('9');
        case 'streak': return Promise.resolve('1');
        case 'userLevel': return Promise.resolve('2');
        case 'consecutiveCorrect': return Promise.resolve('0');
        case 'selectedLang': return Promise.resolve(null);
        default: return Promise.resolve(null);
      }
    });

    const { getByTestId } = render(React.createElement(HookTestComponent, { initial: null, skipLoad: false }));
    await waitFor(() => {
      const node = getByTestId('lessons');
      expect(node.props.children).toBe('9');
    });
  });
});
