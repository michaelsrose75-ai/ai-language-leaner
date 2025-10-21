import { getTtsLocale, getVoiceLocale, localeMap } from '../lib/ttsLocales';

describe('TTS locale mapping', () => {
  it('maps es to es-ES', () => {
    expect(getTtsLocale('es')).toBe('es-ES');
    expect(getVoiceLocale('es')).toBe('es-ES');
  });

  it('maps fr to fr-FR', () => {
    expect(getTtsLocale('fr')).toBe('fr-FR');
    expect(getVoiceLocale('fr')).toBe('fr-FR');
  });

  it('maps de to de-DE and it to it-IT', () => {
    expect(getTtsLocale('de')).toBe('de-DE');
    expect(getVoiceLocale('de')).toBe('de-DE');
    expect(getTtsLocale('it')).toBe('it-IT');
    expect(getVoiceLocale('it')).toBe('it-IT');
  });

  it('maps pt to pt-BR, ru to ru-RU and ja to ja-JP', () => {
    expect(getTtsLocale('pt')).toBe('pt-BR');
    expect(getVoiceLocale('pt')).toBe('pt-BR');
    expect(getTtsLocale('ru')).toBe('ru-RU');
    expect(getVoiceLocale('ru')).toBe('ru-RU');
    expect(getTtsLocale('ja')).toBe('ja-JP');
    expect(getVoiceLocale('ja')).toBe('ja-JP');
  });

  it('falls back to en-US for unknown ids', () => {
    expect(getTtsLocale('xx')).toBe('en-US');
    expect(getVoiceLocale(undefined)).toBe('en-US');
  });

  it('exports localeMap with expected keys', () => {
    expect(localeMap).toHaveProperty('es');
    expect(localeMap).toHaveProperty('fr');
    expect(localeMap).toHaveProperty('de');
    expect(localeMap).toHaveProperty('it');
  });

  it('includes additional locales from config', () => {
    // These keys come from config/ttsLocales.json
    expect(localeMap).toHaveProperty('zh');
    expect(localeMap).toHaveProperty('ko');
    expect(localeMap).toHaveProperty('ar');
    expect(localeMap).toHaveProperty('nl');
    expect(localeMap).toHaveProperty('sv');
  });
});
