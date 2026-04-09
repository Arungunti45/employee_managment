import { useEffect, useState } from "react";
import axios from "axios";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const res = await axios.get("http://127.0.0.1:5000/projects");
    setProjects(res.data);
  };

  const userId = localStorage.getItem("userId");

  const apply = async (projectId) => {
    const res = await axios.post("http://127.0.0.1:5000/apply", {
      user_id: userId,
      project_id: projectId,
    });

    alert("Match: " + res.data.match_percentage + "%");
  };

  // 🔥 FILTER LOGIC
  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Projects</h2>

      {/* 🔍 SEARCH BAR */}
      <input
        placeholder="Search project..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredProjects.map((p) => (
        <div key={p._id} style={{ border: "1px solid", margin: 10 }}>
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <p>Skills: {p.skills_required}</p>

          <button onClick={() => apply(p._id)}>Apply</button>
        </div>
      ))}
    </div>
  );
}