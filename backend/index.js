const { plannerAgent } = require('./agents/planner');

const { codeGenAgent } =
require('./agents/codeGen');

async function neuroOS(userGoal) {

  console.log('\n==============================');

  console.log(
    '🚀 NeuroOS - AI Software Engineer'
  );

  console.log('==============================\n');

  console.log('📝 Goal:', userGoal);

  console.log('------------------------------\n');

  // STEP 1

  console.log('🧠 Planning...\n');

  const steps =
    await plannerAgent(userGoal);

  if (!steps || steps.length === 0) {

    console.log('❌ Planning failed!');

    return;
  }

  console.log(
    `✅ ${steps.length} steps generated\n`
  );

  steps.forEach((step, i) => {
    console.log(`📌 ${i + 1}. ${step}`);
  });

  // STEP 2

  console.log('\n💻 Generating Code...\n');

  let projectMemory = '';

  const allFiles = await Promise.all(

    steps.map(async (step, index) => {

      console.log(
        `⚡ Generating ${index + 1}/${steps.length}`
      );

      const result =
        await codeGenAgent(
          step,
          userGoal,
          projectMemory
        );

      projectMemory += `

FILE: ${result.filename}

${result.code}

`;

      return result;
    })
  );

  // STEP 3

  console.log('\n==============================');

  console.log('✅ NeuroOS Complete!');

  console.log('==============================');

  console.log(
    `\n📁 ${allFiles.length} files generated:`
  );

  allFiles.forEach(file => {

    console.log(`   - ${file.filename}`);
  });

  console.log(
    '\n🎉 Check backend/generated folder!'
  );
}

// RUN

neuroOS(
  'Build a modern weather app'
);