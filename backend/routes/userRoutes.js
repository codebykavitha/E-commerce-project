const express = require("express");
const router = express.Router();
const pool = require("../config/db"); // ✅ use promise db
const verifyToken = require("../middleware/authMiddleware");

// 🔹 GET user profile (requires JWT)
router.get("/profile", verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;

    const [rows] = await pool.query(
      "SELECT id, name, phone, email FROM users WHERE id = ?",
      [userId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = rows[0];
    res.status(200).json(user);
  } catch (err) {
    console.error("🔥 Profile API Error:", err);
    res.status(500).json({ message: "Failed to fetch profile" });
  }
});

module.exports = router;
