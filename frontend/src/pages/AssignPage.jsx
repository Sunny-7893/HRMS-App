
import { useState } from "react";
import useFetch from "../hooks/useFetch";
import api from "../api/axios";

export default function AssignPage() {
  const { data: employees = [] } = useFetch("/employees");
  const { data: teams = [] } = useFetch("/teams");

  const [teamId, setTeamId] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [teamEmployees, setTeamEmployees] = useState([]);

  // Load employees assigned to selected team
  const loadTeamEmployees = async (id) => {
    if (!id) return;
    try {
      const res = await api.get(`/assignments/${id}`);
      setTeamEmployees(res.data);
    } catch (err) {
      console.error("Failed to load team employees", err);
    }
  };

  const assignEmployee = async (e) => {
    e.preventDefault();

    if (!teamId || !employeeId) {
      alert("Please select a team and employee!");
      return;
    }

    try {
      await api.post(`/assignments/${teamId}/assign`, { employeeId });
      alert("Employee Assigned Successfully!");
      loadTeamEmployees(teamId);
      setEmployeeId("");
    } catch (err) {
      alert("Error assigning employee!");
      console.error(err);
    }
  };

  const removeEmployee = async (empId) => {
    try {
      await api.post(`/assignments/${teamId}/unassign`,{employeeId:empId});
      alert("Employee removed!");
      loadTeamEmployees(teamId);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Assign Employee to Team</h2>

      <form onSubmit={assignEmployee}>
        
        {/* Team Dropdown */}
        <select
          value={teamId}
          onChange={(e) => {
            const id = e.target.value;
            setTeamId(id);
            loadTeamEmployees(id);
          }}
        >
          <option value="">Select Team</option>
          {teams.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>

        {/* Employee Dropdown */}
        <select value={employeeId} onChange={(e) => setEmployeeId(e.target.value)}>
          <option value="">Select Employee</option>
          {employees.map((e) => (
            <option key={e.id} value={e.id}>
              {e.first_name} {e.last_name}
            </option>
          ))}
        </select>

        <button type="submit">Assign</button>
      </form>

      <hr />

      {/* Assigned employees list */}
      <h3>Team Members</h3>

      {teamEmployees.length === 0 ? (
        <p>No employees in this team</p>
      ) : (
        <ul>
          {teamEmployees.map((emp) => (
            <li key={emp.id}>
              {emp.first_name} {emp.last_name}
              <button
                style={{ marginLeft: "10px", color: "red" }}
                onClick={() => removeEmployee(emp.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}