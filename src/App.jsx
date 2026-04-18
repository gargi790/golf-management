import { useState } from "react";
import { useEffect } from "react";
import { supabase } from "./utils/supabase";


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import PlayerList from "./pages/Playerlist";
import Admin from "./pages/Admin";
import Subscription from "./pages/Subscription";
import Scores from "./pages/Scores";


function App() {
  useEffect(() => {
    const testSupabase = async () => {
      const { data, error } = await supabase.from("users").select("*");

      console.log("DATA:", data);
      console.log("ERROR:", error);
    };

    testSupabase();
  }, []);
  const [players, setPlayers] = useState([
    {
      id: 1,
      name: "Gargi",
      charity: "Red Cross",
      charityPercent: 10,
      subscription: "active",
      scores: []
    }
  ]);

  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
       <Route path="/scores" element={<Scores />} />
        <Route path="/subscription" element={<Subscription />} />

        <Route
          path="/dashboard"
          element={<Dashboard players={players} />}
        />

        <Route
          path="/playerlist"
          element={
            <PlayerList players={players} setPlayers={setPlayers} />
          }
        />

        <Route
          path="/admin"
          element={<Admin players={players} setPlayers={setPlayers} />}
        />
      </Routes>
    </Router>
  );
}

export default App;