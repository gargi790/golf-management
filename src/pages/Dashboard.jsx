import { useEffect, useState } from "react";
import { supabase } from "../utils/supabase";
import { runDraw } from "../utils/Draw";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    totalPlayers: 0,
    totalScores: 0,
    latestScores: [],
  });

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    setUser(currentUser);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      const { data: players } = await supabase.from("users").select("*");
      const { data: scores } = await supabase.from("scores").select("*");

      const latestScores =
        scores
          ?.sort((a, b) => new Date(b.date) - new Date(a.date))
          .slice(0, 5) || [];

      setStats({
        totalPlayers: players?.length || 0,
        totalScores: scores?.length || 0,
        latestScores,
      });

      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) {
    return <div style={styles.page}>Loading...</div>;
  }

  return (
    <div style={styles.page}>
      <h2>📊 Dashboard</h2>

      {/* USER */}
      {user && (
        <div style={styles.card}>
          <h3>👤 Welcome {user.name}</h3>
          <p>Email: {user.email}</p>
        </div>
      )}

      <div style={styles.grid}>
        {/* STATS */}
        <div style={styles.card}>
          <h3>Players</h3>
          <p>{stats.totalPlayers}</p>
        </div>

        <div style={styles.card}>
          <h3>Total Scores</h3>
          <p>{stats.totalScores}</p>
        </div>

        <div style={styles.card}>
          <h3>Latest Scores</h3>
          {stats.latestScores.map((s) => (
            <p key={s.id}>
              {s.date} → {s.score}
            </p>
          ))}
        </div>

        {/* SUBSCRIPTION (RESTORED) */}
        <div style={styles.card}>
          <h3>💳 Subscription</h3>
          <p>Status: {user?.subscription || "Inactive"}</p>
          <p>Plan: Monthly</p>
        </div>

        {/* CHARITY (RESTORED) */}
        <div style={styles.card}>
          <h3>❤️ Charity</h3>
          <p>Selected: Not Selected</p>
          <p>Contribution: 10%</p>
        </div>

        {/* DRAW */}
        <div style={styles.card}>
          <h3>🏆 Draw System</h3>
          <button
            onClick={async () => {
              const res = await runDraw();
              alert(res.success ? "Winner selected!" : res.message);
            }}
            style={{
              padding: "10px",
              background: "#22c55e",
              border: "none",
              color: "white",
              borderRadius: "8px",
              width: "100%",
            }}
          >
            Run Draw
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "20px",
    background: "#0f0f0f",
    color: "white",
    minHeight: "100vh",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "15px",
    marginTop: "20px",
  },
  card: {
    padding: "15px",
    background: "#1e1e1e",
    borderRadius: "10px",
  },
};