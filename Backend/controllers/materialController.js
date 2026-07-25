const db = require("../db");

// GET MATERIALS
const getMaterials = (req, res) => {
  db.query(
    "SELECT * FROM materials ORDER BY id DESC",
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
};

// ADD MATERIAL
const addMaterial = (req, res) => {
  const {
    title,
    category,
    description,
    file_url,
  } = req.body;

  db.query(
    `INSERT INTO materials
    (title, category, file_url, description, timestamp)
    VALUES (?, ?, ?, ?, ?)`,
    [
      title,
      category,
      file_url,
      description,
      Date.now(),
    ],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({
        success: true,
        message: "Material added successfully",
      });
    }
  );
};

// DELETE MATERIAL
const deleteMaterial = (req, res) => {
  const id = req.params.id;

  console.log("DELETE REQUEST:", id);

  db.query(
    "DELETE FROM materials WHERE id = ?",
    [id],
    (err, result) => {
      if (err) {
        console.log("MYSQL ERROR:", err);
        return res.status(500).json(err);
      }

      console.log("RESULT:", result);

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Material not found",
        });
      }

      res.json({
        success: true,
        message: "Deleted successfully",
      });
    }
  );
};

module.exports = {
  getMaterials,
  addMaterial,
  deleteMaterial,
};