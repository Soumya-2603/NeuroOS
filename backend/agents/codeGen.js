const { Ollama } = require('ollama');
const fs = require('fs');
const path = require('path');

const ollama = new Ollama();

async function codeGenAgent(step, projectName, memory = '') {

  const response = await ollama.chat({
    model: 'qwen2.5-coder:7b',

    stream: true,

    messages: [
      {
        role: 'system',

        content: `
You are a senior full-stack developer.

Create COMPLETE working code.

Rules:
- Responsive UI
- Functional JavaScript
- Handle runtime errors
- Use try/catch
- Validate API responses
- Never access undefined properties directly
- No external libraries
- Inline CSS and JS
- Return ONLY ONE file
`
      },

      {
        role: 'user',

        content: `
Project Goal:
${projectName}

Existing Memory:
${memory}

Task:
${step}

Reply EXACTLY in this format:

FILENAME: app.html

\`\`\`html
<!DOCTYPE html>
<html>
...
</html>
\`\`\`
`
      }
    ]
  });

  let text = '';

  for await (const chunk of response) {
    process.stdout.write(chunk.message.content);

    text += chunk.message.content;
  }

  const filenameMatch =
    text.match(/FILENAME:\s*(.+)/);

  const rawName = filenameMatch
    ? filenameMatch[1].trim()
    : `app_${Date.now()}.html`;

  const cleaned = rawName
    .replace(/\*\*/g, '')
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/_{2,}/g, '_')
    .replace(/^_|_$/g, '');

  const filename = cleaned.includes('.')
    ? cleaned
    : cleaned + '.html';

  const codeMatch =
    text.match(/```[\w]*\n([\s\S]*?)```/);

  const code = codeMatch
    ? codeMatch[1].trim()
    : text;

  const outputDir =
    path.join(__dirname, '../generated');

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, {
      recursive: true
    });
  }

  const outputPath =
    path.join(outputDir, filename);

  fs.writeFileSync(outputPath, code);

  return {
    filename,
    code
  };
}

module.exports = { codeGenAgent };