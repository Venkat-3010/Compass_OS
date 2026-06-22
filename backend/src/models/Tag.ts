import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

export interface TagAttributes {
  id: string;
  userId: string;
  name: string;
}

export type TagCreationAttributes = Optional<TagAttributes, 'id'>;

class Tag extends Model<TagAttributes, TagCreationAttributes> implements TagAttributes {
  public declare id: string;
  public declare userId: string;
  public declare name: string;
}

Tag.init(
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
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      field: 'Name',
    },
  },
  {
    sequelize,
    tableName: 'Tags',
    timestamps: false,
  }
);

export default Tag;
