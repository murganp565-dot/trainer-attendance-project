import React, { useState } from "react";
import { AppProvider } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Sessions from "./pages/Sessions";
import Attendance from "./pages/Attendance";
import Reports from "./pages/Reports";

export default function App() {
  const [page, setPage]       = useState("dashboard");
  const [selSession, setSelSession] = useState(null);

  function handleSelectSession(session) {
    setSelSession(session);
    setPage("attendance");
  }

  function handleBack() {
    setSelSession(null);
    setPage("sessions");
  }

  return (
    <AppProvider>
      <div style={{ minHeight: "100vh", background: "#f5f5fb", fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
        <Navbar active={page} onNav={(p) => { setPage(p); setSelSession(null); }} />
        <main>
          {page === "dashboard"  && <Dashboard onNav={setPage} />}
          {page === "sessions"   && <Sessions onSelectSession={handleSelectSession} />}
          {page === "attendance" && <Attendance selectedSession={selSession} onBack={selSession ? handleBack : null} />}
          {page === "reports"    && <Reports />}
        </main>
      </div>
    </AppProvider>
  );
}
