const { Ollama } = require('ollama');

const ollama = new Ollama();

async function main() {
  console.log("Ollama se baat kar raha hoon...");

  const response = await ollama.chat({
    model: 'phi3:mini',
    messages: [
      {
        role: 'user',
        content: 'Hello! Tum kaun ho 2 lines mein batao'
      }
    ]
  });

  console.log("Jawab:");
  console.log(response.message.content);
}

main();