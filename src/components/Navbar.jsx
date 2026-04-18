import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px",
        background: "#020617",
        color: "white",
      }}
    >
      {/* Logo */}
      <h2>Digital Heroes</h2>

      {/* Navigation */}
      <div>
        <Link to="/" style={{ textDecoration: "none" }}>
          <button style={{ marginRight: "10px" }}>
            Home
          </button>
        </Link>

        <Link to="/dashboard" style={{ textDecoration: "none" }}>
          <button style={{ marginRight: "10px" }}>
            Dashboard
          </button>
        </Link>

        <Link to="/scores" style={{ textDecoration: "none" }}>
          <button style={{ marginRight: "10px" }}>
            Scores
          </button>
        </Link>

        <Link to="/playerlist" style={{ textDecoration: "none" }}>
          <button style={{ marginRight: "10px" }}>
            Players
          </button>
        </Link>

        {/* NEW ADMIN BUTTON */}
        <Link to="/admin" style={{ textDecoration: "none" }}>
          <button style={{ marginRight: "10px" }}>
            Admin
          </button>
        </Link>

        <Link to="/login" style={{ textDecoration: "none" }}>
          <button style={{ marginRight: "10px" }}>
            Login
          </button>
        </Link>

        <Link to="/signup" style={{ textDecoration: "none" }}>
          <button>
            Signup
          </button>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;