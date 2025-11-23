
import { useState } from "react";
import useFetch from "../hooks/useFetch";
import api from "../api/axios";

export default function EmployeesPage() {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
  });

  const { data: list, loading, reload } = useFetch("/employees");

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/employees", form);
    reload(); // refresh employees list
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2>Employees</h2>

      <form onSubmit={submit}>
        <input placeholder="First Name" onChange={(e) => setForm({ ...form, first_name: e.target.value })} />
        <input placeholder="Last Name" onChange={(e) => setForm({ ...form, last_name: e.target.value })} />
        <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Phone" onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <button>Add</button>
      </form>

      <ul>
        {list.map((emp) => (
          <li key={emp.id}>{emp.first_name} {emp.last_name}</li>
        ))}
      </ul>
    </div>
  );
}