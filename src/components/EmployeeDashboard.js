import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Leave_Management_Service from "../service/Leave_Management_Service";
import LeaveActions from "./LeaveActions";

function EmployeeDashboard() {
  const location = useLocation();
  const user = location.state.user;

  const [leaves, setLeaves] = useState([]);
  const [holidays, setHolidays] = useState([]);
  const [managerId, setManagerId] = useState("");

  const [newLeave, setNewLeave] = useState({
    fromDate: "",
    toDate: "",
    leaveType: "",
    remarks: "",
    employee: { empId: user.empId },
    manager: { empId: "" },
  });

  const fetchManagerId = () => {
    Leave_Management_Service()
      .getEmployeeById(user.empId)
      .then((res) => {
        const emp = res.data;
        if (emp.managerId) {
          setManagerId(emp.managerId);
          setNewLeave((prev) => ({
            ...prev,
            manager: { empId: emp.managerId },
          }));
        }
      })
      .catch(() => alert("Failed to fetch manager info"));
  };

  const fetchLeaves = () => {
    Leave_Management_Service()
      .viewLeaveHistory(user.empId)
      .then((res) => setLeaves(res.data))
      .catch(() => alert("Failed to fetch leave history"));
  };

  const fetchHolidays = () => {
    Leave_Management_Service()
      .getHolidays()
      .then((res) => setHolidays(res.data))
      .catch(() => alert("Failed to fetch holidays"));
  };

  const handleApplyLeave = (e) => {
    e.preventDefault();
    Leave_Management_Service()
      .applyLeave(newLeave)
      .then(() => {
        alert("Leave applied successfully!");
        fetchLeaves();
        setNewLeave({ ...newLeave, fromDate: "", toDate: "", leaveType: "", remarks: "" });
      })
      .catch((err) =>
        alert(
          "Failed to apply leave: " + (err.response?.data?.message || "Unknown error")
        )
      );
  };

  useEffect(() => {
    fetchManagerId();
    fetchLeaves();
    fetchHolidays();
  }, []);

  // Update status in state after withdraw/cancel/approve/reject
  const handleStatusChange = (leaveId, newStatus) => {
    setLeaves((prev) =>
      prev.map((l) => (l.id === leaveId ? { ...l, leaveStatus: newStatus } : l))
    );
  };

  const getStatusBadge = (status) => {
    let color = "";
    switch (status) {
      case "APPLIED":
        color = "orange";
        break;
      case "APPROVED":
        color = "green";
        break;
      case "REJECTED":
        color = "red";
        break;
      case "WITHDRAWN":
      case "CANCELLED":
        color = "gray";
        break;
      default:
        color = "blue";
    }
    return (
      <span
        style={{
          backgroundColor: color,
          color: "white",
          padding: "2px 6px",
          borderRadius: "4px",
          fontWeight: "bold",
        }}
      >
        {status}
      </span>
    );
  };

  return (
    <div style={{ margin: "20px" }}>
      <h2>Welcome, {user.username} (ID: {user.empId})</h2>

      <h3>Your Leave History</h3>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>From</th>
            <th>To</th>
            <th>Type</th>
            <th>Status</th>
            <th>Remarks</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {leaves.length > 0 ? (
            leaves.map((leave, i) => (
              <tr key={i}>
                <td>{leave.fromDate}</td>
                <td>{leave.toDate}</td>
                <td>{leave.leaveType}</td>
                <td>{getStatusBadge(leave.leaveStatus)}</td>
                <td>{leave.remarks}</td>
                <td>
                  <LeaveActions
                    leave={leave}
                    userRole="EMPLOYEE"
                    onStatusChange={handleStatusChange}
                  />
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No leave records found.</td>
            </tr>
          )}
        </tbody>
      </table>

      <h3>Upcoming Holidays</h3>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Date</th>
            <th>Holiday Details</th>
          </tr>
        </thead>
        <tbody>
          {holidays.length > 0 ? (
            holidays.map((holiday, i) => (
              <tr key={i}>
                <td>{holiday.date}</td>
                <td>{holiday.holidayDetails}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="2">No upcoming holidays</td>
            </tr>
          )}
        </tbody>
      </table>

      <h3>Apply for Leave</h3>
      <form onSubmit={handleApplyLeave}>
        <label>From Date: </label>
        <input
          type="date"
          value={newLeave.fromDate}
          onChange={(e) => setNewLeave({ ...newLeave, fromDate: e.target.value })}
          required
        />
        <br />

        <label>To Date: </label>
        <input
          type="date"
          value={newLeave.toDate}
          onChange={(e) => setNewLeave({ ...newLeave, toDate: e.target.value })}
          required
        />
        <br />

        <label>Leave Type: </label>
        <select
          value={newLeave.leaveType}
          onChange={(e) => setNewLeave({ ...newLeave, leaveType: e.target.value })}
          required
        >
          <option value="">Select</option>
          <option value="SICK">Sick</option>
          <option value="CASUAL">Casual</option>
          <option value="EARNED">Earned</option>
        </select>
        <br />

        <label>Remarks: </label>
        <input
          type="text"
          value={newLeave.remarks}
          onChange={(e) => setNewLeave({ ...newLeave, remarks: e.target.value })}
        />
        <br />

        <button type="submit" disabled={!managerId}>
          Apply
        </button>
      </form>
    </div>
  );
}

export default EmployeeDashboard;
