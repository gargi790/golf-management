import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signup } from "../utils/Auth";

function Signup() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!user.name || !user.email || !user.password) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    const result = await signup(user);

    setLoading(false);

    if (result.success) {
      alert("Signup successful 🎉");
      navigate("/login");
    } else {
      alert(result.message || "Signup failed");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#020617",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "white"
      }}
    >
      <div
        style={{
          background: "#0f172a",
          padding: "40px",
          borderRadius: "12px",
          width: "320px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.4)"
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>Create Account</h2>

        <input
          type="text"
          placeholder="Full Name"
          value={user.name}
          onChange={(e) =>
            setUser({ ...user, name: e.target.value })
          }
          style={inputStyle}
        />

        <input
          type="email"
          placeholder="Email"
          value={user.email}
          onChange={(e) =>
            setUser({ ...user, email: e.target.value })
          }
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password"
          value={user.password}
          onChange={(e) =>
            setUser({ ...user, password: e.target.value })
          }
          style={inputStyle}
        />

        <button
          onClick={handleSignup}
          disabled={loading}
          style={{
            width: "100%",
            marginTop: "20px",
            padding: "10px",
            background: loading ? "#64748b" : "#3b82f6",
            border: "none",
            color: "white",
            cursor: "pointer",
            borderRadius: "8px",
            fontWeight: "bold"
          }}
        >
          {loading ? "Creating..." : "Signup"}
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  borderRadius: "8px",
  border: "none",
  outline: "none"
};

export default Signup