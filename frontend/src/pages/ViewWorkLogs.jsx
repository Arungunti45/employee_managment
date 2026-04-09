import { useEffect, useState } from "react";
import axios from "axios";

export default function ViewWorkLogs() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    const res = await axios.get("http://127.0.0.1:5000/worklogs");
    setLogs(res.data);
  };

  return (
    <div>
      <h2>Work Logs</h2>

      {logs.map((log) => (
        <div key={log._id} style={{ border: "1px solid", margin: 10, padding: 10 }}>
        <p><b>User:</b> {log.user}</p>
<p><b>Project:</b> {log.project}</p>
          <p><b>Hours:</b> {log.hours}</p>
          <p><b>Task:</b> {log.description}</p>
          <p><b>Date:</b> {log.date}</p>
        </div>
      ))}
    </div>
  );
}