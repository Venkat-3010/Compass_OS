import sequelize from '../src/config/database';
import { setupAssociations, User, Thought, Decision } from '../src/models';

async function runStressTest() {
  console.log('--- STARTING DB CONSTRAINT STRESS TEST ---');
  
  // Set up associations
  setupAssociations();
  
  // Force sync the database to have a clean slate
  await sequelize.sync({ force: true });
  
  let foreignKeyViolated = false;
  try {
    // 1. Inserting data that violates foreign keys must throw constraint error
    // Thought requires a valid userId. Let's try inserting with non-existent UUID
    await Thought.create({
      userId: '00000000-0000-0000-0000-000000000000', // non-existent user
      title: 'Invalid User Thought',
      description: 'This should fail due to foreign key constraint',
      category: 'Test',
      status: 'Idea',
    });
  } catch (error: any) {
    console.log('Caught expected error for foreign key violation:', error.name, error.message);
    if (error.name === 'SequelizeForeignKeyConstraintError' || error.message.includes('FOREIGN KEY constraint failed')) {
      foreignKeyViolated = true;
    }
  }

  // 2. Deleting a User must successfully cascade delete their thoughts and decisions
  // Create a valid user
  const user = await User.create({
    email: 'stress-test@example.com',
    passwordHash: 'hashedpassword',
    firstName: 'Stress',
    lastName: 'Tester',
  });

  // Create a thought for this user
  const thought = await Thought.create({
    userId: user.id,
    title: 'Cascade Thought',
    description: 'This thought should be cascade deleted',
    category: 'Test',
    status: 'Idea',
  });

  // Create a decision for this user and thought
  const decision = await Decision.create({
    userId: user.id,
    thoughtId: thought.id,
    title: 'Cascade Decision',
    context: 'Test cascade deleting',
    alternativesJson: '[]',
    chosenOption: 'Option 1',
    reason: 'Cascade test',
    confidenceScore: 90,
    reviewDate: '2026-06-30',
  });

  // Verify they exist
  const thoughtBefore = await Thought.findByPk(thought.id);
  const decisionBefore = await Decision.findByPk(decision.id);
  if (!thoughtBefore || !decisionBefore) {
    throw new Error('Pre-conditions failed: thought or decision not created.');
  }
  console.log('Created user, thought, and decision successfully.');

  // Delete the user
  await user.destroy();
  console.log('Deleted user.');

  // Verify cascade delete
  const thoughtAfter = await Thought.findByPk(thought.id);
  const decisionAfter = await Decision.findByPk(decision.id);
  const cascadeSuccess = !thoughtAfter && !decisionAfter;
  console.log(`Cascade Delete Result: ${cascadeSuccess ? 'SUCCESS' : 'FAILED'}`);

  // 3. Deleting a Thought must successfully set ThoughtId to null in Decisions
  // Create user
  const user2 = await User.create({
    email: 'stress-test-2@example.com',
    passwordHash: 'hashedpassword',
    firstName: 'Stress2',
    lastName: 'Tester2',
  });

  // Create a thought for user2
  const thought2 = await Thought.create({
    userId: user2.id,
    title: 'Set Null Thought',
    description: 'This thought will be deleted to set null in decision',
    category: 'Test',
    status: 'Idea',
  });

  // Create a decision for user2 and thought2
  const decision2 = await Decision.create({
    userId: user2.id,
    thoughtId: thought2.id,
    title: 'Set Null Decision',
    context: 'Test set null',
    alternativesJson: '[]',
    chosenOption: 'Option 1',
    reason: 'Set null test',
    confidenceScore: 90,
    reviewDate: '2026-06-30',
  });

  // Verify they exist
  const decision2Before = await Decision.findByPk(decision2.id);
  if (!decision2Before || decision2Before.thoughtId !== thought2.id) {
    throw new Error('Pre-conditions failed: decision2 thoughtId mismatch.');
  }

  // Delete thought2
  await thought2.destroy();
  console.log('Deleted thought.');

  // Verify set null
  const decision2After = await Decision.findByPk(decision2.id);
  const setNullSuccess = decision2After && decision2After.thoughtId === null;
  console.log(`Set Null Result: ${setNullSuccess ? 'SUCCESS' : 'FAILED'}`);

  const overallSuccess = foreignKeyViolated && cascadeSuccess && setNullSuccess;
  console.log(`--- DB CONSTRAINT STRESS TEST RESULT: ${overallSuccess ? 'PASS' : 'FAIL'} ---`);
  
  if (!overallSuccess) {
    console.error('Stress test checks failed details:', {
      foreignKeyViolated,
      cascadeSuccess,
      setNullSuccess
    });
    process.exit(1);
  }
  process.exit(0);
}

runStressTest().catch(err => {
  console.error('Error during stress test:', err);
  process.exit(1);
});
