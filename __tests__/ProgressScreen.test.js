import React from 'react';
import { render, act } from '@testing-library/react-native';
import ProgressScreen from '../screens/ProgressScreen';

describe('ProgressScreen', () => {
  it('renders stats', () => {
  const { getByTestId } = render(<ProgressScreen skipLoad={true} />);
  expect(getByTestId('progress-title')).toBeTruthy();
  });

  it('displays provided initialStats correctly', () => {
    const initialStats = {
      lessons: 12,
      streak: 5,
      level: 3,
      consecutive: 2,
      languages: ['es']
    };

  const { getByTestId } = render(<ProgressScreen initialStats={initialStats} skipLoad={true} />);

  // Check numeric displays via testIDs
  expect(getByTestId('lessons-number').props.children).toBe(initialStats.lessons);
  expect(getByTestId('streak-number').props.children).toBe(initialStats.streak);
  // React Native may render mixed children (['Level ', 3]) — normalize to string
  const levelChildren = getByTestId('level-number').props.children;
  const levelText = Array.isArray(levelChildren) ? levelChildren.join('') : String(levelChildren);
  expect(levelText).toBe(`Level ${initialStats.level}`);
  expect(getByTestId('consecutive-number').props.children).toBe(initialStats.consecutive);

  // Check language chip
  expect(getByTestId('lang-es').props.children).toBe('es');
  });

  it('has accessibility labels and roles', () => {
    const initialStats = {
      lessons: 7,
      streak: 2,
      level: 4,
      consecutive: 1,
      languages: ['fr']
    };

    const { getByA11yLabel, getByTestId } = render(<ProgressScreen initialStats={initialStats} skipLoad={true} />);

    // Title should have header role and accessible label
    expect(getByTestId('progress-title').props.accessibilityRole).toBe('header');
    // Title accessible props
    expect(getByTestId('progress-title').props.accessibilityLabel).toBe('Your Progress');

    // Stats should have accessibility labels describing values
    expect(getByTestId('lessons-number').props.accessibilityLabel).toBe(`Lessons completed ${initialStats.lessons}`);
    expect(getByTestId('streak-number').props.accessibilityLabel).toBe(`Current streak ${initialStats.streak}`);
    expect(getByTestId('level-number').props.accessibilityLabel).toBe(`Level ${initialStats.level}`);
    expect(getByTestId('consecutive-number').props.accessibilityLabel).toBe(`Consecutive correct ${initialStats.consecutive}`);

    // Language chip
    expect(getByTestId('lang-fr').props.accessibilityLabel).toBe('Language fr');
  });
});
