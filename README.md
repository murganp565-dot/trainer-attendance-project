# 🎓 TrainTrack – Trainer Session Attendance Dashboard

A full-stack React + Node.js/Express attendance tracking system for training sessions.

---

## 📁 Project Structure

```
attendance-dashboard/
├── backend/          ← Express REST API
│   ├── server.js
│   ├── db.js         ← In-memory data store (seed data)
│   ├── routes/
│   │   ├── trainers.js
│   │   ├── sessions.js
│   │   ├── attendance.js
│   │   └── stats.js
│   ├── .env
│   └── package.json
│
└── frontend/         ← React app
    ├── src/
    │   ├── api/index.js        ← API service layer
    │   ├── context/AppContext.js
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── StatCard.js
    │   │   └── Badge.js
    │   ├── pages/
    │   │   ├── Dashboard.js    ← Overview + charts
    │   │   ├── Sessions.js     ← CRUD sessions
    │   │   ├── Attendance.js   ← Mark attendance
    │   │   └── Reports.js      ← Analytics
    │   ├── App.js
    │   └── index.js
    ├── public/index.html
    ├── .env
    └── package.json
```

---

## 🚀 Setup & Run

### Prerequisites
- Node.js v18+
- npm v9+

### 1. Backend

```bash
cd attendance-dashboard/backend
npm install
npm run dev          # runs on http://localhost:5000
```

### 2. Frontend (new terminal)

```bash
cd attendance-dashboard/frontend
npm install
npm start            # runs on http://localhost:3000
```

Open **http://localhost:3000** in your browser.

---

## 🔌 API Endpoints

| Method | Endpoint                          | Description                  |
|--------|-----------------------------------|------------------------------|
| GET    | /api/health                       | Health check                 |
| GET    | /api/trainers                     | All trainers                 |
| GET    | /api/sessions                     | All sessions (filter by ?trainerId=&status=) |
| POST   | /api/sessions                     | Create session               |
| PUT    | /api/sessions/:id                 | Update session               |
| DELETE | /api/sessions/:id                 | Delete session               |
| GET    | /api/attendance/session/:id       | Attendance for a session     |
| GET    | /api/attendance/trainees          | All trainees                 |
| POST   | /api/attendance/mark              | Mark single attendance       |
| POST   | /api/attendance/bulk              | Bulk mark attendance         |
| GET    | /api/stats/overview               | Dashboard overview stats     |
| GET    | /api/stats/sessions               | Per-session stats            |
| GET    | /api/stats/trainers               | Per-trainer stats            |
| GET    | /api/stats/trainees               | Per-trainee stats            |

---

## ✨ Features

- **Dashboard** – KPI cards, bar chart by session, pie chart of attendance split, trainer performance table
- **Sessions** – List, filter, search, create, and delete sessions
- **Attendance** – Mark present / late / absent per trainee per session; bulk save
- **Reports** – Trainee & session attendance analytics with charts and tables

---

## 🛠 Tech Stack

| Layer    | Technology              |
|----------|-------------------------|
| Frontend | React 18, Recharts      |
| Backend  | Node.js, Express 4      |
| Storage  | In-memory (swap with MongoDB/PostgreSQL) |
| Styling  | Plain CSS-in-JS         |
