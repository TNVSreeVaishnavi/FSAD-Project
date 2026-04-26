import express from "express";
import {
  createBook,
  deleteBook,
  getBooks,
  updateBook,
  updateProgress
} from "../controllers/bookController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.use(authMiddleware);
router.get("/", getBooks);
router.post("/", createBook);
router.put("/:id", updateBook);
router.delete("/:id", deleteBook);
router.patch("/:id/progress", updateProgress);

export default router;
