const { v4: uuidv4 } = require("uuid");

// ─── TRAINERS ────────────────────────────────────────────────────────────────
const trainers = [
  { id: "t1", name: "Alice Johnson", email: "alice@training.com", specialty: "React & Frontend", avatar: "AJ" },
  { id: "t2", name: "Bob Smith",    email: "bob@training.com",   specialty: "Node.js & Backend", avatar: "BS" },
  { id: "t3", name: "Carol White",  email: "carol@training.com", specialty: "UI/UX Design",      avatar: "CW" },
  { id: "t4", name: "David Lee",    email: "david@training.com", specialty: "DevOps & Cloud",    avatar: "DL" },
];

// ─── TRAINEES ─────────────────────────────────────────────────────────────────
const trainees = [
  { id: "tr1", name: "Emma Wilson",   email: "emma@example.com",   batch: "Batch A" },
  { id: "tr2", name: "Frank Brown",   email: "frank@example.com",  batch: "Batch A" },
  { id: "tr3", name: "Grace Davis",   email: "grace@example.com",  batch: "Batch B" },
  { id: "tr4", name: "Henry Martin",  email: "henry@example.com",  batch: "Batch B" },
  { id: "tr5", name: "Isla Thompson", email: "isla@example.com",   batch: "Batch A" },
  { id: "tr6", name: "Jack Harris",   email: "jack@example.com",   batch: "Batch C" },
  { id: "tr7", name: "Karen Clark",   email: "karen@example.com",  batch: "Batch C" },
  { id: "tr8", name: "Liam Lewis",    email: "liam@example.com",   batch: "Batch B" },
];

// ─── SESSIONS ─────────────────────────────────────────────────────────────────
const sessions = [
  { id: "s1", title: "React Fundamentals",   trainerId: "t1", date: "2026-06-10", time: "09:00", duration: 2, status: "completed", topic: "Components & Props" },
  { id: "s2", title: "Advanced React Hooks", trainerId: "t1", date: "2026-06-13", time: "10:00", duration: 2, status: "completed", topic: "useEffect, useMemo" },
  { id: "s3", title: "Node.js Basics",       trainerId: "t2", date: "2026-06-11", time: "11:00", duration: 3, status: "completed", topic: "Express & REST APIs" },
  { id: "s4", title: "Database Design",      trainerId: "t2", date: "2026-06-14", time: "14:00", duration: 2, status: "completed", topic: "SQL vs NoSQL" },
  { id: "s5", title: "Figma Workshop",       trainerId: "t3", date: "2026-06-12", time: "10:00", duration: 3, status: "completed", topic: "Wireframing & Prototyping" },
  { id: "s6", title: "Docker & Containers",  trainerId: "t4", date: "2026-06-15", time: "09:00", duration: 2, status: "completed", topic: "Docker Compose" },
  { id: "s7", title: "React State Mgmt",     trainerId: "t1", date: "2026-06-17", time: "09:00", duration: 2, status: "upcoming",  topic: "Redux & Zustand" },
  { id: "s8", title: "API Integration",      trainerId: "t2", date: "2026-06-18", time: "11:00", duration: 2, status: "upcoming",  topic: "REST & GraphQL" },
  { id: "s9", title: "UX Research Methods",  trainerId: "t3", date: "2026-06-19", time: "10:00", duration: 2, status: "upcoming",  topic: "User Testing" },
  { id: "s10",title: "CI/CD Pipelines",      trainerId: "t4", date: "2026-06-20", time: "14:00", duration: 2, status: "upcoming",  topic: "GitHub Actions" },
];

