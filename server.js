const express = require("express");
const cookieParser = require("cookie-parser");
const { createUserTable } = require("./src/models/auth-model");

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());

// Create table if not exists
createUserTable()
  .then(() => console.log("✅ User table ready"))
  .catch(err => console.error(err));

// Routes
app.use("/api/auth", require("./src/routes/auth-route"));

app.listen(8080, () => {
  console.log("🚀 Server running on http://localhost:8080");
});
