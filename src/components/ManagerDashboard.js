import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Leave_Management_Service from "../service/Leave_Management_Service";
import LeaveActions from "./LeaveActions";

function ManagerDashboard() {
  const location = useLocation();
  const user = location.state.user;

  const [leaves, setLeaves] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [holidays, setHolidays] = useState([]);

  // Fetch leaves assigned to this manager
  const fetchLeaves = () => {
    Leave_Management_Service()
      .getManagerLeaves(user.empId)  // ✅ use manager empId
      .then((res) => setLeaves(res.data))
      .catch(() => alert("Failed to fetch leave requests"));
  };

  const fetchEmployees = () => {
    Leave_Management_Service()
      .getAllEmployees()
      .then((res) => setEmployees(res.data))
      .catch(() => alert("Failed to fetch employees"));
  };

  const fetchHolidays = () => {
    Leave_Management_Service()
      .getHolidays()
      .then((res) => setHolidays(res.data))
      .catch(() => alert("Failed to fetch holidays"));
  };

  useEffect(() => {
    fetchLeaves();
    fetchEmployees();
    fetchHolidays();
  }, []);

  return (
    <div style={{ margin: "20px" }}>
      <h2>Welcome, {user.username} (Manager)</h2>

      <h3>Employee Leave Requests</h3>
      {leaves.length === 0 ? (
        <p>No leave requests yet.</p>
      ) : (
        <table border="1" cellPadding="10" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Employee ID</th>
              <th>From</th>
              <th>To</th>
              <th>Type</th>
              <th>Status</th>
              <th>Remarks</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {leaves.map((leave) => (
              <tr key={leave.id}>
                <td>{leave.id}</td>
                <td>{leave.employee.empId}</td>
                <td>{leave.fromDate}</td>
                <td>{leave.toDate}</td>
                <td>{leave.leaveType}</td>
                <td>{leave.leaveStatus}</td>
                <td>{leave.remarks}</td>
                <td>
                  <LeaveActions leave={leave} userRole={user.role} onUpdate={fetchLeaves} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h3>Employee Details</h3>
      {employees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <table border="1" cellPadding="10" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Name</th>
              <th>Job</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Manager ID</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.empId}>
                <td>{emp.empId}</td>
                <td>{emp.firstName} {emp.lastName}</td>
                <td>{emp.job}</td>
                <td>{emp.email}</td>
                <td>{emp.mobile}</td>
                <td>{emp.managerId}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h3>Upcoming Holidays</h3>
      {holidays.length === 0 ? (
        <p>No holidays yet.</p>
      ) : (
        <ul>
          {holidays.map((h) => (
            <li key={h.id}>
              {h.date} - {h.holidayDetails}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ManagerDashboard;
