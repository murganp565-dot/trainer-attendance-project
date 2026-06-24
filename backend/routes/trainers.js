const express = require("express");
const router = express.Router();
const { trainers } = require("../db");

// GET all trainers
router.get("/", (req, res) => {
  res.json(trainers);
});

// GET single trainer
router.get("/:id", (req, res) => {
  const trainer = trainers.find((t) => t.id === req.params.id);
  if (!trainer) return res.status(404).json({ error: "Trainer not found" });
  res.json(trainer);
});

module.exports = router;
