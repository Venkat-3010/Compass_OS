import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

export interface ThoughtAttributes {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: string;
  status: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export type ThoughtCreationAttributes = Optional<ThoughtAttributes, 'id' | 'createdAt' | 'updatedAt'>;

class Thought extends Model<ThoughtAttributes, ThoughtCreationAttributes> implements ThoughtAttributes {
  public declare id: string;
  public declare userId: string;
  public declare title: string;
  public declare description: string;
  public declare category: string;
  public declare status: string;
  public declare readonly createdAt: Date;
  public declare readonly updatedAt: Date;
}

Thought.init(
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
    title: {
      type: DataTypes.STRING(500),
      allowNull: false,
      field: 'Title',
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'Description',
    },
    category: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'Category',
    },
    status: {
      type: DataTypes.STRING(50),
      allowNull: false,
      field: 'Status',
    },
    createdAt: {
      type: DataTypes.DATE,
      field: 'CreatedAt',
    },
    updatedAt: {
      type: DataTypes.DATE,
      field: 'UpdatedAt',
    },
  },
  {
    sequelize,
    tableName: 'Thoughts',
    timestamps: true,
  }
);

export default Thought;
