
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const mysql = require("mysql2");
const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");

const app = express();

// =====================================
// MIDDLEWARE
// =====================================

app.use(cors());
app.use(express.json());

// =====================================
// TIDB DATABASE CONNECTION
// =====================================

const db = mysql.createPool({
  host: process.env.gateway01.ap-southeast-1.prod.aws.tidbcloud.com,
  user: process.env.42Dohrdu3V16CQh.root,
  password: process.env.xl7OjZ3vmEnkq8qm,
  database: process.env.TIDB_DATABASE || "eduvault",
  port: Number(process.env.TIDB_PORT || 4000),

  ssl: {
    minVersion: "TLSv1.2"
  },

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test database connection
db.getConnection((err, connection) => {
  if (err) {
    console.error("❌ TiDB connection failed:", err.message);
  } else {
    console.log("✅ TiDB Connected Successfully");
    connection.release();
  }
});

// =====================================
// CLOUDINARY CONFIGURATION
// =====================================

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// =====================================
// CLOUDINARY STORAGE
// =====================================

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "EduVault",
    resource_type: "auto",
    public_id: (req, file) => {
      return `${Date.now()}-${file.originalname.replace(/\.[^/.]+$/, "")}`;
    }
  }
});

const upload = multer({
  storage: storage
});

// =====================================
// GET ALL MATERIALS
// =====================================

app.get("/materials", (req, res) => {
  const sql = `
    SELECT *
    FROM materials
    ORDER BY timestamp DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error("❌ Fetch materials error:", err.message);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch materials"
      });
    }

    res.json(result);
  });
});

// =====================================
// UPLOAD MATERIAL
// =====================================

app.post("/upload", upload.single("file"), (req, res) => {
  console.log("📁 Upload request received");

  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "No file uploaded"
    });
  }

  const { title, category, description } = req.body;

  if (!title || !category) {
    return res.status(400).json({
      success: false,
      message: "Title and category are required"
    });
  }

  console.log("✅ File uploaded to Cloudinary");
  console.log("File:", req.file.originalname);

  const fileUrl = req.file.path;
  const public_id = req.file.filename;

  const sql = `
    INSERT INTO materials
    (title, category, file_url, public_id, description, timestamp)
    VALUES (?, ?, ?, ?, ?, NOW())
  `;

  const values = [
    title,
    category,
    fileUrl,
    public_id,
    description || ""
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error("❌ Database upload error:", err.message);

      return res.status(500).json({
        success: false,
        message: "Upload failed while saving to database"
      });
    }

    console.log("✅ Material saved in database");
    console.log("Material ID:", result.insertId);

    res.json({
      success: true,
      message: "Upload successful",
      id: result.insertId
    });
  });
});

// =====================================
// DELETE MATERIAL
// =====================================

app.delete("/materials/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "DELETE FROM materials WHERE id = ?",
    [id],
    (err, result) => {
      if (err) {
        console.error("❌ Delete material error:", err.message);

        return res.status(500).json({
          success: false,
          message: "Delete failed"
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "File not found"
        });
      }

      res.json({
        success: true,
        message: "File deleted successfully"
      });
    }
  );
});

// =====================================
// SEND CONTACT MESSAGE
// =====================================

app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "Name, email and message are required"
    });
  }

  const sql = `
    INSERT INTO contact_messages
    (name, email, message)
    VALUES (?, ?, ?)
  `;

  db.query(
    sql,
    [name, email, message],
    (err, result) => {
      if (err) {
        console.error("❌ Contact insert error:", err.message);

        return res.status(500).json({
          success: false,
          message: "Failed to send message"
        });
      }

      res.json({
        success: true,
        message: "Message Sent Successfully"
      });
    }
  );
});

// =====================================
// GET CONTACT MESSAGES
// =====================================

app.get("/contact", (req, res) => {
  const sql = `
    SELECT *
    FROM contact_messages
    ORDER BY created_at DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error("❌ Contact fetch error:", err.message);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch contact messages"
      });
    }

    res.json(result);
  });
});

// =====================================
// DELETE CONTACT MESSAGE
// =====================================

app.delete("/contact/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "DELETE FROM contact_messages WHERE id = ?",
    [id],
    (err, result) => {
      if (err) {
        console.error("❌ Contact delete error:", err.message);

        return res.status(500).json({
          success: false,
          message: "Delete failed"
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Message not found"
        });
      }

      res.json({
        success: true,
        message: "Message Deleted Successfully"
      });
    }
  );
});

// =====================================
// DEFAULT ROUTE
// =====================================

app.get("/", (req, res) => {
  res.send("EduVault Backend API is Running 🚀");
});

// =====================================
// ERROR HANDLING
// =====================================

app.use((err, req, res, next) => {
  console.error("❌ Server error:", err.message);

  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      success: false,
      message: err.message
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal Server Error"
  });
});

// =====================================
// START SERVER
// =====================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 EduVault server running on port ${PORT}`);
});
