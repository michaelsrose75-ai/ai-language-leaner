const axios = require('axios');
jest.mock('axios');

const { fetchLesson } = require('../lib/openai');

describe('fetchLesson', () => {
  it('calls axios and parses the assistant content', async () => {
    const assistantContent = 'Prompt: Hola\nAnswer: hola\nExplanation: greeting';
    axios.post.mockResolvedValueOnce({ data: { choices: [{ message: { content: assistantContent } }] } });

    const result = await fetchLesson('Spanish');
    expect(result.raw).toContain('Prompt: Hola');
    expect(result.prompt).toBe('Hola');
    expect(result.answer).toBe('hola');
    expect(result.explanation).toBe('greeting');
    expect(axios.post).toHaveBeenCalled();
  });
});
