import { sequelize } from "../config/db.js";
import { defineBook } from "./Book.js";
import { defineReadingGoal } from "./ReadingGoal.js";
import { defineUser } from "./User.js";

const User = defineUser(sequelize);
const Book = defineBook(sequelize);
const ReadingGoal = defineReadingGoal(sequelize);

User.hasMany(Book, { foreignKey: "userId", onDelete: "CASCADE" });
Book.belongsTo(User, { foreignKey: "userId" });

User.hasMany(ReadingGoal, { foreignKey: "userId", onDelete: "CASCADE" });
ReadingGoal.belongsTo(User, { foreignKey: "userId" });

export { sequelize, User, Book, ReadingGoal };
