import React from "react";

const configs = {
  present:   { bg: "#d1fae5", color: "#065f46", label: "Present" },
  absent:    { bg: "#fee2e2", color: "#991b1b", label: "Absent" },
  late:      { bg: "#fef3c7", color: "#92400e", label: "Late" },
  completed: { bg: "#dbeafe", color: "#1e40af", label: "Completed" },
  upcoming:  { bg: "#ede9fe", color: "#5b21b6", label: "Upcoming" },
};

export default function Badge({ status }) {
  const c = configs[status] || { bg: "#f3f4f6", color: "#374151", label: status };
  return (
    <span style={{
      background: c.bg, color: c.color,
      padding: "3px 10px", borderRadius: 20,
      fontSize: 12, fontWeight: 600,
    }}>
      {c.label}
    </span>
  );
}
