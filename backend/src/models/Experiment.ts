import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

export interface ExperimentAttributes {
  id: string;
  userId: string;
  decisionId?: string | null;
  title: string;
  hypothesis: string;
  metricName: string;
  targetValue: number;
  currentValue: number;
  status: string;
  startDate: string;
  endDate: string;
  result: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export type ExperimentCreationAttributes = Optional<
  ExperimentAttributes,
  'id' | 'decisionId' | 'createdAt' | 'updatedAt'
>;

class Experiment extends Model<ExperimentAttributes, ExperimentCreationAttributes> implements ExperimentAttributes {
  public declare id: string;
  public declare userId: string;
  public declare decisionId: string | null;
  public declare title: string;
  public declare hypothesis: string;
  public declare metricName: string;
  public declare targetValue: number;
  public declare currentValue: number;
  public declare status: string;
  public declare startDate: string;
  public declare endDate: string;
  public declare result: string;
  public declare readonly createdAt: Date;
  public declare readonly updatedAt: Date;
}

Experiment.init(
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
    decisionId: {
      type: DataTypes.UUID,
      allowNull: true,
      field: 'DecisionId',
      references: {
        model: 'Decisions',
        key: 'Id',
      },
    },
    title: {
      type: DataTypes.STRING(500),
      allowNull: false,
      field: 'Title',
    },
    hypothesis: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'Hypothesis',
    },
    metricName: {
      type: DataTypes.STRING(255),
      allowNull: false,
      field: 'MetricName',
    },
    targetValue: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
      field: 'TargetValue',
    },
    currentValue: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
      field: 'CurrentValue',
    },
    status: {
      type: DataTypes.STRING(50),
      allowNull: false,
      field: 'Status',
    },
    startDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: 'StartDate',
    },
    endDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: 'EndDate',
    },
    result: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'Result',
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
    tableName: 'Experiments',
    timestamps: true,
  }
);

export default Experiment;
