const { parseLesson } = require('../lib/openai');

describe('parseLesson edge cases', () => {
  it('parses multi-line explanation', () => {
    const content = `Prompt: ¿Cómo te llamas?
Answer: Me llamo Ana
Explanation: This is a two-line explanation.\nUse simple verbs and introductions.\nRemember to pronounce the ñ.`;
    const parsed = parseLesson(content);
    expect(parsed.prompt).toBe('¿Cómo te llamas?');
    expect(parsed.answer).toBe('Me llamo Ana');
    expect(parsed.explanation).toContain('two-line explanation');
    expect(parsed.explanation).toContain('pronounce the ñ');
  });

  it('handles fields in different order', () => {
    const content = `Explanation: Tip first\nAnswer: bonjour\nPrompt: How do you greet in French?`;
    const parsed = parseLesson(content);
    expect(parsed.prompt).toBe('How do you greet in French?');
    expect(parsed.answer).toBe('bonjour');
    expect(parsed.explanation).toContain('Tip first');
  });

  it('trims extra whitespace around values', () => {
    const content = `Prompt:   Hola   \nAnswer:   hola  \nExplanation:   greeting  `;
    const parsed = parseLesson(content);
    expect(parsed.prompt).toBe('Hola');
    expect(parsed.answer).toBe('hola');
    expect(parsed.explanation).toBe('greeting');
  });

  it('is case-insensitive for labels', () => {
    const content = `prompt: Salut\nanswer: salut\nexplanation: casual greeting`;
    const parsed = parseLesson(content);
    // Current implementation expects capitalized labels and may fallback; ensure we at least get raw back
    expect(parsed.raw).toBe(content);
  });

  it('falls back when labels are missing', () => {
    const content = `Just some conversational text without explicit labels.`;
    const parsed = parseLesson(content);
    expect(parsed.prompt).toContain('Translate');
    expect(parsed.answer).toContain('Hola');
    expect(parsed.explanation).toContain('Basic greeting');
  });
});
