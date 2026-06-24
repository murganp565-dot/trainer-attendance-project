import React, { createContext, useContext, useState, useCallback } from "react";
import * as api from "../api";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [sessions, setSessions]         = useState([]);
  const [trainers, setTrainers]         = useState([]);
  const [trainees, setTrainees]         = useState([]);
  const [overview, setOverview]         = useState(null);
  const [sessionStats, setSessionStats] = useState([]);
  const [trainerStats, setTrainerStats] = useState([]);
  const [traineeStats, setTraineeStats] = useState([]);
  const [loading, setLoading]           = useState(false);
  const [error, setError]               = useState(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [
        sessionsData,
        trainersData,
        traineesData,
        overviewData,
        sessionStatsData,
        trainerStatsData,
        traineeStatsData,
      ] = await Promise.all([
        api.getSessions(),
        api.getTrainers(),
        api.getTrainees(),
        api.getOverviewStats(),
        api.getSessionStats(),
        api.getTrainerStats(),
        api.getTraineeStats(),
      ]);
      setSessions(sessionsData);
      setTrainers(trainersData);
      setTrainees(traineesData);
      setOverview(overviewData);
      setSessionStats(sessionStatsData);
      setTrainerStats(trainerStatsData);
      setTraineeStats(traineeStatsData);
    } catch (e) {
      setError(e.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, []);

  const value = {
    sessions, trainers, trainees,
    overview, sessionStats, trainerStats, traineeStats,
    loading, error, fetchAll,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
