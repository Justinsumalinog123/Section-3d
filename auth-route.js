const express = require("express");
const router = express.Router();
const { register, login, profile, logout } = require("../controllers/auth-controller");
const verifyToken = require("../middleware/auth-middleware");

router.post("/register", register);
router.post("/login", login);
router.get("/profile", verifyToken, profile);
router.post("/logout", logout);

module.exports = router;