// ─── ATTENDANCE ───────────────────────────────────────────────────────────────
const attendance = [
  // Session s1
  { id: uuidv4(), sessionId: "s1", traineeId: "tr1", status: "present",  markedAt: "2026-06-10T09:05:00" },
  { id: uuidv4(), sessionId: "s1", traineeId: "tr2", status: "present",  markedAt: "2026-06-10T09:03:00" },
  { id: uuidv4(), sessionId: "s1", traineeId: "tr3", status: "absent",   markedAt: "2026-06-10T09:00:00" },
  { id: uuidv4(), sessionId: "s1", traineeId: "tr4", status: "present",  markedAt: "2026-06-10T09:10:00" },
  { id: uuidv4(), sessionId: "s1", traineeId: "tr5", status: "late",     markedAt: "2026-06-10T09:30:00" },
  { id: uuidv4(), sessionId: "s1", traineeId: "tr6", status: "present",  markedAt: "2026-06-10T09:02:00" },
  { id: uuidv4(), sessionId: "s1", traineeId: "tr7", status: "present",  markedAt: "2026-06-10T09:01:00" },
  { id: uuidv4(), sessionId: "s1", traineeId: "tr8", status: "absent",   markedAt: "2026-06-10T09:00:00" },
  // Session s2
  { id: uuidv4(), sessionId: "s2", traineeId: "tr1", status: "present",  markedAt: "2026-06-13T10:02:00" },
  { id: uuidv4(), sessionId: "s2", traineeId: "tr2", status: "absent",   markedAt: "2026-06-13T10:00:00" },
  { id: uuidv4(), sessionId: "s2", traineeId: "tr3", status: "present",  markedAt: "2026-06-13T10:01:00" },
  { id: uuidv4(), sessionId: "s2", traineeId: "tr4", status: "present",  markedAt: "2026-06-13T10:05:00" },
  { id: uuidv4(), sessionId: "s2", traineeId: "tr5", status: "present",  markedAt: "2026-06-13T10:00:00" },
  { id: uuidv4(), sessionId: "s2", traineeId: "tr6", status: "late",     markedAt: "2026-06-13T10:35:00" },
  { id: uuidv4(), sessionId: "s2", traineeId: "tr7", status: "present",  markedAt: "2026-06-13T10:03:00" },
  { id: uuidv4(), sessionId: "s2", traineeId: "tr8", status: "present",  markedAt: "2026-06-13T10:04:00" },
  // Session s3
  { id: uuidv4(), sessionId: "s3", traineeId: "tr1", status: "absent",   markedAt: "2026-06-11T11:00:00" },
  { id: uuidv4(), sessionId: "s3", traineeId: "tr2", status: "present",  markedAt: "2026-06-11T11:02:00" },
  { id: uuidv4(), sessionId: "s3", traineeId: "tr3", status: "present",  markedAt: "2026-06-11T11:01:00" },
  { id: uuidv4(), sessionId: "s3", traineeId: "tr4", status: "present",  markedAt: "2026-06-11T11:03:00" },
  { id: uuidv4(), sessionId: "s3", traineeId: "tr5", status: "late",     markedAt: "2026-06-11T11:25:00" },
  { id: uuidv4(), sessionId: "s3", traineeId: "tr6", status: "present",  markedAt: "2026-06-11T11:00:00" },
  { id: uuidv4(), sessionId: "s3", traineeId: "tr7", status: "absent",   markedAt: "2026-06-11T11:00:00" },
  { id: uuidv4(), sessionId: "s3", traineeId: "tr8", status: "present",  markedAt: "2026-06-11T11:04:00" },
  // Session s4, s5, s6
  { id: uuidv4(), sessionId: "s4", traineeId: "tr1", status: "present",  markedAt: "2026-06-14T14:01:00" },
  { id: uuidv4(), sessionId: "s4", traineeId: "tr2", status: "present",  markedAt: "2026-06-14T14:02:00" },
  { id: uuidv4(), sessionId: "s4", traineeId: "tr3", status: "late",     markedAt: "2026-06-14T14:20:00" },
  { id: uuidv4(), sessionId: "s4", traineeId: "tr4", status: "absent",   markedAt: "2026-06-14T14:00:00" },
  { id: uuidv4(), sessionId: "s4", traineeId: "tr5", status: "present",  markedAt: "2026-06-14T14:03:00" },
  { id: uuidv4(), sessionId: "s4", traineeId: "tr6", status: "present",  markedAt: "2026-06-14T14:01:00" },
  { id: uuidv4(), sessionId: "s4", traineeId: "tr7", status: "present",  markedAt: "2026-06-14T14:00:00" },
  { id: uuidv4(), sessionId: "s4", traineeId: "tr8", status: "present",  markedAt: "2026-06-14T14:02:00" },
  { id: uuidv4(), sessionId: "s5", traineeId: "tr1", status: "present",  markedAt: "2026-06-12T10:00:00" },
  { id: uuidv4(), sessionId: "s5", traineeId: "tr2", status: "present",  markedAt: "2026-06-12T10:01:00" },
  { id: uuidv4(), sessionId: "s5", traineeId: "tr3", status: "present",  markedAt: "2026-06-12T10:02:00" },
  { id: uuidv4(), sessionId: "s5", traineeId: "tr4", status: "present",  markedAt: "2026-06-12T10:00:00" },
  { id: uuidv4(), sessionId: "s5", traineeId: "tr5", status: "absent",   markedAt: "2026-06-12T10:00:00" },
  { id: uuidv4(), sessionId: "s5", traineeId: "tr6", status: "late",     markedAt: "2026-06-12T10:40:00" },
  { id: uuidv4(), sessionId: "s5", traineeId: "tr7", status: "present",  markedAt: "2026-06-12T10:01:00" },
  { id: uuidv4(), sessionId: "s5", traineeId: "tr8", status: "present",  markedAt: "2026-06-12T10:03:00" },
  { id: uuidv4(), sessionId: "s6", traineeId: "tr1", status: "present",  markedAt: "2026-06-15T09:00:00" },
  { id: uuidv4(), sessionId: "s6", traineeId: "tr2", status: "late",     markedAt: "2026-06-15T09:22:00" },
  { id: uuidv4(), sessionId: "s6", traineeId: "tr3", status: "present",  markedAt: "2026-06-15T09:01:00" },
  { id: uuidv4(), sessionId: "s6", traineeId: "tr4", status: "present",  markedAt: "2026-06-15T09:02:00" },
  { id: uuidv4(), sessionId: "s6", traineeId: "tr5", status: "present",  markedAt: "2026-06-15T09:00:00" },
  { id: uuidv4(), sessionId: "s6", traineeId: "tr6", status: "absent",   markedAt: "2026-06-15T09:00:00" },
  { id: uuidv4(), sessionId: "s6", traineeId: "tr7", status: "present",  markedAt: "2026-06-15T09:03:00" },
  { id: uuidv4(), sessionId: "s6", traineeId: "tr8", status: "present",  markedAt: "2026-06-15T09:01:00" },
];

module.exports = { trainers, trainees, sessions, attendance };
