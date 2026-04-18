import { Link } from "react-router-dom";
function Home() {
  return (
    <>
    
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(to right, #0f172a, #020617)",
      color: "white",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center"
    }}>
      
      <h1 style={{
        fontSize: "3rem",
        marginBottom: "20px"
      }}>
        Digital Heroes Golf Platform
      </h1>

      <p style={{
        fontSize: "1.2rem",
        maxWidth: "600px",
        marginBottom: "30px"
      }}>
        Track your golf performance, support charities, and win monthly rewards.
      </p>

     <Link to="/dashboard">
  <button
    style={{
      padding: "12px 25px",
      fontSize: "16px",
      borderRadius: "8px",
      border: "none",
      backgroundColor: "#3b82f6",
      color: "white",
      cursor: "pointer"
    }}
  >
    Go to Dashboard
  </button>
</Link>

    </div>
    </>
  );
}

export default Home;