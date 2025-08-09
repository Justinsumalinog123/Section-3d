const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { findUserByUsername, createUser } = require("../models/auth-model");

const JWT_SECRET = "supersecretkey"; // Put in .env for production

// Register
async function register(req, res) {
  const { username, password } = req.body;
  const user = await findUserByUsername(username);
  if (user) return res.status(400).json({ message: "Username already exists" });

  const hashed = await bcrypt.hash(password, 10);
  await createUser(username, hashed);
  res.json({ message: "User registered successfully" });
}

// Login
async function login(req, res) {
  const { username, password } = req.body;
  const user = await findUserByUsername(username);
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: "1h" });
  res.cookie("token", token, { httpOnly: true, secure: false });
  res.json({ message: "Login successful" });
}

// Profile (protected)
async function profile(req, res) {
  res.json({ message: "Profile data", user: req.user });
}

// Logout
function logout(req, res) {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
}

module.exports = { register, login, profile, logout };
