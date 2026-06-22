import { Model, DataTypes } from 'sequelize';
import sequelize from '../config/database';

export interface ThoughtTagAttributes {
  thoughtId: string;
  tagId: string;
}

class ThoughtTag extends Model<ThoughtTagAttributes> implements ThoughtTagAttributes {
  public declare thoughtId: string;
  public declare tagId: string;
}

ThoughtTag.init(
  {
    thoughtId: {
      type: DataTypes.UUID,
      primaryKey: true,
      allowNull: false,
      field: 'ThoughtId',
      references: {
        model: 'Thoughts',
        key: 'Id',
      },
    },
    tagId: {
      type: DataTypes.UUID,
      primaryKey: true,
      allowNull: false,
      field: 'TagId',
      references: {
        model: 'Tags',
        key: 'Id',
      },
    },
  },
  {
    sequelize,
    tableName: 'ThoughtTags',
    timestamps: false,
  }
);

export default ThoughtTag;
