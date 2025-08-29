import React from "react";
import { useLocation } from "react-router-dom";

function EmployeeDashboard() {
  const location = useLocation();
  const user = location.state?.user;

  return (
    <div>
      <h2>Welcome Employee {user?.username}</h2>
      <p>This is your Employee Dashboard</p>
    </div>
  );
}

export default EmployeeDashboard;
