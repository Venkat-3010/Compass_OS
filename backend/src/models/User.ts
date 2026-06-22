import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

export interface UserAttributes {
  id: string;
  email: string;
  passwordHash: string;
  firstName: string;
  lastName: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export type UserCreationAttributes = Optional<UserAttributes, 'id' | 'createdAt' | 'updatedAt'>;

class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  public declare id: string;
  public declare email: string;
  public declare passwordHash: string;
  public declare firstName: string;
  public declare lastName: string;
  public declare readonly createdAt: Date;
  public declare readonly updatedAt: Date;
}

User.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
      field: 'Id',
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
      field: 'Email',
    },
    passwordHash: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'PasswordHash',
    },
    firstName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'FirstName',
    },
    lastName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'LastName',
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
    tableName: 'Users',
    timestamps: true,
  }
);

export default User;
