const express = require("express");
const router = express.Router();
const {
  signup,
  signin,
  sendOtp,
  verifyOtp
} = require("../controllers/authController");

// 🔹 OTP Routes
router.post("/send-otp", sendOtp);
router.post("/verify-otp", verifyOtp);

// 🔹 Auth Routes
router.post("/signup", signup);
router.post("/signin", signin);

module.exports = router;
