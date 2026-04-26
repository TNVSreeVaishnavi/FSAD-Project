import express from "express";
import { updateProfile } from "../controllers/profileController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.put("/", authMiddleware, updateProfile);

export default router;
