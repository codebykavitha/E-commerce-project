const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../config/db");
const client = require("../utils/twilioClient");

// ==============================
// SEND OTP
// ==============================
exports.sendOtp = async (req, res) => {
  const { phone } = req.body;

  if (!phone)
    return res.status(400).json({ message: "Phone number required" });

  try {
    await client.verify.v2
      .services(process.env.TWILIO_VERIFY_SID)
      .verifications.create({
        to: `+91${phone}`,
        channel: "sms",
      });

    res.status(200).json({ message: "OTP sent successfully" });
  } catch (error) {
    console.error("OTP Error:", error);
    res.status(500).json({ message: "Failed to send OTP" });
  }
};

// ==============================
// VERIFY OTP
// ==============================
exports.verifyOtp = async (req, res) => {
  const { phone, otp } = req.body;

  if (!phone || !otp)
    return res.status(400).json({ message: "Phone and OTP required" });

  try {
    const check = await client.verify.v2
      .services(process.env.TWILIO_VERIFY_SID)
      .verificationChecks.create({
        to: `+91${phone}`,
        code: otp,
      });

    if (check.status === "approved")
      return res.status(200).json({ message: "OTP verified successfully" });

    res.status(400).json({ message: "Invalid OTP" });
  } catch (error) {
    console.error("Verify Error:", error);
    res.status(500).json({ message: "OTP verification failed" });
  }
};

// ==============================
// SIGNUP (async/await version)
// ==============================
exports.signup = async (req, res) => {
  try {
    const { name, phone, email, password } = req.body;

    if (!name || !phone || !email || !password)
      return res.status(400).json({ message: "All fields required" });

    const [existing] = await pool.query(
      "SELECT * FROM users WHERE email=? OR phone=?",
      [email, phone]
    );

    if (existing.length > 0)
      return res.status(400).json({
        message: "User with this email or phone already exists",
      });

    const hashedPassword = await bcrypt.hash(password, 10);

    await pool.query(
      "INSERT INTO users (name, phone, email, password) VALUES (?, ?, ?, ?)",
      [name, phone, email, hashedPassword]
    );

    res.status(200).json({ message: "Signup successful" });
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ message: "Signup failed" });
  }
};

// ==============================
// SIGNIN (async/await version)
// ==============================
exports.signin = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password)
      return res.status(400).json({ message: "All fields required" });

    const query = /\S+@\S+\.\S+/.test(identifier)
      ? "SELECT * FROM users WHERE email=?"
      : "SELECT * FROM users WHERE phone=?";

    const [rows] = await pool.query(query, [identifier]);

    if (rows.length === 0)
      return res.status(400).json({ message: "User not found" });

    const user = rows[0];

    const valid = await bcrypt.compare(password, user.password);
    if (!valid)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        phone: user.phone,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Login failed" });
  }
};
