const { parseLesson } = require('../lib/openai');

describe('parseLesson', () => {
  it('parses prompt, answer, and explanation correctly', () => {
    const content = `Prompt: How do you say 'Good morning' in Spanish?\nAnswer: Buenos días\nExplanation: Common morning greeting.`;
    const parsed = parseLesson(content);
    expect(parsed.prompt).toBe("How do you say 'Good morning' in Spanish?");
    expect(parsed.answer).toBe('Buenos días');
    expect(parsed.explanation).toBe('Common morning greeting.');
  });

  it('falls back when sections missing', () => {
    const content = `This is malformed output with no proper sections.`;
    const parsed = parseLesson(content);
    expect(parsed.prompt).toBe('Translate: Hello, how are you?');
    expect(parsed.answer).toBe('Hola, ¿cómo estás?');
    expect(parsed.explanation).toBe('Basic greeting.');
  });
});
