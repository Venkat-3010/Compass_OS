import User from './User';
import Thought from './Thought';
import Decision from './Decision';
import Experiment from './Experiment';
import Lesson from './Lesson';
import Review from './Review';
import Tag from './Tag';
import ThoughtTag from './ThoughtTag';

export function setupAssociations(): void {
  // User associations (onDelete: 'CASCADE')
  User.hasMany(Thought, { foreignKey: 'userId', onDelete: 'CASCADE' });
  User.hasMany(Decision, { foreignKey: 'userId', onDelete: 'CASCADE' });
  User.hasMany(Experiment, { foreignKey: 'userId', onDelete: 'CASCADE' });
  User.hasMany(Lesson, { foreignKey: 'userId', onDelete: 'CASCADE' });
  User.hasMany(Review, { foreignKey: 'userId', onDelete: 'CASCADE' });
  User.hasMany(Tag, { foreignKey: 'userId', onDelete: 'CASCADE' });

  // Thought associations
  Thought.belongsTo(User, { foreignKey: 'userId', onDelete: 'CASCADE' });
  Thought.hasMany(Decision, { foreignKey: 'thoughtId', onDelete: 'NO ACTION' });
  Thought.belongsToMany(Tag, {
    through: ThoughtTag,
    foreignKey: 'thoughtId',
    otherKey: 'tagId',
    onDelete: 'CASCADE',
  });

  // Decision associations
  Decision.belongsTo(User, { foreignKey: 'userId', onDelete: 'CASCADE' });
  Decision.belongsTo(Thought, { foreignKey: 'thoughtId', onDelete: 'NO ACTION' });
  Decision.hasMany(Experiment, { foreignKey: 'decisionId', onDelete: 'NO ACTION' });

  // Experiment associations
  Experiment.belongsTo(User, { foreignKey: 'userId', onDelete: 'CASCADE' });
  Experiment.belongsTo(Decision, { foreignKey: 'decisionId', onDelete: 'NO ACTION' });
  Experiment.hasMany(Lesson, { foreignKey: 'experimentId', onDelete: 'NO ACTION' });

  // Lesson associations
  Lesson.belongsTo(User, { foreignKey: 'userId', onDelete: 'CASCADE' });
  Lesson.belongsTo(Experiment, { foreignKey: 'experimentId', onDelete: 'NO ACTION' });

  // Review associations
  Review.belongsTo(User, { foreignKey: 'userId', onDelete: 'CASCADE' });

  // Tag associations
  Tag.belongsTo(User, { foreignKey: 'userId', onDelete: 'CASCADE' });
  Tag.belongsToMany(Thought, {
    through: ThoughtTag,
    foreignKey: 'tagId',
    otherKey: 'thoughtId',
    onDelete: 'NO ACTION',
  });
}

export {
  User,
  Thought,
  Decision,
  Experiment,
  Lesson,
  Review,
  Tag,
  ThoughtTag,
};
