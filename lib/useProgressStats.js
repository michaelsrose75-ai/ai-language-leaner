const AsyncStorage = require('@react-native-async-storage/async-storage');

async function fetchStatsFromStorage() {
  const [
    lessonsStr,
    streakStr,
    levelStr,
    consecutiveStr,
    selectedLang
  ] = await Promise.all([
    AsyncStorage.getItem('lessons'),
    AsyncStorage.getItem('streak'),
    AsyncStorage.getItem('userLevel'),
    AsyncStorage.getItem('consecutiveCorrect'),
    AsyncStorage.getItem('selectedLang')
  ]);

  return {
    lessons: parseInt(lessonsStr || '0'),
    streak: parseInt(streakStr || '0'),
    level: parseInt(levelStr || '1'),
    consecutive: parseInt(consecutiveStr || '0'),
    languages: selectedLang ? [selectedLang] : []
  };
}

function useProgressStats(initial = null, options = {}) {
  const React = require('react');
  const { useState, useEffect } = React;
  const skipLoad = options.skipLoad === true;

  const [stats, setStats] = useState(initial || {
    lessons: 0,
    streak: 0,
    level: 1,
    consecutive: 0,
    languages: []
  });

  useEffect(() => {
    if (skipLoad) return undefined;
    let mounted = true;
    fetchStatsFromStorage().then(result => {
      if (mounted) setStats(result);
    }).catch(err => console.error('Failed to load stats:', err));
    return () => { mounted = false; };
  }, [skipLoad]);

  return [stats, setStats];
}

module.exports = { fetchStatsFromStorage, useProgressStats };
