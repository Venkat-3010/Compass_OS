import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

export interface LessonAttributes {
  id: string;
  userId: string;
  experimentId?: string | null;
  title: string;
  lesson: string;
  category: string;
  createdAt?: Date;
}

export type LessonCreateAttributes = Optional<LessonAttributes, 'id' | 'experimentId' | 'createdAt'>;

class Lesson extends Model<LessonAttributes, LessonCreateAttributes> implements LessonAttributes {
  public declare id: string;
  public declare userId: string;
  public declare experimentId: string | null;
  public declare title: string;
  public declare lesson: string;
  public declare category: string;
  public declare readonly createdAt: Date;
}

Lesson.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
      field: 'Id',
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'UserId',
      references: {
        model: 'Users',
        key: 'Id',
      },
    },
    experimentId: {
      type: DataTypes.UUID,
      allowNull: true,
      field: 'ExperimentId',
      references: {
        model: 'Experiments',
        key: 'Id',
      },
    },
    title: {
      type: DataTypes.STRING(500),
      allowNull: false,
      field: 'Title',
    },
    lesson: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'Lesson',
    },
    category: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'Category',
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: 'CreatedAt',
    },
  },
  {
    sequelize,
    tableName: 'Lessons',
    timestamps: false,
  }
);

export default Lesson;
