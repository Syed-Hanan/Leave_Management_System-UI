import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Login";
import EmployeeDashboard from "./components/EmployeeDashboard";
import ManagerDashboard from "./components/ManagerDashboard";
import HolidayList from "./components/HolidayList"; 
import EmployeeList from "./components/EmployeeList";

function App() {
  return (
    <Router>
      <Routes>
        {/* Login Route */}
        <Route path="/" element={<Login />} />

        {/* Dashboards */}
        <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
        <Route path="/manager-dashboard" element={<ManagerDashboard />} />

        {/* Holiday List Route */}
        <Route path="/holidays" element={<HolidayList />} />
        
      </Routes>
    </Router>
  );
}

export default App;
