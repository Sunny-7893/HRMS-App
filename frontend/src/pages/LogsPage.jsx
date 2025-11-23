import useFetch from "../hooks/useFetch";

export default function LogsPage() {
  const { data: logs, loading } = useFetch("/logs");

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2>Organisation Logs</h2>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Action</th>
            <th>Meta</th>
            <th>Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((l) => (
            <tr key={l.id}>
              <td>{l.id}</td>
              <td>{l.user_id}</td>
              <td>{l.action}</td>
              <td>{JSON.stringify(l.meta)}</td>
              <td>{l.timestamp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}