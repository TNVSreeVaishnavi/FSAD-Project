import { Op } from "sequelize";
import { Book } from "../models/index.js";

const normalizeBookDates = (payload) => {
  const updates = { ...payload };

  if (updates.status === "reading" && !updates.startedAt) {
    updates.startedAt = new Date().toISOString().slice(0, 10);
  }

  if (updates.status === "completed" && !updates.completedAt) {
    updates.completedAt = new Date().toISOString().slice(0, 10);
    if (updates.totalPages && !updates.currentPage) {
      updates.currentPage = updates.totalPages;
    }
  }

  return updates;
};

export const getBooks = async (req, res) => {
  try {
    const { search = "", status, genre, sort = "updatedAt", order = "DESC" } = req.query;

    const where = {
      userId: req.user.id
    };

    if (status) {
      where.status = status;
    }

    if (genre) {
      where.genre = genre;
    }

    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { author: { [Op.like]: `%${search}%` } },
        { genre: { [Op.like]: `%${search}%` } }
      ];
    }

    const books = await Book.findAll({
      where,
      order: [[sort, order.toUpperCase() === "ASC" ? "ASC" : "DESC"]]
    });

    return res.json({ books });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch books", error: error.message });
  }
};

export const createBook = async (req, res) => {
  try {
    const { title, author, genre, totalPages = 0 } = req.body;

    if (!title || !author || !genre) {
      return res.status(400).json({ message: "Title, author and genre are required" });
    }

    const book = await Book.create(
      normalizeBookDates({
        ...req.body,
        totalPages: Number(totalPages) || 0,
        currentPage: Number(req.body.currentPage || 0),
        userId: req.user.id
      })
    );

    return res.status(201).json({ book });
  } catch (error) {
    return res.status(500).json({ message: "Failed to create book", error: error.message });
  }
};

export const updateBook = async (req, res) => {
  try {
    const book = await Book.findOne({ where: { id: req.params.id, userId: req.user.id } });

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    const updates = normalizeBookDates({
      ...req.body,
      totalPages: Number(req.body.totalPages ?? book.totalPages),
      currentPage: Number(req.body.currentPage ?? book.currentPage)
    });

    await book.update(updates);
    return res.json({ book });
  } catch (error) {
    return res.status(500).json({ message: "Failed to update book", error: error.message });
  }
};

export const deleteBook = async (req, res) => {
  try {
    const book = await Book.findOne({ where: { id: req.params.id, userId: req.user.id } });

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    await book.destroy();
    return res.json({ message: "Book deleted" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete book", error: error.message });
  }
};

export const updateProgress = async (req, res) => {
  try {
    const { currentPage } = req.body;
    const book = await Book.findOne({ where: { id: req.params.id, userId: req.user.id } });

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    const safeCurrentPage = Math.max(0, Number(currentPage) || 0);
    const totalPages = Math.max(0, Number(book.totalPages) || 0);
    const progressStatus =
      totalPages > 0 && safeCurrentPage >= totalPages
        ? "completed"
        : safeCurrentPage > 0
          ? "reading"
          : book.status;

    await book.update({
      currentPage: totalPages > 0 ? Math.min(safeCurrentPage, totalPages) : safeCurrentPage,
      status: progressStatus,
      startedAt: book.startedAt || new Date().toISOString().slice(0, 10),
      completedAt: progressStatus === "completed" ? new Date().toISOString().slice(0, 10) : null
    });

    return res.json({ book });
  } catch (error) {
    return res.status(500).json({ message: "Failed to update progress", error: error.message });
  }
};
