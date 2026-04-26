import { User } from "../models/index.js";

export const updateProfile = async (req, res) => {
  try {
    const { name, email, avatarUrl, bio, password } = req.body;

    if (email && email !== req.user.email) {
      const normalizedEmail = email.trim().toLowerCase();
      const existingUser = await User.findOne({ where: { email: normalizedEmail } });

      if (existingUser && existingUser.id !== req.user.id) {
        return res.status(409).json({ message: "Email is already in use" });
      }

      req.user.email = normalizedEmail;
    }

    if (name) {
      req.user.name = name;
    }

    req.user.avatarUrl = avatarUrl ?? req.user.avatarUrl;
    req.user.bio = bio ?? req.user.bio;

    if (password) {
      if (password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters" });
      }
      req.user.password = password;
    }

    await req.user.save();

    return res.json({
      user: {
        id: req.user.id,
        name: req.user.name,
        email: req.user.email,
        avatarUrl: req.user.avatarUrl,
        bio: req.user.bio,
        createdAt: req.user.createdAt
      }
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to update profile", error: error.message });
  }
};
