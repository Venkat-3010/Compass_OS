import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

export interface DecisionAttributes {
  id: string;
  userId: string;
  thoughtId?: string | null;
  title: string;
  context: string;
  alternativesJson: string;
  chosenOption: string;
  reason: string;
  confidenceScore: number;
  reviewDate: string;
  outcome?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export type DecisionCreationAttributes = Optional<
  DecisionAttributes,
  'id' | 'thoughtId' | 'outcome' | 'createdAt' | 'updatedAt'
>;

class Decision extends Model<DecisionAttributes, DecisionCreationAttributes> implements DecisionAttributes {
  public declare id: string;
  public declare userId: string;
  public declare thoughtId: string | null;
  public declare title: string;
  public declare context: string;
  public declare alternativesJson: string;
  public declare chosenOption: string;
  public declare reason: string;
  public declare confidenceScore: number;
  public declare reviewDate: string;
  public declare outcome: string | null;
  public declare readonly createdAt: Date;
  public declare readonly updatedAt: Date;
}

Decision.init(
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
    thoughtId: {
      type: DataTypes.UUID,
      allowNull: true,
      field: 'ThoughtId',
      references: {
        model: 'Thoughts',
        key: 'Id',
      },
    },
    title: {
      type: DataTypes.STRING(500),
      allowNull: false,
      field: 'Title',
    },
    context: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'Context',
    },
    alternativesJson: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'AlternativesJson',
    },
    chosenOption: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'ChosenOption',
    },
    reason: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'Reason',
    },
    confidenceScore: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'ConfidenceScore',
    },
    reviewDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: 'ReviewDate',
    },
    outcome: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'Outcome',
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
    tableName: 'Decisions',
    timestamps: true,
  }
);

export default Decision;
