import { useEffect, useState } from "react";
import axios from "axios";

export default function TechLeadDashboard() {
  const [projects, setProjects] = useState([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const res = await axios.get(
      `http://127.0.0.1:5000/techlead-projects/${userId}`
    );
    setProjects(res.data);
  };

  return (
    <div>
      <h2>My Projects (TechLead)</h2>

      {projects.map((p) => (
        <div key={p._id} style={{ border: "1px solid", margin: 10 }}>
          <h3>{p.name}</h3>
          <p>Status: {p.status}</p>
          <p><b>Team:</b> {p.team.length > 0 ? p.team.join(", ") : "No members yet"}</p>
        </div>
      ))}
    </div>
  );
}