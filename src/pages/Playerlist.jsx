import React, { useState } from "react";

const Playerlist = ({ players, setPlayers }) => {
  const [score, setScore] = useState("");
  const [date, setDate] = useState("");

  const addScore = (id) => {
    if (!score || !date) return;

    const updated = players.map((player) => {
      if (player.id === id) {
        const newScores = [
          ...player.scores,
          { score, date }
        ].slice(-5); // keep last 5 scores

        return { ...player, scores: newScores };
      }
      return player;
    });

    setPlayers(updated);
    setScore("");
    setDate("");
  };

  const cardStyle = {
    padding: "20px",
    borderRadius: "16px",
    background: "rgba(255,255,255,0.08)",
    marginBottom: "20px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.4)"
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Player List</h2>

      {players.map((player) => (
        <div key={player.id} style={cardStyle}>
          
          <h3>{player.name}</h3>

          {/* Charity Display */}
          <div
            style={{
              marginBottom: "10px",
              padding: "6px 10px",
              borderRadius: "8px",
              background: "rgba(255,255,255,0.05)"
            }}
          >
            <select
  value={player.charity || ""}
  onChange={(e) => {
    const updated = players.map((p) =>
      p.id === player.id
        ? { ...p, charity: e.target.value }
        : p
    );
    setPlayers(updated);
  }}
  style={{
    padding: "8px",
    borderRadius: "8px",
    marginBottom: "10px",
    width: "100%"
  }}
>
  <option value="">Select Charity</option>
  <option value="Red Cross">Red Cross</option>
  <option value="UNICEF">UNICEF</option>
  <option value="Cancer Society">Cancer Society</option>
</select>
          </div>
          <select
  value={player.charityPercent || 10}
  onChange={(e) => {
    const updated = players.map((p) =>
      p.id === player.id
        ? { ...p, charityPercent: e.target.value }
        : p
    );
    setPlayers(updated);
  }}
  style={{
      padding: "8px",
      borderRadius: "8px",
      width: "100%",
      marginBottom: "10px"
    }}
>
  <option value="10">10%</option>
  <option value="15">15%</option>
  <option value="20">20%</option>
  <option value="25">25%</option>
</select>
      
          {/* Score Inputs */}
          <div style={{ marginBottom: "10px" }}>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={{
                padding: "8px",
                marginRight: "10px",
                borderRadius: "8px"
              }}
            />

            <input
              type="number"
              placeholder="Score"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              style={{
                padding: "8px",
                marginRight: "10px",
                borderRadius: "8px"
              }}
            />

            <button
              onClick={() => addScore(player.id)}
              style={{
                padding: "8px 16px",
                borderRadius: "8px",
                border: "none",
                background: "#4CAF50",
                color: "white",
                cursor: "pointer",
                boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
              }}
            >
              Add Score
            </button>
          </div>

          {/* Scores List */}
          <div>
            <strong>Last 5 Scores:</strong>

            {player.scores.length === 0 ? (
              <p style={{ opacity: 0.6 }}>No scores yet</p>
            ) : (
              player.scores.map((s, i) => (
                <div
                  key={i}
                  style={{
                    padding: "6px",
                    marginTop: "5px",
                    background: "rgba(255,255,255,0.05)",
                    borderRadius: "6px"
                  }}
                >
                  📅 {s.date} → ⛳ {s.score}
                </div>
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Playerlist;