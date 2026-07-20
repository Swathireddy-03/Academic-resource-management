const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",      // your MySQL username
  password: "123456789",      // your MySQL password
  database: "eduvalt",
});

db.connect((err) => {
  if (err) {
    console.error("Database Connection Failed:", err);
  } else {
    console.log("Database Connected Successfully");
  }
});

module.exports = db;