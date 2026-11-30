
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const bcrypt = require("bcryptjs");
const { CloudinaryStorage } = require("multer-storage-cloudinary");

const db = require("./db");
const cloudinary = require("./config/cloudinary");

const app = express();

// =====================================
// MIDDLEWARE
// =====================================

app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// =====================================
// CLOUDINARY + MULTER CONFIGURATION
// =====================================

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "EduVault",
    resource_type: "auto",
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 25 * 1024 * 1024,
  },
});

const getResourceType = (fileUrl) => {
  if (fileUrl && fileUrl.includes("/raw/upload/")) {
    return "raw";
  }

  if (fileUrl && fileUrl.includes("/video/upload/")) {
    return "video";
  }

  return "image";
};

// =====================================
// HOME ROUTE
// =====================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "EduVault backend is running!",
  });
});

// =====================================
// STUDENT REGISTRATION
// =====================================

app.post("/student/register", async (req, res) => {
  try {
    const {
      name,
      rollNo,
      email,
      password,
      branch,
      year,
    } = req.body;

    if (
      !name?.trim() ||
      !rollNo?.trim() ||
      !email?.trim() ||
      !password ||
      !branch?.trim() ||
      !year?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all registration fields",
      });
    }

    const studentName = name.trim();
    const studentRollNo = rollNo.trim().toUpperCase();
    const studentEmail = email.trim().toLowerCase();
    const studentBranch = branch.trim();
    const studentYear = year.trim();

    if (studentName.length < 2 || studentName.length > 150) {
      return res.status(400).json({
        success: false,
        message: "Name must contain 2 to 150 characters",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(studentEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters",
      });
    }

    if (Buffer.byteLength(password, "utf8") > 72) {
      return res.status(400).json({
        success: false,
        message: "Password is too long",
      });
    }

    const allowedYears = [
      "1st Year",
      "2nd Year",
      "3rd Year",
      "4th Year",
    ];

    if (!allowedYears.includes(studentYear)) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid year",
      });
    }

    const [existing] = await db.promise().execute(
      `SELECT id FROM students
       WHERE roll_no = ? OR email = ?`,
      [studentRollNo, studentEmail]
    );

    if (existing.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Roll number or email is already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const [result] = await db.promise().execute(
      `INSERT INTO students
       (name, roll_no, email, password, branch, year)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        studentName,
        studentRollNo,
        studentEmail,
        hashedPassword,
        studentBranch,
        studentYear,
      ]
    );

    return res.status(201).json({
      success: true,
      message: "Registration successful! Please log in.",
      student: {
        id: result.insertId,
        name: studentName,
        rollNo: studentRollNo,
        email: studentEmail,
        branch: studentBranch,
        year: studentYear,
      },
    });
  } catch (error) {
    console.error("Student registration error:", error);

    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "Roll number or email is already registered",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Registration failed. Please try again.",
    });
  }
});

// =====================================
// STUDENT LOGIN
// =====================================

app.post("/student/login", async (req, res) => {
  try {
    const { rollNo, password } = req.body;

    if (!rollNo?.trim() || !password) {
      return res.status(400).json({
        success: false,
        message: "Roll number and password are required",
      });
    }

    const studentRollNo = rollNo.trim().toUpperCase();

    const [results] = await db.promise().execute(
      `SELECT id, name, roll_no, email, password, branch, year
       FROM students
       WHERE roll_no = ?`,
      [studentRollNo]
    );

    if (results.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid Roll Number or Password",
      });
    }

    const student = results[0];

    const passwordMatch = await bcrypt.compare(
      password,
      student.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Roll Number or Password",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Login successful!",
      student: {
        id: student.id,
        name: student.name,
        rollNo: student.roll_no,
        email: student.email,
        branch: student.branch || "",
        year: student.year || "",
      },
    });
  } catch (error) {
    console.error("Student login error details:", error);

    return res.status(500).json({
      success: false,
      message: "Login failed. Please try again.",
    });
  }
});

// =====================================
// GET ALL MATERIALS
// =====================================

app.get("/materials", (req, res) => {
  const sql = `
    SELECT id, title, category, file_url, public_id,
           description, timestamp
    FROM materials
    ORDER BY timestamp DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Fetch materials error:", err.message);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch materials",
      });
    }

    return res.status(200).json({
      success: true,
      materials: results,
    });
  });
});

