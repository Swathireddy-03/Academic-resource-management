
require("dotenv").config();
console.log("TiDB configuration:", {
  host: process.env.TIDB_HOST,
  user: process.env.TIDB_USER,
  database: process.env.TIDB_DATABASE,
  port: process.env.TIDB_PORT,
  passwordLoaded: Boolean(process.env.TIDB_PASSWORD),
});
const mysql = require("mysql2");

const db = mysql.createPool({
  host: process.env.TIDB_HOST,
  user: process.env.TIDB_USER,
  password: process.env.TIDB_PASSWORD,
  database: process.env.TIDB_DATABASE,
  port: Number(process.env.TIDB_PORT || 4000),

  ssl: {
    minVersion: "TLSv1.2"
  },

  waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 0,
  connectTimeout: 20000,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
});

db.query("SELECT 1 AS connected", (err) => {
  if (err) {
    console.error("❌ TiDB connection failed:", err.message);
    console.error("Error code:", err.code);
  } else {
    console.log("✅ TiDB connected successfully!");
  }
});

module.exports = db;
