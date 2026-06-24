import React from "react";

const navItems = [
  { key: "dashboard", label: "📊 Dashboard" },
  { key: "sessions",  label: "📅 Sessions" },
  { key: "attendance",label: "✅ Attendance" },
  { key: "reports",   label: "📈 Reports" },
];

export default function Navbar({ active, onNav }) {
  return (
    <nav style={{
      background: "#1e1b4b",
      color: "#fff",
      display: "flex",
      alignItems: "center",
      padding: "0 28px",
      height: 60,
      gap: 8,
      boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
      position: "sticky",
      top: 0,
      zIndex: 100,
    }}>
      <div style={{ fontWeight: 800, fontSize: 18, marginRight: 32, letterSpacing: "-0.5px", color: "#a5b4fc" }}>
        🎓 TrainTrack
      </div>
      {navItems.map((item) => (
        <button
          key={item.key}
          onClick={() => onNav(item.key)}
          style={{
            background: active === item.key ? "#4f46e5" : "transparent",
            color: active === item.key ? "#fff" : "#c7d2fe",
            border: "none",
            borderRadius: 8,
            padding: "8px 16px",
            cursor: "pointer",
            fontWeight: 600,
            fontSize: 14,
            transition: "all 0.15s",
          }}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}
