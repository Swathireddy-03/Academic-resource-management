const db = require("../db");

// GET
const getMaterials = (req, res) => {
  db.query("SELECT * FROM materials", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// ADD
const addMaterial = (req, res) => {
  const { title, category, description, file_url } = req.body;

  const timestamp = new Date().toLocaleString();

  const sql =
    "INSERT INTO materials (title, category, file_url, description, timestamp) VALUES (?, ?, ?, ?, ?)";

  db.query(
    sql,
    [title, category, file_url, description, timestamp],
    (err, result) => {
      if (err) {
        console.log("MYSQL ERROR:", err);
        return res.status(500).json(err);
      }

      res.json({
        success: true,
        message: "Inserted successfully",
      });
    }
  );
};// DELETE
const deleteMaterial = (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM materials WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({
      success: true,
      message: "Deleted successfully",
    });
  });
};

module.exports = { getMaterials, addMaterial, deleteMaterial };