import { DataTypes } from "sequelize";

export const defineBook = (sequelize) =>
  sequelize.define(
    "Book",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false
      },
      author: {
        type: DataTypes.STRING,
        allowNull: false
      },
      genre: {
        type: DataTypes.STRING,
        allowNull: false
      },
      status: {
        type: DataTypes.ENUM("wishlist", "reading", "completed", "paused"),
        allowNull: false,
        defaultValue: "wishlist"
      },
      totalPages: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      currentPage: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      rating: {
        type: DataTypes.INTEGER,
        allowNull: true,
        validate: {
          min: 1,
          max: 5
        }
      },
      coverUrl: {
        type: DataTypes.STRING,
        allowNull: true
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      startedAt: {
        type: DataTypes.DATEONLY,
        allowNull: true
      },
      completedAt: {
        type: DataTypes.DATEONLY,
        allowNull: true
      }
    },
    {
      tableName: "books"
    }
  );
