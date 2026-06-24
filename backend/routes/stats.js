const express = require("express");
const router = express.Router();
const { trainers, sessions, attendance, trainees } = require("../db");

// GET overall dashboard stats
router.get("/overview", (req, res) => {
  const completedSessions = sessions.filter((s) => s.status === "completed");
  const upcomingSessions  = sessions.filter((s) => s.status === "upcoming");

  const totalAttendance = attendance.length;
  const presentCount    = attendance.filter((a) => a.status === "present").length;
  const lateCount       = attendance.filter((a) => a.status === "late").length;
  const absentCount     = attendance.filter((a) => a.status === "absent").length;
  const attendanceRate  = totalAttendance > 0
    ? Math.round(((presentCount + lateCount) / totalAttendance) * 100)
    : 0;

  res.json({
    totalTrainers:        trainers.length,
    totalTrainees:        trainees.length,
    totalSessions:        sessions.length,
    completedSessions:    completedSessions.length,
    upcomingSessions:     upcomingSessions.length,
    attendanceRate,
    presentCount,
    lateCount,
    absentCount,
  });
});

// GET per-session attendance summary
router.get("/sessions", (req, res) => {
  const result = sessions.map((s) => {
    const records  = attendance.filter((a) => a.sessionId === s.id);
    const present  = records.filter((a) => a.status === "present").length;
    const late     = records.filter((a) => a.status === "late").length;
    const absent   = records.filter((a) => a.status === "absent").length;
    const total    = records.length;
    const trainer  = trainers.find((t) => t.id === s.trainerId);
    return {
      sessionId:   s.id,
      title:       s.title,
      date:        s.date,
      status:      s.status,
      trainerName: trainer ? trainer.name : "Unknown",
      present, late, absent, total,
      rate: total > 0 ? Math.round(((present + late) / total) * 100) : 0,
    };
  });
  res.json(result);
});

// GET per-trainer stats
router.get("/trainers", (req, res) => {
  const result = trainers.map((trainer) => {
    const trainerSessions  = sessions.filter((s) => s.trainerId === trainer.id);
    const sessionIds       = trainerSessions.map((s) => s.id);
    const records          = attendance.filter((a) => sessionIds.includes(a.sessionId));
    const present          = records.filter((a) => a.status === "present").length;
    const late             = records.filter((a) => a.status === "late").length;
    const total            = records.length;
    return {
      trainerId:    trainer.id,
      name:         trainer.name,
      specialty:    trainer.specialty,
      totalSessions: trainerSessions.length,
      attendanceRate: total > 0 ? Math.round(((present + late) / total) * 100) : 0,
    };
  });
  res.json(result);
});

// GET per-trainee stats
router.get("/trainees", (req, res) => {
  const completedIds = sessions.filter((s) => s.status === "completed").map((s) => s.id);
  const result = trainees.map((trainee) => {
    const records = attendance.filter((a) => a.traineeId === trainee.id && completedIds.includes(a.sessionId));
    const present = records.filter((a) => a.status === "present").length;
    const late    = records.filter((a) => a.status === "late").length;
    const absent  = records.filter((a) => a.status === "absent").length;
    const total   = records.length;
    return {
      traineeId: trainee.id,
      name:      trainee.name,
      batch:     trainee.batch,
      present, late, absent, total,
      rate: total > 0 ? Math.round(((present + late) / total) * 100) : 0,
    };
  });
  res.json(result);
});

module.exports = router;
