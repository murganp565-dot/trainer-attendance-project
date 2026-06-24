const BASE = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Unknown error" }));
    throw new Error(err.error || `HTTP ${res.status}`);
  }
  return res.json();
}

// Trainers
export const getTrainers     = ()     => request("/trainers");
export const getTrainer      = (id)   => request(`/trainers/${id}`);

// Sessions
export const getSessions     = (params = {}) => {
  const q = new URLSearchParams(params).toString();
  return request(`/sessions${q ? "?" + q : ""}`);
};
export const createSession   = (data) => request("/sessions", { method: "POST", body: JSON.stringify(data) });
export const updateSession   = (id, data) => request(`/sessions/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteSession   = (id)   => request(`/sessions/${id}`, { method: "DELETE" });

// Attendance
export const getSessionAttendance = (sessionId) => request(`/attendance/session/${sessionId}`);
export const getTrainees     = ()     => request("/attendance/trainees");
export const markAttendance  = (data) => request("/attendance/mark",  { method: "POST", body: JSON.stringify(data) });
export const bulkMarkAttendance = (data) => request("/attendance/bulk", { method: "POST", body: JSON.stringify(data) });

// Stats
export const getOverviewStats  = () => request("/stats/overview");
export const getSessionStats   = () => request("/stats/sessions");
export const getTrainerStats   = () => request("/stats/trainers");
export const getTraineeStats   = () => request("/stats/trainees");
