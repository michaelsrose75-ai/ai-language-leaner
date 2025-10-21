const AsyncStorageMock = {
  storage: {},
  getItem: jest.fn(function (key) { return Promise.resolve(this.storage[key] || null); }),
  setItem: jest.fn(function (key, val) { this.storage[key] = val; return Promise.resolve(); }),
};

describe('TTS locale overrides', () => {
  beforeEach(() => {
    AsyncStorageMock.storage = {};
    jest.resetModules();
  });

  it('loads overrides and merges into localeMap', async () => {
    const { loadOverrides, localeMap } = require('../lib/ttsLocales');
    // seed storage
    AsyncStorageMock.storage.ttsLocaleOverrides = JSON.stringify({ xx: 'xx-XX' });
    const res = await loadOverrides(AsyncStorageMock);
    expect(res).toEqual({ xx: 'xx-XX' });
    expect(localeMap.xx).toBe('xx-XX');
  });

  it('saves overrides and persists only diffs', async () => {
    const { saveOverrides, localeMap } = require('../lib/ttsLocales');
    const overrides = { es: 'es-MX', newl: 'nl-NL' };
    const res = await saveOverrides(overrides, AsyncStorageMock);
    // should persist only keys that differ from config (es changed, newl is new)
    expect(AsyncStorageMock.setItem).toHaveBeenCalled();
    expect(Object.keys(JSON.parse(AsyncStorageMock.storage.ttsLocaleOverrides))).toEqual(expect.arrayContaining(['es','newl']));
    expect(localeMap.es).toBe('es-MX');
    expect(localeMap.newl).toBe('nl-NL');
    expect(res).toHaveProperty('es');
  });
});

describe('TTS_LOCALES env override', () => {
  beforeEach(() => {
    jest.resetModules();
  });

  it('loads overrides from env JSON', () => {
    process.env.TTS_LOCALES = JSON.stringify({ localeMap: { xx: 'xx-XX' } });
    const { getTtsLocale } = require('../lib/ttsLocales');
    expect(getTtsLocale('xx')).toBe('xx-XX');
    delete process.env.TTS_LOCALES;
  });
});
