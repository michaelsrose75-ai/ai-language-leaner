const axios = require('axios');

const OPENAI_API_KEY = process.env.OPENAI_API_KEY || 'YOUR_OPENAI_API_KEY';

async function fetchLesson(languageName) {
  const prompt = `Generate a beginner ${languageName} language lesson. Format exactly:\nPrompt: [question]\nAnswer: [correct answer]\nExplanation: [teaching point]\nKeep simple, conversational.`;

  const response = await axios.post('https://api.openai.com/v1/chat/completions', {
    model: 'gpt-3.5-turbo',
    messages: [{ role: 'user', content: prompt }],
    max_tokens: 150,
  }, {
    headers: { Authorization: `Bearer ${OPENAI_API_KEY}` }
  });

  const content = response.data?.choices?.[0]?.message?.content || '';
  return parseLesson(content);
}

function parseLesson(content) {
  // Match labels at the start of a line, case-insensitive. Use m flag for multiline.
  const promptMatch = content.match(/^Prompt:\s*(.*)$/im);
  const answerMatch = content.match(/^Answer:\s*(.*)$/im);
  const explanationMatch = content.match(/^Explanation:\s*([\s\S]*)$/im);

  const prompt = promptMatch?.[1]?.trim();
  const answer = answerMatch?.[1]?.trim();
  const explanation = explanationMatch?.[1]?.trim();

  return {
    prompt: prompt || 'Translate: Hello, how are you?',
    answer: answer || 'Hola, ¿cómo estás?',
    explanation: explanation || 'Basic greeting.',
    raw: content,
  };
}

module.exports = { fetchLesson, parseLesson };
