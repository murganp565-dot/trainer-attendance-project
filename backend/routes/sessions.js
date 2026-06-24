const express = require("express");
const router = express.Router();
const { v4: uuidv4 } = require("uuid");
const { sessions, trainers } = require("../db");

// GET all sessions (with optional trainer filter)
router.get("/", (req, res) => {
  const { trainerId, status } = req.query;
  let result = [...sessions];
  if (trainerId) result = result.filter((s) => s.trainerId === trainerId);
  if (status)    result = result.filter((s) => s.status === status);

  // Enrich with trainer name
  const enriched = result.map((s) => {
    const trainer = trainers.find((t) => t.id === s.trainerId);
    return { ...s, trainerName: trainer ? trainer.name : "Unknown" };
  });
  res.json(enriched);
});

// GET single session
router.get("/:id", (req, res) => {
  const session = sessions.find((s) => s.id === req.params.id);
  if (!session) return res.status(404).json({ error: "Session not found" });
  const trainer = trainers.find((t) => t.id === session.trainerId);
  res.json({ ...session, trainerName: trainer ? trainer.name : "Unknown" });
});

// POST create session
router.post("/", (req, res) => {
  const { title, trainerId, date, time, duration, topic } = req.body;
  if (!title || !trainerId || !date || !time) {
    return res.status(400).json({ error: "title, trainerId, date, time are required" });
  }
  const newSession = {
    id: uuidv4(),
    title, trainerId, date, time,
    duration: duration || 1,
    topic: topic || "",
    status: "upcoming",
  };
  sessions.push(newSession);
  res.status(201).json(newSession);
});

// PUT update session status
router.put("/:id", (req, res) => {
  const idx = sessions.findIndex((s) => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Session not found" });
  sessions[idx] = { ...sessions[idx], ...req.body };
  res.json(sessions[idx]);
});

// DELETE session
router.delete("/:id", (req, res) => {
  const idx = sessions.findIndex((s) => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Session not found" });
  sessions.splice(idx, 1);
  res.json({ message: "Session deleted" });
});

module.exports = router;
