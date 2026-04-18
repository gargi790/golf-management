import { useState } from "react";
import { addScore } from "../utils/Scores";

function Scores() {
  const [date, setDate] = useState("");
  const [score, setScore] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("currentUser"));

    if (!user?.id) {
      alert("Please login first");
      return;
    }

    if (!score || !date) {
      alert("Missing field");
      return;
    }

    if (score < 1 || score > 45) {
      alert("Score must be between 1 and 45");
      return;
    }

    setLoading(true);

    const result = await addScore(user.id, Number(score), date);

    setLoading(false);

    if (result.success) {
      alert("Score added successfully 🎉");
      setDate("");
      setScore("");
    } else {
      alert(result.message);
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={handleSubmit}>
        <h2 style={{ marginBottom: "20px" }}>🎯 Score Entry</h2>

        <label>Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={styles.input}
        />

        <label>Score (1–45)</label>
        <input
          type="number"
          min="1"
          max="45"
          value={score}
          onChange={(e) => setScore(e.target.value)}
          style={styles.input}
        />

        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? "Saving..." : "Submit Score"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    background: "#020617",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
  },
  card: {
    background: "#0f172a",
    padding: "30px",
    borderRadius: "12px",
    width: "350px",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginTop: "5px",
    marginBottom: "15px",
    borderRadius: "6px",
    border: "none",
    outline: "none",
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "#0ea5e9",
    border: "none",
    color: "white",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default Scores