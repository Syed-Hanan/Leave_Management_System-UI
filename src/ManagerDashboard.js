import React from "react";
import { useLocation } from "react-router-dom";

function ManagerDashboard() {
  const location = useLocation();
  const user = location.state?.user;

  return (
    <div>
      <h2>Welcome Manager {user?.username}</h2>
      <p>This is your Manager Dashboard</p>
    </div>
  );
}

export default ManagerDashboard;
