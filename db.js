const mysql = require("serverless-my\sql");

const db = mysql({
  config: {
    host: "localhost",
    user: "activit3d",
    password: "1234", // Change to your password
    database: "activity3d" // Change to your database
  }
});

module.exports = db;
