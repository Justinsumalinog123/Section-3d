const db = require("../config/db");

async function createUserTable() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(255) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL
    )
  `);
}

async function findUserByUsername(username) {
  const results = await db.query("SELECT * FROM users WHERE username = ?", [username]);
  return results[0];
}

async function createUser(username, hashedPassword) {
  return await db.query("INSERT INTO users (username, password) VALUES (?, ?)", [username, hashedPassword]);
}

module.exports = { createUserTable, findUserByUsername, createUser };
