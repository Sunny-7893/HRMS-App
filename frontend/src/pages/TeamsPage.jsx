
import { useState } from "react";
import useFetch from "../hooks/useFetch";
import api from "../api/axios";

export default function TeamsPage() {
  const [name, setName] = useState("");

  const { data: teams, loading, reload } = useFetch("/teams");

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/teams", { name });
    reload(); // refresh list
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2>Teams</h2>
      <form onSubmit={submit}>
        <input placeholder="Team Name" onChange={(e) => setName(e.target.value)} />
        <button>Create</button>
      </form>

      <ul>
        {teams.map((t) => (
          <li key={t.id}>{t.name}</li>
        ))}
      </ul>
    </div>
  );
}