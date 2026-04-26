import { ReadingGoal } from "../models/index.js";

export const getGoals = async (req, res) => {
  try {
    const goals = await ReadingGoal.findAll({
      where: { userId: req.user.id },
      order: [["year", "DESC"]]
    });

    return res.json({ goals });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch goals", error: error.message });
  }
};

export const upsertGoal = async (req, res) => {
  try {
    const currentYear = Number(req.body.year) || new Date().getFullYear();
    const payload = {
      year: currentYear,
      targetBooks: Number(req.body.targetBooks || 12),
      targetPages: Number(req.body.targetPages || 3000),
      userId: req.user.id
    };

    const existingGoal = await ReadingGoal.findOne({
      where: { userId: req.user.id, year: currentYear }
    });

    if (existingGoal) {
      await existingGoal.update(payload);
      return res.json({ goal: existingGoal });
    }

    const goal = await ReadingGoal.create(payload);
    return res.status(201).json({ goal });
  } catch (error) {
    return res.status(500).json({ message: "Failed to save goal", error: error.message });
  }
};
