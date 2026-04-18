import { useState } from "react";

export default function Subscription() {
  const [plan, setPlan] = useState("");

  const activate = () => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (!user) return;

    user.subscription = plan;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const updated = users.map((u) =>
      u.email === user.email ? user : u
    );

    localStorage.setItem("users", JSON.stringify(updated));
    localStorage.setItem("currentUser", JSON.stringify(user));

    alert("Subscription Activated");
  };

  return (
    <div>
      <h2>Subscription</h2>

      <select onChange={(e) => setPlan(e.target.value)}>
        <option value="">Select Plan</option>
        <option value="monthly">Monthly</option>
        <option value="yearly">Yearly</option>
      </select>

      <button onClick={activate}>Activate</button>
    </div>
  );
}