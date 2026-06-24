import React, { useEffect, useState, useCallback } from "react";
import { useApp } from "../context/AppContext";
import Badge from "../components/Badge";
import * as api from "../api";

export default function Attendance({ selectedSession, onBack }) {
  const { sessions, trainees } = useApp();
  const [session, setSession]   = useState(selectedSession || null);
  const [records, setRecords]   = useState([]);
  const [draft, setDraft]       = useState({});
  const [saving, setSaving]     = useState(false);
  const [msg, setMsg]           = useState("");

  const completedSessions = sessions.filter((s) => s.status === "completed");

  const loadAttendance = useCallback(async (sess) => {
    if (!sess) return;
    const data = await api.getSessionAttendance(sess.id);
    setRecords(data);
    // Build draft map
    const d = {};
    data.forEach((r) => { d[r.traineeId] = r.status; });
    // Default unrecorded trainees to "present"
    trainees.forEach((t) => { if (!d[t.id]) d[t.id] = "present"; });
    setDraft(d);
  }, [trainees]);

  useEffect(() => {
    if (session) loadAttendance(session);
  }, [session, loadAttendance]);

  async function handleSave() {
    setSaving(true);
    setMsg("");
    try {
      const recs = Object.entries(draft).map(([traineeId, status]) => ({ traineeId, status }));
      await api.bulkMarkAttendance({ sessionId: session.id, records: recs });
      setMsg("✅ Attendance saved!");
      await loadAttendance(session);
    } catch (e) {
      setMsg("⚠️ " + e.message);
    } finally {
      setSaving(false);
    }
  }

  const countBy = (status) => Object.values(draft).filter((s) => s === status).length;

  return (
    <div style={{ padding: "28px 32px", maxWidth: 900, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        {onBack && <button onClick={onBack} style={ghostBtn}>← Back</button>}
        <div>
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 700, color: "#1e1b4b" }}>Mark Attendance</h2>
          <p style={{ margin: "4px 0 0", color: "#6b7280", fontSize: 14 }}>Select a session and mark trainee attendance.</p>
        </div>
      </div>

      {/* Session selector */}
      {!selectedSession && (
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontWeight: 600, fontSize: 13, color: "#374151", display: "block", marginBottom: 6 }}>Select Session</label>
          <select
            style={input}
            value={session?.id || ""}
            onChange={(e) => {
              const s = sessions.find((x) => x.id === e.target.value);
              setSession(s || null);
              setMsg("");
            }}
          >
            <option value="">— pick a completed session —</option>
            {completedSessions.map((s) => (
              <option key={s.id} value={s.id}>{s.date} · {s.title} ({s.trainerName})</option>
            ))}
          </select>
        </div>
      )}

      {session && (
        <>
          {/* Session info card */}
          <div style={{ background: "#ede9fe", borderRadius: 12, padding: "14px 20px", marginBottom: 20, display: "flex", gap: 24, flexWrap: "wrap" }}>
            <Info label="Session" value={session.title} />
            <Info label="Trainer" value={session.trainerName} />
            <Info label="Date" value={session.date} />
            <Info label="Topic" value={session.topic} />
          </div>

          {/* Summary chips */}
          <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
            <Chip label="Present" count={countBy("present")} color="#059669" />
            <Chip label="Late"    count={countBy("late")}    color="#d97706" />
            <Chip label="Absent"  count={countBy("absent")}  color="#dc2626" />
          </div>

          {msg && <div style={{ marginBottom: 14, padding: "10px 16px", background: "#d1fae5", color: "#065f46", borderRadius: 8, fontSize: 14 }}>{msg}</div>}

          {/* Attendance table */}
          <div style={{ background: "#fff", borderRadius: 14, boxShadow: "0 1px 4px rgba(0,0,0,0.08)", overflow: "hidden", marginBottom: 20 }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#fafafa" }}>
                  {["Trainee", "Batch", "Status"].map((h) => <th key={h} style={th}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {trainees.map((t) => (
                  <tr key={t.id} style={{ borderTop: "1px solid #f3f4f6" }}>
                    <td style={{ ...td, fontWeight: 600 }}>{t.name}</td>
                    <td style={td}>{t.batch}</td>
                    <td style={td}>
                      <div style={{ display: "flex", gap: 8 }}>
                        {["present", "late", "absent"].map((status) => (
                          <label key={status} style={{
                            display: "flex", alignItems: "center", gap: 5, cursor: "pointer",
                            padding: "5px 12px", borderRadius: 20, fontSize: 13, fontWeight: 600,
                            background: draft[t.id] === status ? statusColor(status) : "#f3f4f6",
                            color: draft[t.id] === status ? "#fff" : "#374151",
                            transition: "all 0.15s",
                          }}>
                            <input
                              type="radio" name={`att-${t.id}`} value={status}
                              checked={draft[t.id] === status}
                              onChange={() => setDraft({ ...draft, [t.id]: status })}
                              style={{ display: "none" }}
                            />
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                          </label>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button onClick={handleSave} disabled={saving} style={primaryBtn}>
            {saving ? "Saving…" : "💾 Save Attendance"}
          </button>
        </>
      )}
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div>
      <div style={{ fontSize: 11, fontWeight: 600, color: "#7c3aed", textTransform: "uppercase" }}>{label}</div>
      <div style={{ fontSize: 14, fontWeight: 700, color: "#1e1b4b" }}>{value}</div>
    </div>
  );
}

function Chip({ label, count, color }) {
  return (
    <div style={{ background: color + "18", color, padding: "6px 14px", borderRadius: 20, fontSize: 13, fontWeight: 700 }}>
      {label}: {count}
    </div>
  );
}

function statusColor(s) {
  return s === "present" ? "#059669" : s === "late" ? "#d97706" : "#dc2626";
}

const input = { width: "100%", maxWidth: 480, padding: "9px 12px", borderRadius: 8, border: "1.5px solid #e5e7eb", fontSize: 14, outline: "none" };
const primaryBtn = { background: "#4f46e5", color: "#fff", border: "none", borderRadius: 8, padding: "12px 28px", fontWeight: 700, fontSize: 15, cursor: "pointer" };
const ghostBtn = { background: "#f3f4f6", border: "none", borderRadius: 8, padding: "8px 16px", fontWeight: 600, fontSize: 13, cursor: "pointer", color: "#374151" };
const th = { padding: "12px 20px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#6b7280", textTransform: "uppercase" };
const td = { padding: "12px 20px", fontSize: 14, color: "#374151" };
