import React, { useEffect } from "react";
import { useApp } from "../context/AppContext";
import StatCard from "../components/StatCard";
import Badge from "../components/Badge";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, ResponsiveContainer, Legend,
} from "recharts";

const COLORS = ["#4f46e5", "#f59e0b", "#ef4444"];

export default function Dashboard({ onNav }) {
  const { overview, sessionStats, trainerStats, loading, error, fetchAll } = useApp();

  useEffect(() => { fetchAll(); }, [fetchAll]);

  if (loading) return <Loader />;
  if (error)   return <ErrorMsg msg={error} onRetry={fetchAll} />;
  if (!overview) return null;

  const pieData = [
    { name: "Present", value: overview.presentCount },
    { name: "Late",    value: overview.lateCount },
    { name: "Absent",  value: overview.absentCount },
  ];

  const barData = sessionStats.filter((s) => s.status === "completed").map((s) => ({
    name: s.title.length > 14 ? s.title.slice(0, 14) + "…" : s.title,
    Present: s.present,
    Late:    s.late,
    Absent:  s.absent,
  }));

  return (
    <div style={{ padding: "28px 32px", maxWidth: 1200, margin: "0 auto" }}>
      <h2 style={{ margin: "0 0 6px", fontSize: 24, fontWeight: 700, color: "#1e1b4b" }}>Overview</h2>
      <p style={{ margin: "0 0 24px", color: "#6b7280", fontSize: 14 }}>
        Training attendance summary across all sessions.
      </p>

      {/* Stat cards */}
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 28 }}>
        <StatCard icon="🎓" label="Total Trainers"  value={overview.totalTrainers}     color="#4f46e5" />
        <StatCard icon="👥" label="Total Trainees"  value={overview.totalTrainees}     color="#0891b2" />
        <StatCard icon="📅" label="Total Sessions"  value={overview.totalSessions}
          sub={`${overview.completedSessions} done · ${overview.upcomingSessions} upcoming`} color="#059669" />
        <StatCard icon="✅" label="Attendance Rate" value={`${overview.attendanceRate}%`} color="#d97706" />
      </div>

      {/* Charts row */}
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap", marginBottom: 28 }}>
        <ChartCard title="Attendance by Session">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData} margin={{ left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="Present" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Late"    fill="#f59e0b" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Absent"  fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Overall Attendance Split" style={{ flex: "0 0 280px" }}>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) =>
                `${name} ${(percent * 100).toFixed(0)}%`}>
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Trainer performance table */}
      <div style={{ background: "#fff", borderRadius: 14, boxShadow: "0 1px 4px rgba(0,0,0,0.08)", overflow: "hidden" }}>
        <div style={{ padding: "18px 24px", borderBottom: "1px solid #f3f4f6", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Trainer Performance</h3>
          <button onClick={() => onNav("reports")} style={linkBtn}>View Full Report →</button>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#fafafa" }}>
              {["Trainer", "Specialty", "Sessions", "Attendance Rate"].map((h) => (
                <th key={h} style={th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {trainerStats.map((t) => (
              <tr key={t.trainerId} style={{ borderTop: "1px solid #f3f4f6" }}>
                <td style={td}><strong>{t.name}</strong></td>
                <td style={td}>{t.specialty}</td>
                <td style={td}>{t.totalSessions}</td>
                <td style={td}>
                  <RateBar rate={t.attendanceRate} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ChartCard({ title, children, style = {} }) {
  return (
    <div style={{
      background: "#fff", borderRadius: 14, padding: "20px 24px",
      boxShadow: "0 1px 4px rgba(0,0,0,0.08)", flex: 1, minWidth: 300, ...style
    }}>
      <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700 }}>{title}</h3>
      {children}
    </div>
  );
}

function RateBar({ rate }) {
  const color = rate >= 80 ? "#059669" : rate >= 60 ? "#d97706" : "#dc2626";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ flex: 1, background: "#f3f4f6", borderRadius: 4, height: 8 }}>
        <div style={{ width: `${rate}%`, background: color, borderRadius: 4, height: 8 }} />
      </div>
      <span style={{ fontSize: 13, fontWeight: 600, color, minWidth: 36 }}>{rate}%</span>
    </div>
  );
}

function Loader() {
  return <div style={{ padding: 60, textAlign: "center", color: "#6b7280" }}>Loading dashboard…</div>;
}
function ErrorMsg({ msg, onRetry }) {
  return (
    <div style={{ padding: 40, textAlign: "center" }}>
      <div style={{ color: "#dc2626", marginBottom: 12 }}>⚠️ {msg}</div>
      <button onClick={onRetry} style={{ padding: "8px 20px", background: "#4f46e5", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" }}>
        Retry
      </button>
    </div>
  );
}

const th = { padding: "12px 20px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#6b7280", textTransform: "uppercase" };
const td = { padding: "14px 20px", fontSize: 14, color: "#374151" };
const linkBtn = { background: "none", border: "none", color: "#4f46e5", fontWeight: 600, fontSize: 13, cursor: "pointer" };
