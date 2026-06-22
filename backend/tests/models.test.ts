import { User, Thought, Decision, Experiment, Lesson, Review, Tag, ThoughtTag } from '../src/models';

describe('Sequelize Model Implementations & Cascades', () => {
  it('should verify all model attributes are accessible and not shadowed/undefined', async () => {
    // 1. User
    const user = await User.create({
      email: 'model-test@example.com',
      passwordHash: 'pass',
      firstName: 'Model',
      lastName: 'Test',
    });
    expect(user.id).toBeDefined();
    expect(user.email).toBe('model-test@example.com');
    expect(user.passwordHash).toBe('pass');
    expect(user.firstName).toBe('Model');
    expect(user.lastName).toBe('Test');
    expect(user.createdAt).toBeInstanceOf(Date);
    expect(user.updatedAt).toBeInstanceOf(Date);

    // 2. Thought
    const thought = await Thought.create({
      userId: user.id,
      title: 'Test Thought',
      description: 'Test Description',
      category: 'Test Category',
      status: 'Test Status',
    });
    expect(thought.id).toBeDefined();
    expect(thought.userId).toBe(user.id);
    expect(thought.title).toBe('Test Thought');
    expect(thought.description).toBe('Test Description');
    expect(thought.category).toBe('Test Category');
    expect(thought.status).toBe('Test Status');

    // 3. Decision
    const decision = await Decision.create({
      userId: user.id,
      thoughtId: thought.id,
      title: 'Test Decision',
      context: 'Test Context',
      alternativesJson: '[]',
      chosenOption: 'Option A',
      reason: 'Because',
      confidenceScore: 85,
      reviewDate: '2026-06-30',
      outcome: 'Success',
    });
    expect(decision.id).toBeDefined();
    expect(decision.userId).toBe(user.id);
    expect(decision.thoughtId).toBe(thought.id);
    expect(decision.title).toBe('Test Decision');
    expect(decision.context).toBe('Test Context');
    expect(decision.alternativesJson).toBe('[]');
    expect(decision.chosenOption).toBe('Option A');
    expect(decision.reason).toBe('Because');
    expect(decision.confidenceScore).toBe(85);
    expect(decision.reviewDate).toBe('2026-06-30');
    expect(decision.outcome).toBe('Success');

    // 4. Experiment
    const experiment = await Experiment.create({
      userId: user.id,
      decisionId: decision.id,
      title: 'Test Experiment',
      hypothesis: 'Test Hypothesis',
      metricName: 'Clicks',
      targetValue: 100.0,
      currentValue: 10.0,
      status: 'Active',
      startDate: '2026-06-21',
      endDate: '2026-06-28',
      result: 'Pending',
    });
    expect(experiment.id).toBeDefined();
    expect(experiment.userId).toBe(user.id);
    expect(experiment.decisionId).toBe(decision.id);
    expect(experiment.title).toBe('Test Experiment');
    expect(experiment.hypothesis).toBe('Test Hypothesis');
    expect(experiment.metricName).toBe('Clicks');
    expect(experiment.targetValue).toBe(100.0);
    expect(experiment.currentValue).toBe(10.0);
    expect(experiment.status).toBe('Active');
    expect(experiment.startDate).toBe('2026-06-21');
    expect(experiment.endDate).toBe('2026-06-28');
    expect(experiment.result).toBe('Pending');

    // 5. Lesson
    const lesson = await Lesson.create({
      userId: user.id,
      experimentId: experiment.id,
      title: 'Test Lesson',
      lesson: 'Test Lesson Content',
      category: 'Lessons Category',
    });
    expect(lesson.id).toBeDefined();
    expect(lesson.userId).toBe(user.id);
    expect(lesson.experimentId).toBe(experiment.id);
    expect(lesson.title).toBe('Test Lesson');
    expect(lesson.lesson).toBe('Test Lesson Content');
    expect(lesson.category).toBe('Lessons Category');

    // 6. Review
    const review = await Review.create({
      userId: user.id,
      reviewDate: '2026-06-21',
      wins: 'Wins Content',
      failures: 'Failures Content',
      lessonsLearned: 'Lessons Content',
      nextFocus: 'Focus Content',
    });
    expect(review.id).toBeDefined();
    expect(review.userId).toBe(user.id);
    expect(review.reviewDate).toBe('2026-06-21');
    expect(review.wins).toBe('Wins Content');
    expect(review.failures).toBe('Failures Content');
    expect(review.lessonsLearned).toBe('Lessons Content');
    expect(review.nextFocus).toBe('Focus Content');

    // 7. Tag
    const tag = await Tag.create({
      userId: user.id,
      name: 'TestTag',
    });
    expect(tag.id).toBeDefined();
    expect(tag.userId).toBe(user.id);
    expect(tag.name).toBe('TestTag');

    // 8. ThoughtTag
    const thoughtTag = await ThoughtTag.create({
      thoughtId: thought.id,
      tagId: tag.id,
    });
    expect(thoughtTag.thoughtId).toBe(thought.id);
    expect(thoughtTag.tagId).toBe(tag.id);
  });

  it('should CASCADE delete all owned entities when a User is deleted', async () => {
    const user = await User.create({
      email: 'cascade-test@example.com',
      passwordHash: 'pass',
      firstName: 'Cascade',
      lastName: 'Test',
    });

    const thought = await Thought.create({
      userId: user.id,
      title: 'Test Thought',
      description: 'Test Description',
      category: 'Test Category',
      status: 'Test Status',
    });

    const decision = await Decision.create({
      userId: user.id,
      thoughtId: thought.id,
      title: 'Test Decision',
      context: 'Test Context',
      alternativesJson: '[]',
      chosenOption: 'Option A',
      reason: 'Because',
      confidenceScore: 85,
      reviewDate: '2026-06-30',
      outcome: 'Success',
    });

    const experiment = await Experiment.create({
      userId: user.id,
      decisionId: decision.id,
      title: 'Test Experiment',
      hypothesis: 'Test Hypothesis',
      metricName: 'Clicks',
      targetValue: 100.0,
      currentValue: 10.0,
      status: 'Active',
      startDate: '2026-06-21',
      endDate: '2026-06-28',
      result: 'Pending',
    });

    const lesson = await Lesson.create({
      userId: user.id,
      experimentId: experiment.id,
      title: 'Test Lesson',
      lesson: 'Test Lesson Content',
      category: 'Lessons Category',
    });

    const review = await Review.create({
      userId: user.id,
      reviewDate: '2026-06-21',
      wins: 'Wins Content',
      failures: 'Failures Content',
      lessonsLearned: 'Lessons Content',
      nextFocus: 'Focus Content',
    });

    const tag = await Tag.create({
      userId: user.id,
      name: 'CascadeTag',
    });

    // Verify all exist
    expect(await User.count({ where: { id: user.id } })).toBe(1);
    expect(await Thought.count({ where: { id: thought.id } })).toBe(1);
    expect(await Decision.count({ where: { id: decision.id } })).toBe(1);
    expect(await Experiment.count({ where: { id: experiment.id } })).toBe(1);
    expect(await Lesson.count({ where: { id: lesson.id } })).toBe(1);
    expect(await Review.count({ where: { id: review.id } })).toBe(1);
    expect(await Tag.count({ where: { id: tag.id } })).toBe(1);

    // Delete the user
    await user.destroy();

    // Verify they are all deleted
    expect(await User.count({ where: { id: user.id } })).toBe(0);
    expect(await Thought.count({ where: { id: thought.id } })).toBe(0);
    expect(await Decision.count({ where: { id: decision.id } })).toBe(0);
    expect(await Experiment.count({ where: { id: experiment.id } })).toBe(0);
    expect(await Lesson.count({ where: { id: lesson.id } })).toBe(0);
    expect(await Review.count({ where: { id: review.id } })).toBe(0);
    expect(await Tag.count({ where: { id: tag.id } })).toBe(0);
  });

  it('should SET NULL on related entities when referenced entity is deleted', async () => {
    const user = await User.create({
      email: 'setnull-test@example.com',
      passwordHash: 'pass',
      firstName: 'SetNull',
      lastName: 'Test',
    });

    const thought = await Thought.create({
      userId: user.id,
      title: 'Test Thought',
      description: 'Test Description',
      category: 'Test Category',
      status: 'Test Status',
    });

    const decision = await Decision.create({
      userId: user.id,
      thoughtId: thought.id,
      title: 'Test Decision',
      context: 'Test Context',
      alternativesJson: '[]',
      chosenOption: 'Option A',
      reason: 'Because',
      confidenceScore: 85,
      reviewDate: '2026-06-30',
      outcome: 'Success',
    });

    const experiment = await Experiment.create({
      userId: user.id,
      decisionId: decision.id,
      title: 'Test Experiment',
      hypothesis: 'Test Hypothesis',
      metricName: 'Clicks',
      targetValue: 100.0,
      currentValue: 10.0,
      status: 'Active',
      startDate: '2026-06-21',
      endDate: '2026-06-28',
      result: 'Pending',
    });

    const lesson = await Lesson.create({
      userId: user.id,
      experimentId: experiment.id,
      title: 'Test Lesson',
      lesson: 'Test Lesson Content',
      category: 'Lessons Category',
    });

    // 1. Delete thought, decision.thoughtId should become null
    await thought.destroy();
    const updatedDecision = await Decision.findByPk(decision.id);
    expect(updatedDecision!.thoughtId).toBeNull();

    // 2. Delete decision, experiment.decisionId should become null
    await decision.destroy();
    const updatedExperiment = await Experiment.findByPk(experiment.id);
    expect(updatedExperiment!.decisionId).toBeNull();

    // 3. Delete experiment, lesson.experimentId should become null
    await experiment.destroy();
    const updatedLesson = await Lesson.findByPk(lesson.id);
    expect(updatedLesson!.experimentId).toBeNull();
  });
});
