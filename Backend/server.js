
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./db");
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("./config/cloudinary");

const app = express();

// =====================================
// MIDDLEWARE
// =====================================

app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// =====================================
// TIDB DATABASE CONNECTION
// =====================================

const requiredEnv = [
  "TIDB_HOST",
  "TIDB_USER",
  "TIDB_PASSWORD",
  "TIDB_DATABASE"
];

const missingEnv = requiredEnv.filter(
  (key) => !process.env[key]
);

if (missingEnv.length > 0) {
  console.error(
    "Missing environment variables:",
    missingEnv.join(", ")
  );
  process.exit(1);
}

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

// Check database connection

db.query(
  "SELECT 1 AS connected, DATABASE() AS database_name",
  (err, results) => {
    if (err) {
      console.error("❌ TiDB connection failed:", err.message);
      console.error("Error code:", err.code);
      console.error("Error number:", err.errno);
      console.error("SQL state:", err.sqlState);
      return;
    }

    console.log("✅ TiDB database connected successfully!");
    console.log("Database:", results[0].database_name);
  }
);

// =====================================
// CLOUDINARY MULTER CONFIGURATION
// =====================================

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "EduVault",
    resource_type: "auto"
  }
});

const upload = multer({
  storage
});

// =====================================
// HOME / HEALTH CHECK
// =====================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "EduVault Backend is running!"
  });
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

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Fetch materials error:", err.message);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch materials"
      });
    }

    res.status(200).json({
      success: true,
      materials: results
    });
  });
});

// =====================================
// UPLOAD MATERIAL
// =====================================

app.post("/upload", upload.single("file"), (req, res) => {
  const { title, category, description } = req.body;

  if (!title || !category || !req.file) {
    return res.status(400).json({
      success: false,
      message: "Title, category and file are required"
    });
  }

  const fileUrl = req.file.path;
  const publicId = req.file.filename;

  const sql = `
    INSERT INTO materials
    (title, category, file_url, public_id, description, timestamp)
    VALUES (?, ?, ?, ?, ?, NOW())
  `;

  db.query(
    sql,
    [
      title,
      category,
      fileUrl,
      publicId,
      description || null
    ],
    (err, result) => {
      if (err) {
        console.error("Upload database error:", err.message);

        // Remove the uploaded Cloudinary file if DB insertion fails
        cloudinary.uploader.destroy(
          publicId,
          { resource_type: "raw" },
          (deleteErr) => {
            if (deleteErr) {
              console.error(
                "Cloudinary cleanup error:",
                deleteErr.message
              );
            }
          }
        );

        return res.status(500).json({
          success: false,
          message: "Failed to save material"
        });
      }

      res.status(201).json({
        success: true,
        message: "Material uploaded successfully!",
        material: {
          id: result.insertId,
          title,
          category,
          file_url: fileUrl,
          public_id: publicId,
          description: description || null
        }
      });
    }
  );
});

// =====================================
// DELETE MATERIAL
// =====================================

app.delete("/materials/:id", (req, res) => {
  const materialId = req.params.id;

  const selectSql = `
    SELECT public_id
    FROM materials
    WHERE id = ?
  `;

  db.query(selectSql, [materialId], (err, results) => {
    if (err) {
      console.error("Find material error:", err.message);

      return res.status(500).json({
        success: false,
        message: "Failed to find material"
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Material not found"
      });
    }

    const publicId = results[0].public_id;

    const deleteFromDB = () => {
      db.query(
        "DELETE FROM materials WHERE id = ?",
        [materialId],
        (deleteErr) => {
          if (deleteErr) {
            console.error(
              "Delete material error:",
              deleteErr.message
            );

            return res.status(500).json({
              success: false,
              message: "Failed to delete material"
            });
          }

          res.status(200).json({
            success: true,
            message: "Material deleted successfully"
          });
        }
      );
    };

    if (!publicId) {
      return deleteFromDB();
    }

    cloudinary.uploader.destroy(
      publicId,
      { resource_type: "raw" },
      (cloudinaryErr) => {
        if (cloudinaryErr) {
          console.error(
            "Cloudinary delete error:",
            cloudinaryErr.message
          );

          return res.status(500).json({
            success: false,
            message: "Failed to delete material file"
          });
        }

        deleteFromDB();
      }
    );
  });
});

// =====================================
// SUBMIT CONTACT MESSAGE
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
        console.error("Contact insert error:", err.message);

        return res.status(500).json({
          success: false,
          message: "Failed to submit contact message"
        });
      }

      res.status(201).json({
        success: true,
        message: "Contact message submitted successfully!",
        id: result.insertId
      });
    }
  );
});

// =====================================
// GET ALL CONTACT MESSAGES
// =====================================

app.get("/contact", (req, res) => {
  const sql = `
    SELECT *
    FROM contact_messages
    ORDER BY created_at DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Fetch contacts error:", err.message);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch contact messages"
      });
    }

    res.status(200).json({
      success: true,
      messages: results
    });
  });
});

// =====================================
// DELETE CONTACT MESSAGE
// =====================================

app.delete("/contact/:id", (req, res) => {
  const sql = `
    DELETE FROM contact_messages
    WHERE id = ?
  `;

  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      console.error("Delete contact error:", err.message);

      return res.status(500).json({
        success: false,
        message: "Failed to delete contact message"
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Contact message not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Contact message deleted successfully"
    });
  });
});

// =====================================
// START SERVER
// =====================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 EduVault server running on port ${PORT}`);
});
