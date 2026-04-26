import { DataTypes } from "sequelize";

export const defineReadingGoal = (sequelize) =>
  sequelize.define(
    "ReadingGoal",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      year: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      targetBooks: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 12
      },
      targetPages: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 3000
      }
    },
    {
      tableName: "reading_goals"
    }
  );
