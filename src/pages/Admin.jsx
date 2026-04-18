import { useState } from "react";

function Admin({ players }) {
  const [winner, setWinner] = useState(null);
  const [verifiedWinners, setVerifiedWinners] = useState([]);

  const verifyWinner = (player) => {
    setVerifiedWinners([
      ...verifiedWinners,
      { ...player, status: "Verified" }
    ]);
  };

  const markPaid = (player) => {
    setVerifiedWinners(
      verifiedWinners.map((w) =>
        w.id === player.id
          ? { ...w, status: "Paid" }
          : w
      )
    );
  };

  const runDraw = () => {
    if (!players.length) return;

    const random =
      players[Math.floor(Math.random() * players.length)];

    setWinner(random);
  };

  return (
    <div
      style={{
        padding: "30px",
        minHeight: "100vh",
        background: "#020617",
        color: "white"
      }}
    >
      <h2>⚙️ Admin Panel</h2>

      {/* RUN DRAW */}
      <button onClick={runDraw} style={btn}>
        🎯 Run Draw
      </button>

      {/* DRAW WINNER */}
      {winner && (
        <div style={card}>
          <strong>🏆 Draw Winner: {winner.name}</strong>
        </div>
      )}

      {/* USERS */}
      <div style={{ marginTop: "30px" }}>
        <h3>👥 Users</h3>

        {players.length === 0 ? (
          <p>No users available</p>
        ) : (
          players.map((player) => (
            <div key={player.id} style={card}>
              <div>
                <strong>{player.name}</strong>
              </div>

              <div>
                Charity: {player.charity || "Not Selected"}
              </div>

              <div>
                Subscription:{" "}
                {player.subscription || "Not Active"}
              </div>

              <button
                onClick={() => verifyWinner(player)}
                style={btn}
              >
                Verify Winner
              </button>
            </div>
          ))
        )}
      </div>

      {/* WINNERS */}
      <div style={{ marginTop: "40px" }}>
        <h3>🏆 Winners</h3>

        {verifiedWinners.length === 0 ? (
          <p>No winners yet</p>
        ) : (
          verifiedWinners.map((winner) => (
            <div key={winner.id} style={card}>
              <div>
                <strong>{winner.name}</strong>
              </div>

              <div>
                Status:
                <span
                  style={{
                    marginLeft: "6px",
                    color:
                      winner.status === "Paid"
                        ? "lightgreen"
                        : "orange"
                  }}
                >
                  {winner.status}
                </span>
              </div>

              <button
                onClick={() => markPaid(winner)}
                style={btn}
              >
                Mark Paid
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const card = {
  background: "#0f172a",
  padding: "15px",
  borderRadius: "10px",
  marginTop: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.4)"
};

const btn = {
  marginTop: "10px",
  padding: "8px 12px",
  background: "#3b82f6",
  border: "none",
  color: "white",
  borderRadius: "6px",
  cursor: "pointer"
};

export default Admin;