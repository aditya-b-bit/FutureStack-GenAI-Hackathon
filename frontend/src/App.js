import { useEffect, useState } from "react";

export default function App() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetch("/api/alerts/json")
      .then(res => res.json())
      .then(data => setAlerts([data]));
  }, []);

  return (
    <div className="p-4">
      <h1>🚨 Threat Intel Dashboard</h1>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>ID</th><th>Source</th><th>Description</th><th>Severity</th>
          </tr>
        </thead>
        <tbody>
          {alerts.map((a) => (
            <tr key={a.id}>
              <td>{a.id}</td>
              <td>{a.source}</td>
              <td>{a.description}</td>
              <td>{a.severity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
