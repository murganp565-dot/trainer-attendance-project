import React, { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import Badge from "../components/Badge";
import * as api from "../api";

export default function Sessions({ onSelectSession }) {
  const { sessions, trainers, loading, fetchAll } = useApp();
  const [filter, setFilter]     = useState("all");
  const [search, setSearch]     = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]         = useState({ title: "", trainerId: "", date: "", time: "", duration: 2, topic: "" });
  const [saving, setSaving]     = useState(false);
  const [msg, setMsg]           = useState("");

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const filtered = sessions.filter((s) => {
    const matchStatus = filter === "all" || s.status === filter;
    const matchSearch = s.title.toLowerCase().includes(search.toLowerCase()) ||
                        (s.trainerName || "").toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  async function handleCreate(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api.createSession(form);
      setMsg("Session created!");
      setShowForm(false);
      setForm({ title: "", trainerId: "", date: "", time: "", duration: 2, topic: "" });
      fetchAll();
    } catch (err) {
      setMsg("Error: " + err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this session?")) return;
    await api.deleteSession(id);
    fetchAll();
  }

  return (
    <div style={{ padding: "28px 32px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: "#1e1b4b" }}>Sessions</h2>
          <p style={{ margin: "4px 0 0", color: "#6b7280", fontSize: 14 }}>Manage and track training sessions.</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} style={primaryBtn}>
          {showForm ? "✕ Cancel" : "+ New Session"}
        </button>
      </div>

      {msg && <div style={{ marginBottom: 14, padding: "10px 16px", background: "#d1fae5", color: "#065f46", borderRadius: 8, fontSize: 14 }}>{msg}</div>}

      {/* Create form */}
      {showForm && (
        <div style={{ background: "#fff", borderRadius: 14, padding: 24, marginBottom: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.1)" }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 16 }}>Create New Session</h3>
          <form onSubmit={handleCreate}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <Field label="Title">
                <input style={input} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required placeholder="e.g. React Hooks Deep Dive" />
              </Field>
              <Field label="Trainer">
                <select style={input} value={form.trainerId} onChange={(e) => setForm({ ...form, trainerId: e.target.value })} required>
                  <option value="">Select trainer…</option>
                  {trainers.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
              </Field>
              <Field label="Date">
                <input type="date" style={input} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
              </Field>
              <Field label="Time">
                <input type="time" style={input} value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} required />
              </Field>
              <Field label="Duration (hrs)">
                <input type="number" style={input} value={form.duration} min={1} max={8} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
              </Field>
              <Field label="Topic">
                <input style={input} value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} placeholder="e.g. useState & useEffect" />
              </Field>
            </div>
            <button type="submit" disabled={saving} style={{ ...primaryBtn, marginTop: 16 }}>
              {saving ? "Saving…" : "Create Session"}
            </button>
          </form>
        </div>
      )}

      {/* Filters */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16, alignItems: "center", flexWrap: "wrap" }}>
        <input
          placeholder="🔍 Search sessions or trainer…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ ...input, flex: 1, minWidth: 200, maxWidth: 320 }}
        />
        {["all", "completed", "upcoming"].map((s) => (
          <button key={s} onClick={() => setFilter(s)} style={{
            padding: "8px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 13,
            background: filter === s ? "#4f46e5" : "#f3f4f6",
            color: filter === s ? "#fff" : "#374151",
          }}>
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      {/* Table */}
      {loading ? <div style={{ padding: 40, textAlign: "center", color: "#6b7280" }}>Loading…</div> : (
        <div style={{ background: "#fff", borderRadius: 14, boxShadow: "0 1px 4px rgba(0,0,0,0.08)", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#fafafa" }}>
                {["Title", "Trainer", "Topic", "Date", "Time", "Status", "Actions"].map((h) => (
                  <th key={h} style={th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={7} style={{ textAlign: "center", padding: 32, color: "#9ca3af" }}>No sessions found.</td></tr>
              ) : filtered.map((s) => (
                <tr key={s.id} style={{ borderTop: "1px solid #f3f4f6" }}>
                  <td style={{ ...td, fontWeight: 600 }}>{s.title}</td>
                  <td style={td}>{s.trainerName}</td>
                  <td style={{ ...td, color: "#6b7280" }}>{s.topic}</td>
                  <td style={td}>{s.date}</td>
                  <td style={td}>{s.time}</td>
                  <td style={td}><Badge status={s.status} /></td>
                  <td style={td}>
                    {s.status === "completed" && (
                      <button onClick={() => onSelectSession(s)} style={ghostBtn}>View Attendance</button>
                    )}
                    <button onClick={() => handleDelete(s.id)} style={{ ...ghostBtn, color: "#dc2626", marginLeft: 4 }}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>{label}</label>
      {children}
    </div>
  );
}

const input = { width: "100%", padding: "9px 12px", borderRadius: 8, border: "1.5px solid #e5e7eb", fontSize: 14, boxSizing: "border-box", outline: "none" };
const primaryBtn = { background: "#4f46e5", color: "#fff", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, fontSize: 14, cursor: "pointer" };
const ghostBtn = { background: "none", border: "1px solid #e5e7eb", borderRadius: 6, padding: "5px 12px", fontSize: 12, color: "#4f46e5", cursor: "pointer", fontWeight: 600 };
const th = { padding: "12px 20px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#6b7280", textTransform: "uppercase" };
const td = { padding: "14px 20px", fontSize: 14, color: "#374151" };
