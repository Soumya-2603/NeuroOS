const { Ollama } = require('ollama');

const ollama = new Ollama();

async function plannerAgent(userGoal) {
  const response = await ollama.chat({
    model: 'qwen2.5-coder:7b',

    messages: [
      {
        role: 'system',

        content: `
You are a senior software architect.

Break the user goal into exactly 3 small coding tasks.

Rules:
- Output ONLY steps
- No explanation

Format:
STEP 1: something
STEP 2: something
STEP 3: something
`
      },

      {
        role: 'user',
        content: userGoal
      }
    ]
  });

  const planText = response.message.content;

  const steps = planText
    .split('\n')
    .filter(line => line.trim().match(/^STEP \d+:/))
    .map(line =>
      line.replace(/STEP \d+:\s*/, '').trim()
    );

  return steps;
}

module.exports = { plannerAgent };