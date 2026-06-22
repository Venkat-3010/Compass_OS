import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

export interface ReviewAttributes {
  id: string;
  userId: string;
  reviewDate: string;
  wins: string;
  failures: string;
  lessonsLearned: string;
  nextFocus: string;
  createdAt?: Date;
}

export type ReviewCreationAttributes = Optional<ReviewAttributes, 'id' | 'createdAt'>;

class Review extends Model<ReviewAttributes, ReviewCreationAttributes> implements ReviewAttributes {
  public declare id: string;
  public declare userId: string;
  public declare reviewDate: string;
  public declare wins: string;
  public declare failures: string;
  public declare lessonsLearned: string;
  public declare nextFocus: string;
  public declare readonly createdAt: Date;
}

Review.init(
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
    reviewDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: 'ReviewDate',
    },
    wins: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'Wins',
    },
    failures: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'Failures',
    },
    lessonsLearned: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'LessonsLearned',
    },
    nextFocus: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'NextFocus',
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
    tableName: 'Reviews',
    timestamps: false,
  }
);

export default Review;
