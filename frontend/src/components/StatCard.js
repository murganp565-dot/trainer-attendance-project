import React from "react";

export default function StatCard({ icon, label, value, sub, color = "#4f46e5" }) {
  return (
    <div
      style={{
        flex: "1 1 220px",
        minWidth: 200,
        background: "#fff",
        borderRadius: 14,
        padding: "18px 20px",
        boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
        display: "flex",
        alignItems: "center",
        gap: 14,
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          background: color + "18",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 22,
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", textTransform: "uppercase" }}>
          {label}
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, color: "#1e1b4b", lineHeight: 1.2 }}>
          {value}
        </div>
        {sub && (
          <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 2 }}>
            {sub}
          </div>
        )}
      </div>
    </div>
  );
}
