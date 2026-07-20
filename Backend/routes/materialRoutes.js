const express = require("express");
const router = express.Router();

const {
  getMaterials,
  addMaterial,
  deleteMaterial
} = require("../controllers/materialController");

// ================= GET ALL MATERIALS =================
router.get("/", getMaterials);

// ================= ADD MATERIAL =================
router.post("/", addMaterial);

// ================= DELETE MATERIAL =================
router.delete("/:id", deleteMaterial);

module.exports = router;