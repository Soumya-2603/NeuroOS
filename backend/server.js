'use strict';

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const { plannerAgent } = require('./agents/planner');
const { codeGenAgent } = require('./agents/codeGen');

const app = express();

app.use(cors());
app.use(express.json());

const icons = {
  info: '▸',
  plan: '🧠',
  success: '✅',
  error: '❌',
  step: '📌',
  code: '💻',
  done: '🎉'
};

app.post('/generate', async function (req, res) {

  const goal = req.body.goal;

  res.setHeader('Content-Type', 'text/event-stream');

  res.setHeader('Cache-Control', 'no-cache');

  res.setHeader('Connection', 'keep-alive');

  res.flushHeaders();

  function send(type, message) {

    if (type !== 'done') {
      console.log((icons[type] || '▸') + ' ' + message);
    }

    res.write(
      'data: ' +
      JSON.stringify({
        type: type,
        message: message
      }) +
      '\n\n'
    );

    if (res.flush) {
      res.flush();
    }
  }

  try {

    send('info', '🚀 NeuroOS Started');

    send('info', 'Goal: ' + goal);

    send('plan', 'Planning your project...');

    // STEP 1 — PLAN

    const steps = await plannerAgent(goal);

    if (!steps || steps.length === 0) {

      send('error', 'Planning failed!');

      res.end();

      return;
    }

    send(
      'success',
      'Plan ready — ' + steps.length + ' steps found'
    );

    steps.forEach(function(step, i) {

      send(
        'step',
        (i + 1) + '. ' + step
      );
    });

    // STEP 2 — CODE GENERATION

    send(
      'code',
      'Starting parallel code generation...'
    );

    let projectMemory = '';

    const files = await Promise.all(

      steps.map(async function(step, i) {

        send(
          'code',
          'Generating file ' +
          (i + 1) +
          ' of ' +
          steps.length +
          '...'
        );

        send(
          'info',
          'Task: ' + step
        );

        const result = await codeGenAgent(
          step,
          goal,
          projectMemory
        );

        // MEMORY

        projectMemory += `

FILE: ${result.filename}

${result.code}

`;

        send(
          'success',
          'Saved: ' + result.filename
        );

        return result;
      })
    );

    // STEP 3 — COMPLETE

    send(
      'success',
      'NeuroOS Complete! All files generated.'
    );

    send(
      'done',
      JSON.stringify({
        steps: steps,
        files: files
      })
    );

  } catch (error) {

    console.error(error);

    send(
      'error',
      'Error: ' + error.message
    );
  }

  res.end();
});

// PREVIEW ROUTE

app.get('/preview/:filename', function(req, res) {

  const generatedDir =
    path.join(__dirname, 'generated');

  const filename =
    req.params.filename;

  const filePath =
    path.join(generatedDir, filename);

  console.log(
    'Preview request for: ' + filePath
  );

  if (fs.existsSync(filePath)) {

    res.sendFile(
      filename,
      {
        root: generatedDir
      }
    );

  } else {

    res.send(`
      <h2 style="
        font-family:sans-serif;
        padding:20px;
        color:red;
      ">
        File not found: ${filename}
      </h2>
    `);
  }
});

// FILE LIST

app.get('/preview-list', function(req, res) {

  const generatedPath =
    path.join(__dirname, 'generated');

  if (!fs.existsSync(generatedPath)) {

    return res.json([]);
  }

  const files =
    fs.readdirSync(generatedPath);

  res.json(files);
});

// START SERVER

app.listen(5000, function () {

  console.log(
    '🚀 NeuroOS Server running on http://localhost:5000'
  );
});