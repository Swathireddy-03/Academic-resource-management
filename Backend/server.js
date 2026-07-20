const db = require("./db");
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const materialRoutes = require("./routes/materialRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend Working Successfully");
});

/* ---------------- MATERIALS ---------------- */
app.use("/materials", materialRoutes);

/* ---------------- UPLOADS ---------------- */
app.use("/uploads", express.static("uploads"));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

app.post("/upload", upload.single("file"), (req, res) => {
  res.json({
    message: "File uploaded successfully",
    file: req.file,
  });
});

/* ---------------- CONTACT ---------------- */

app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  db.query(
    "INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)",
    [name, email, message],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({
        success: true,
        message: "Message saved successfully",
      });
    }
  );
});

app.get("/contact", (req, res) => {
  db.query(
    "SELECT * FROM contact_messages ORDER BY id DESC",
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
});

app.delete("/contact/:id", (req, res) => {
  db.query(
    "DELETE FROM contact_messages WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        success: true,
        message: "Deleted successfully",
      });
    }
  );
});
/* ---------------- SERVER ---------------- */

app.listen(5000, () => {
  console.log("Server running on port 5000");
});