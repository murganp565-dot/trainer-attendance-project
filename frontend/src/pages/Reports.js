import React, { useEffect } from "react";
import { useApp } from "../context/AppContext";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  LineChart, Line, ResponsiveContainer, Legend,
} from "recharts";

export default function Reports() {
  const { traineeStats, trainerStats, sessionStats, loading, fetchAll } = useApp();

  useEffect(() => { fetchAll(); }, [fetchAll]);

  if (loading) return <div style={{ padding: 60, textAlign: "center", color: "#6b7280" }}>Loading reports…</div>;

  const traineeBar = [...traineeStats]
    .sort((a, b) => b.rate - a.rate)
    .map((t) => ({ name: t.name.split(" ")[0], Rate: t.rate, Absent: t.absent }));

  const sessionLine = sessionStats
    .filter((s) => s.status === "completed")
    .map((s, i) => ({
      name: `S${i + 1}`,
      title: s.title,
      Rate: s.rate,
    }));

  return (
    <div style={{ padding: "28px 32px", maxWidth: 1100, margin: "0 auto" }}>
      <h2 style={{ margin: "0 0 6px", fontSize: 24, fontWeight: 700, color: "#1e1b4b" }}>Reports</h2>
      <p style={{ margin: "0 0 28px", color: "#6b7280", fontSize: 14 }}>Detailed attendance analytics across trainees and sessions.</p>

      <div style={{ display: "flex", gap: 24, flexWrap: "wrap", marginBottom: 28 }}>
        {/* Trainee attendance bar */}
        <ChartBox title="Trainee Attendance Rate (%)">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={traineeBar} margin={{ left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
              <Tooltip formatter={(v) => `${v}%`} />
              <Bar dataKey="Rate" fill="#4f46e5" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartBox>

        {/* Session rate line */}
        <ChartBox title="Attendance Rate per Session (%)">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={sessionLine} margin={{ left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
              <Tooltip formatter={(v, _n, p) => [`${v}%`, p.payload.title]} />
              <Line type="monotone" dataKey="Rate" stroke="#4f46e5" strokeWidth={2.5} dot={{ r: 5, fill: "#4f46e5" }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartBox>
      </div>

      {/* Trainee details table */}
      <SectionTable
        title="Trainee Attendance Detail"
        headers={["Name", "Batch", "Present", "Late", "Absent", "Total", "Rate"]}
        rows={[...traineeStats].sort((a, b) => b.rate - a.rate).map((t) => [
          <strong>{t.name}</strong>,
          t.batch,
          <span style={{ color: "#059669", fontWeight: 700 }}>{t.present}</span>,
          <span style={{ color: "#d97706", fontWeight: 700 }}>{t.late}</span>,
          <span style={{ color: "#dc2626", fontWeight: 700 }}>{t.absent}</span>,
          t.total,
          <RateBar rate={t.rate} />,
        ])}
      />

      <div style={{ height: 24 }} />

      {/* Session summary table */}
      <SectionTable
        title="Session Attendance Summary"
        headers={["Title", "Date", "Trainer", "Present", "Late", "Absent", "Rate"]}
        rows={sessionStats.filter((s) => s.status === "completed").map((s) => [
          <strong>{s.title}</strong>,
          s.date,
          s.trainerName,
          <span style={{ color: "#059669", fontWeight: 700 }}>{s.present}</span>,
          <span style={{ color: "#d97706", fontWeight: 700 }}>{s.late}</span>,
          <span style={{ color: "#dc2626", fontWeight: 700 }}>{s.absent}</span>,
          <RateBar rate={s.rate} />,
        ])}
      />
    </div>
  );
}

function ChartBox({ title, children }) {
  return (
    <div style={{ flex: 1, minWidth: 300, background: "#fff", borderRadius: 14, padding: "20px 24px", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
      <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700 }}>{title}</h3>
      {children}
    </div>
  );
}

function SectionTable({ title, headers, rows }) {
  return (
    <div style={{ background: "#fff", borderRadius: 14, boxShadow: "0 1px 4px rgba(0,0,0,0.08)", overflow: "hidden" }}>
      <div style={{ padding: "18px 24px", borderBottom: "1px solid #f3f4f6" }}>
        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>{title}</h3>
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#fafafa" }}>
            {headers.map((h) => <th key={h} style={th}>{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} style={{ borderTop: "1px solid #f3f4f6" }}>
              {row.map((cell, j) => <td key={j} style={td}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RateBar({ rate }) {
  const color = rate >= 80 ? "#059669" : rate >= 60 ? "#d97706" : "#dc2626";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ flex: 1, background: "#f3f4f6", borderRadius: 4, height: 8, minWidth: 80 }}>
        <div style={{ width: `${rate}%`, background: color, borderRadius: 4, height: 8 }} />
      </div>
      <span style={{ fontSize: 13, fontWeight: 600, color, minWidth: 36 }}>{rate}%</span>
    </div>
  );
}

const th = { padding: "12px 20px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#6b7280", textTransform: "uppercase" };
const td = { padding: "14px 20px", fontSize: 14, color: "#374151" };
