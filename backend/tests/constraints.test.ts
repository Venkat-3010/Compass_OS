import { User, Thought, Decision } from '../src/models';
import { ForeignKeyConstraintError } from 'sequelize';

describe('SQLite Database Constraints & Cascades Stress Test', () => {
  it('should throw ForeignKeyConstraintError when inserting a Thought with a non-existent userId', async () => {
    await expect(
      Thought.create({
        userId: '00000000-0000-0000-0000-000000000000', // Non-existent UUID
        title: 'Orphan Thought',
        description: 'Should fail due to foreign key constraint',
        category: 'Test',
        status: 'Active',
      })
    ).rejects.toThrow(ForeignKeyConstraintError);
  });

  it('should throw ForeignKeyConstraintError when inserting a Decision with a non-existent userId', async () => {
    const user = await User.create({
      email: 'constraint-user@example.com',
      passwordHash: 'hash',
      firstName: 'Constraint',
      lastName: 'User',
    });

    const thought = await Thought.create({
      userId: user.id,
      title: 'Valid Thought',
      description: 'Under valid user',
      category: 'Test',
      status: 'Active',
    });

    await expect(
      Decision.create({
        userId: '00000000-0000-0000-0000-000000000000', // Non-existent UUID
        thoughtId: thought.id,
        title: 'Orphan Decision',
        context: 'Context',
        alternativesJson: '[]',
        chosenOption: 'Option A',
        reason: 'Reason',
        confidenceScore: 70,
        reviewDate: '2026-06-30',
        outcome: 'Success',
      })
    ).rejects.toThrow(ForeignKeyConstraintError);
  });

  it('should successfully cascade delete User thoughts and decisions when User is deleted', async () => {
    const user = await User.create({
      email: 'cascade-stress@example.com',
      passwordHash: 'hash',
      firstName: 'Cascade',
      lastName: 'Stress',
    });

    const thought = await Thought.create({
      userId: user.id,
      title: 'Cascade Thought',
      description: 'Will be deleted',
      category: 'Test',
      status: 'Active',
    });

    const decision = await Decision.create({
      userId: user.id,
      thoughtId: thought.id,
      title: 'Cascade Decision',
      context: 'Context',
      alternativesJson: '[]',
      chosenOption: 'Option A',
      reason: 'Reason',
      confidenceScore: 80,
      reviewDate: '2026-06-30',
      outcome: 'Success',
    });

    // Check they exist
    expect(await User.count({ where: { id: user.id } })).toBe(1);
    expect(await Thought.count({ where: { id: thought.id } })).toBe(1);
    expect(await Decision.count({ where: { id: decision.id } })).toBe(1);

    // Destroy user
    await user.destroy();

    // Check cascade deleted
    expect(await User.count({ where: { id: user.id } })).toBe(0);
    expect(await Thought.count({ where: { id: thought.id } })).toBe(0);
    expect(await Decision.count({ where: { id: decision.id } })).toBe(0);
  });

  it('should set thoughtId to null in Decisions when the referenced Thought is deleted', async () => {
    const user = await User.create({
      email: 'setnull-stress@example.com',
      passwordHash: 'hash',
      firstName: 'SetNull',
      lastName: 'Stress',
    });

    const thought = await Thought.create({
      userId: user.id,
      title: 'SetNull Thought',
      description: 'Will be deleted',
      category: 'Test',
      status: 'Active',
    });

    const decision = await Decision.create({
      userId: user.id,
      thoughtId: thought.id,
      title: 'SetNull Decision',
      context: 'Context',
      alternativesJson: '[]',
      chosenOption: 'Option A',
      reason: 'Reason',
      confidenceScore: 90,
      reviewDate: '2026-06-30',
      outcome: 'Success',
    });

    expect(decision.thoughtId).toBe(thought.id);

    // Destroy Thought
    await thought.destroy();

    // Verify Decision's thoughtId is set to null
    const reloadedDecision = await Decision.findByPk(decision.id);
    expect(reloadedDecision).not.toBeNull();
    expect(reloadedDecision!.thoughtId).toBeNull();
  });

  it('should handle stress load of concurrent and multiple insertions and verify integrity', async () => {
    const user = await User.create({
      email: 'load-test@example.com',
      passwordHash: 'hash',
      firstName: 'Load',
      lastName: 'Test',
    });

    const numItems = 20;
    const thoughtsData = Array.from({ length: numItems }, (_, i) => ({
      userId: user.id,
      title: `Load Thought ${i}`,
      description: `Description ${i}`,
      category: 'Load',
      status: 'Active',
    }));

    const thoughts = await Thought.bulkCreate(thoughtsData);
    expect(thoughts.length).toBe(numItems);

    const decisionsData = thoughts.map((t, i) => ({
      userId: user.id,
      thoughtId: t.id,
      title: `Load Decision ${i}`,
      context: `Context ${i}`,
      alternativesJson: '[]',
      chosenOption: 'A',
      reason: 'R',
      confidenceScore: 50,
      reviewDate: '2026-06-30',
      outcome: 'Active',
    }));

    const decisions = await Decision.bulkCreate(decisionsData);
    expect(decisions.length).toBe(numItems);

    // Verify counts
    expect(await Thought.count({ where: { userId: user.id } })).toBe(numItems);
    expect(await Decision.count({ where: { userId: user.id } })).toBe(numItems);

    // Wipe user and check cascade deletes everything
    await user.destroy();
    expect(await User.count({ where: { id: user.id } })).toBe(0);
    expect(await Thought.count({ where: { userId: user.id } })).toBe(0);
    expect(await Decision.count({ where: { userId: user.id } })).toBe(0);
  });
});
