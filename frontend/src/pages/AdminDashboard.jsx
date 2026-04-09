import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const res = await axios.get("http://127.0.0.1:5000/admin-stats");
    setStats(res.data);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Admin Dashboard</h1>

      <div style={{ display: "flex", gap: 20 }}>

        <div style={card}>
          <h3>Total Users</h3>
          <p>{stats.users}</p>
        </div>

        <div style={card}>
          <h3>Total Projects</h3>
          <p>{stats.projects}</p>
        </div>

        <div style={card}>
          <h3>Total Applications</h3>
          <p>{stats.applications}</p>
        </div>

        <div style={card}>
          <h3>Total Work Logs</h3>
          <p>{stats.worklogs}</p>
        </div>

      </div>
    </div>
  );
}

const card = {
  border: "1px solid #ccc",
  padding: 20,
  width: 200,
  textAlign: "center",
  borderRadius: 10,
};