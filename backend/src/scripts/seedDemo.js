import dotenv from "dotenv";
import { Book, ReadingGoal, User, sequelize } from "../models/index.js";

dotenv.config();

const openLibraryCover = (isbn) => `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg?default=false`;

const demoUserData = {
  name: "Demo Reader",
  email: "demo@library.local",
  password: "Demo@123",
  bio: "A seeded account for exploring the personal library dashboard."
};

const currentYear = new Date().getFullYear();

const sampleBooks = [
  {
    title: "Atomic Habits",
    author: "James Clear",
    genre: "Self-Help",
    status: "completed",
    totalPages: 320,
    currentPage: 320,
    rating: 5,
    coverUrl: openLibraryCover("9780735211292"),
    description: "Practical strategies for building better habits and breaking bad ones.",
    startedAt: `${currentYear}-01-08`,
    completedAt: `${currentYear}-01-20`
  },
  {
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt, David Thomas",
    genre: "Technology",
    status: "reading",
    totalPages: 352,
    currentPage: 184,
    rating: 5,
    coverUrl: openLibraryCover("9780135957059"),
    description: "A timeless guide to writing adaptable, thoughtful software.",
    startedAt: `${currentYear}-03-10`
  },
  {
    title: "Deep Work",
    author: "Cal Newport",
    genre: "Productivity",
    status: "paused",
    totalPages: 304,
    currentPage: 96,
    rating: 4,
    coverUrl: openLibraryCover("9781455586691"),
    description: "A case for focused work in a distracted world.",
    startedAt: `${currentYear}-02-14`
  },
  {
    title: "Project Hail Mary",
    author: "Andy Weir",
    genre: "Science Fiction",
    status: "wishlist",
    totalPages: 496,
    currentPage: 0,
    coverUrl: openLibraryCover("9780593135204"),
    description: "A high-stakes sci-fi adventure with first-contact mystery."
  },
  {
    title: "Sapiens",
    author: "Yuval Noah Harari",
    genre: "History",
    status: "completed",
    totalPages: 443,
    currentPage: 443,
    rating: 5,
    coverUrl: openLibraryCover("9780062316097"),
    description: "A sweeping history of humankind from evolution to modern society.",
    startedAt: `${currentYear - 1}-11-05`,
    completedAt: `${currentYear}-01-04`
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    genre: "Finance",
    status: "reading",
    totalPages: 256,
    currentPage: 128,
    rating: 4,
    coverUrl: openLibraryCover("9780857197689"),
    description: "Lessons on wealth, behavior, and long-term thinking.",
    startedAt: `${currentYear}-04-01`
  }
];

const run = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    const [user, created] = await User.findOrCreate({
      where: { email: demoUserData.email },
      defaults: demoUserData
    });

    if (!created) {
      await user.update({
        name: demoUserData.name,
        bio: demoUserData.bio,
        password: demoUserData.password
      });
    }

    await ReadingGoal.findOrCreate({
      where: { userId: user.id, year: currentYear },
      defaults: {
        userId: user.id,
        year: currentYear,
        targetBooks: 18,
        targetPages: 5000
      }
    });

    for (const book of sampleBooks) {
      const existing = await Book.findOne({
        where: {
          userId: user.id,
          title: book.title
        }
      });

      if (existing) {
        await existing.update(book);
      } else {
        await Book.create({
          ...book,
          userId: user.id
        });
      }
    }

    const totalBooks = await Book.count({ where: { userId: user.id } });

    console.log(
      JSON.stringify(
        {
          message: "Demo data ready",
          credentials: {
            email: demoUserData.email,
            password: demoUserData.password
          },
          totalBooks
        },
        null,
        2
      )
    );
  } catch (error) {
    console.error("Failed to seed demo data:", error.message);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
};

run();
