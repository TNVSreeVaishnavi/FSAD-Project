import express from "express";
import { getGoals, upsertGoal } from "../controllers/goalController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.use(authMiddleware);
router.get("/", getGoals);
router.post("/", upsertGoal);

export default router;
