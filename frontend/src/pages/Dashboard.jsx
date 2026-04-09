import "./Dashboard.css";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const role = localStorage.getItem("role");
  const [stats, setStats] = useState({});

  useEffect(() => {
    if (role === "admin") {
      fetchStats();
    }
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/admin-stats");
      setStats(res.data);
    } catch (err) {
      console.log("Error fetching stats");
    }
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="container">

      {/* 🔹 Sidebar */}
      <div className="sidebar">
        <h2>Company System</h2>

        <button onClick={() => (window.location.href = "/projects")}>
          📁 Projects
        </button>

        <button onClick={() => (window.location.href = "/applications")}>
          📩 Applications
        </button>

        <button onClick={() => (window.location.href = "/worklog")}>
          ⏱ Work Log
        </button>

        {/* 🔥 Employee My Applications */}
        {role === "employee" && (
          <button onClick={() => (window.location.href = "/my-applications")}>
            📄 My Applications
          </button>
        )}

        {/* 🔥 View Work Logs (Admin + TechLead) */}
{(role === "admin" || role === "techlead") && (
  <button onClick={() => (window.location.href = "/view-worklogs")}>
    📊 View Work Logs
  </button>
)}

        {/* 🔥 TechLead Create Project */}
        {role === "techlead" && (
          <button onClick={() => (window.location.href = "/create-project")}>
            ➕ Create Project
          </button>
        )}

        {/* 🔥 Admin Panel */}
        {role === "admin" && (
          <button onClick={() => (window.location.href = "/admin")}>
            👑 Admin Panel
          </button>
        )}





        <button onClick={() => (window.location.href = "/profile")}>
  👤 Profile
</button>

{role === "techlead" && (
  <button onClick={() => (window.location.href = "/techlead")}>
    📊 TechLead Dashboard
  </button>
)}

{role === "admin" && (
  <button onClick={() => (window.location.href = "/users")}>
    👥 Manage Users
  </button>
)}

<button onClick={() => (window.location.href = "/notifications")}>
  🔔 Notifications
</button>
      </div>

      {/* 🔹 Main Content */}
      <div className="main">

        {/* 🔥 Navbar */}
        <div className="navbar">
          <h3>Dashboard</h3>

          <div>
            <span style={{ marginRight: "10px" }}>
              Role: <b>{role}</b>
            </span>

            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          </div>
        </div>

        {/* 🔥 ADMIN STATS */}
        {role === "admin" && (
          <div className="cards">
            <div className="card">
              <h3>Total Users</h3>
              <p>{stats.users || 0}</p>
            </div>

            <div className="card">
              <h3>Total Projects</h3>
              <p>{stats.projects || 0}</p>
            </div>

            <div className="card">
              <h3>Total Applications</h3>
              <p>{stats.applications || 0}</p>
            </div>

            <div className="card">
              <h3>Total Work Logs</h3>
              <p>{stats.worklogs || 0}</p>
            </div>
          </div>
        )}

        {/* 🔹 COMMON CARDS */}
        <div className="cards">
          <div className="card">
            <h3>Projects</h3>
            <p>Manage all projects</p>
          </div>

          <div className="card">
            <h3>Applications</h3>
            <p>Track applications</p>
          </div>

          <div className="card">
            <h3>Work Logs</h3>
            <p>Monitor work</p>
          </div>
        </div>

      </div>
    </div>
  );
}