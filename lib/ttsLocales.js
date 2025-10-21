// Load default mapping from config file, allow runtime override through
// process.env.TTS_LOCALES (JSON string) for CI or deployments.
let configMap = {};
try {
  // eslint-disable-next-line import/no-unresolved
  const cfg = require('../config/ttsLocales.json');
  configMap = cfg.localeMap || {};
} catch (e) {
  // fallback to built-in map if config load fails
  configMap = {
    es: 'es-ES',
    fr: 'fr-FR',
    de: 'de-DE',
    it: 'it-IT',
    pt: 'pt-BR',
    ru: 'ru-RU',
    ja: 'ja-JP',
  };
}

// Allow environment override with JSON string
if (process.env.TTS_LOCALES) {
  try {
    const override = JSON.parse(process.env.TTS_LOCALES);
    if (override && typeof override === 'object' && override.localeMap) {
      configMap = { ...configMap, ...override.localeMap };
    }
  } catch (e) {
    // ignore parse errors; keep existing configMap
  }
}

const AsyncStorageKey = 'ttsLocaleOverrides';

// Mutable map exported for convenience. Callers should use getTtsLocale/getVoiceLocale.
export const localeMap = { ...configMap };

export function getTtsLocale(languageId) {
  return localeMap[languageId] || 'en-US';
}

export function getVoiceLocale(languageId) {
  return localeMap[languageId] || 'en-US';
}

// Load overrides from AsyncStorage and merge into localeMap
export async function loadOverrides(AsyncStorage) {
  try {
    // allow injecting AsyncStorage (helps with tests); default to require
    const storage = AsyncStorage || require('@react-native-async-storage/async-storage');
    const raw = await storage.getItem(AsyncStorageKey);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        Object.assign(localeMap, parsed);
        return parsed;
      }
    }
  } catch (e) {
    // ignore and return null
  }
  return null;
}

// Save overrides (object) to AsyncStorage and merge into localeMap
export async function saveOverrides(overrides, AsyncStorage) {
  const storage = AsyncStorage || require('@react-native-async-storage/async-storage');
  const onlyOverrides = {};
  Object.keys(overrides || {}).forEach((k) => {
    if (overrides[k] && overrides[k] !== configMap[k]) onlyOverrides[k] = overrides[k];
  });
  await storage.setItem(AsyncStorageKey, JSON.stringify(onlyOverrides));
  Object.assign(localeMap, onlyOverrides);
  return onlyOverrides;
}

export default { localeMap, getTtsLocale, getVoiceLocale, loadOverrides, saveOverrides };