// =====================================
// UPLOAD MATERIAL
// =====================================

app.post("/upload", (req, res) => {
  upload.single("file")(req, res, (uploadError) => {
    if (uploadError) {
      console.error("File upload error:", uploadError.message);

      if (uploadError instanceof multer.MulterError) {
        if (uploadError.code === "LIMIT_FILE_SIZE") {
          return res.status(400).json({
            success: false,
            message: "File is too large. Maximum allowed size is 25 MB.",
          });
        }

        return res.status(400).json({
          success: false,
          message: uploadError.message,
        });
      }

      return res.status(502).json({
        success: false,
        message: "Cloudinary upload failed. Please try again.",
      });
    }

    const { title, category, description } = req.body;

    if (!title || !category || !req.file) {
      return res.status(400).json({
        success: false,
        message: "Title, category and file are required",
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
        description || null,
      ],
      (err, result) => {
        if (err) {
          console.error("Upload database error:", err.message);

          const resourceType = getResourceType(fileUrl);

          cloudinary.uploader
            .destroy(publicId, {
              resource_type: resourceType,
            })
            .catch((deleteError) => {
              console.error(
                "Cloudinary cleanup error:",
                deleteError.message
              );
            });

          return res.status(500).json({
            success: false,
            message: "File uploaded, but saving its details failed.",
          });
        }

        return res.status(201).json({
          success: true,
          message: "Material uploaded successfully!",
          material: {
            id: result.insertId,
            title,
            category,
            file_url: fileUrl,
            public_id: publicId,
            description: description || null,
          },
        });
      }
    );
  });
});

// =====================================
// DELETE MATERIAL
// =====================================

app.delete("/materials/:id", (req, res) => {
  const materialId = req.params.id;

  const selectSql = `
    SELECT public_id, file_url
    FROM materials
    WHERE id = ?
  `;

  db.query(selectSql, [materialId], (selectError, results) => {
    if (selectError) {
      console.error("Find material error:", selectError.message);

      return res.status(500).json({
        success: false,
        message: "Failed to find material",
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Material not found",
      });
    }

    const material = results[0];

    const deleteFromDatabase = () => {
      const deleteSql = "DELETE FROM materials WHERE id = ?";

      db.query(deleteSql, [materialId], (deleteError) => {
        if (deleteError) {
          console.error("Delete material error:", deleteError.message);

          return res.status(500).json({
            success: false,
            message: "Failed to delete material from database",
          });
        }

        return res.status(200).json({
          success: true,
          message: "Material deleted successfully!",
        });
      });
    };

    if (!material.public_id) {
      return deleteFromDatabase();
    }

    const resourceType = getResourceType(material.file_url);

    cloudinary.uploader
      .destroy(material.public_id, {
        resource_type: resourceType,
      })
      .then(() => {
        deleteFromDatabase();
      })
      .catch((cloudinaryError) => {
        console.error(
          "Cloudinary delete error:",
          cloudinaryError.message
        );

        return res.status(500).json({
          success: false,
          message: "Could not delete the file from Cloudinary",
        });
      });
  });
});

// =====================================
// CONTACT - SAVE MESSAGE
// =====================================

app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "Name, email and message are required",
    });
  }

  const sql = `
    INSERT INTO contact_messages (name, email, message)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      console.error("Contact save error:", err.message);

      return res.status(500).json({
        success: false,
        message: "Failed to save contact message",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Message submitted successfully!",
      id: result.insertId,
    });
  });
});

// =====================================
// CONTACT - GET ALL MESSAGES
// =====================================

app.get("/contact", (req, res) => {
  const sql = `
    SELECT * FROM contact_messages
    ORDER BY created_at DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Fetch contact messages error:", err.message);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch contact messages",
      });
    }

    return res.status(200).json({
      success: true,
      messages: results,
    });
  });
});

// =====================================
// CONTACT - DELETE MESSAGE
// =====================================

app.delete("/contact/:id", (req, res) => {
  const sql = "DELETE FROM contact_messages WHERE id = ?";

  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      console.error("Delete contact message error:", err.message);

      return res.status(500).json({
        success: false,
        message: "Failed to delete contact message",
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Contact message not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Contact message deleted successfully!",
    });
  });
});

// =====================================
// SERVER
// =====================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 EduVault server running on port ${PORT}`);
});
