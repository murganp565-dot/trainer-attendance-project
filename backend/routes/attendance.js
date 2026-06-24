const express = require("express");
const router = express.Router();
const { v4: uuidv4 } = require("uuid");
const { attendance, trainees } = require("../db");

// GET attendance for a session
router.get("/session/:sessionId", (req, res) => {
  const records = attendance.filter((a) => a.sessionId === req.params.sessionId);
  const enriched = records.map((a) => {
    const trainee = trainees.find((t) => t.id === a.traineeId);
    return { ...a, traineeName: trainee ? trainee.name : "Unknown", batch: trainee ? trainee.batch : "" };
  });
  res.json(enriched);
});

// GET attendance for a trainee
router.get("/trainee/:traineeId", (req, res) => {
  const records = attendance.filter((a) => a.traineeId === req.params.traineeId);
  res.json(records);
});

// GET all trainees list
router.get("/trainees", (req, res) => {
  res.json(trainees);
});

// POST mark attendance (single)
router.post("/mark", (req, res) => {
  const { sessionId, traineeId, status } = req.body;
  if (!sessionId || !traineeId || !status) {
    return res.status(400).json({ error: "sessionId, traineeId, status are required" });
  }
  const validStatuses = ["present", "absent", "late"];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: `status must be one of: ${validStatuses.join(", ")}` });
  }

  // Update if exists, otherwise insert
  const idx = attendance.findIndex((a) => a.sessionId === sessionId && a.traineeId === traineeId);
  if (idx !== -1) {
    attendance[idx] = { ...attendance[idx], status, markedAt: new Date().toISOString() };
    return res.json(attendance[idx]);
  }
  const record = { id: uuidv4(), sessionId, traineeId, status, markedAt: new Date().toISOString() };
  attendance.push(record);
  res.status(201).json(record);
});

// POST bulk mark attendance
router.post("/bulk", (req, res) => {
  const { sessionId, records } = req.body;
  if (!sessionId || !Array.isArray(records)) {
    return res.status(400).json({ error: "sessionId and records[] are required" });
  }
  const results = [];
  for (const r of records) {
    const { traineeId, status } = r;
    const idx = attendance.findIndex((a) => a.sessionId === sessionId && a.traineeId === traineeId);
    if (idx !== -1) {
      attendance[idx] = { ...attendance[idx], status, markedAt: new Date().toISOString() };
      results.push(attendance[idx]);
    } else {
      const record = { id: uuidv4(), sessionId, traineeId, status, markedAt: new Date().toISOString() };
      attendance.push(record);
      results.push(record);
    }
  }
  res.json({ marked: results.length, records: results });
});

module.exports = router;
