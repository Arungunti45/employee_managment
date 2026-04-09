import { useState } from "react";
import axios from "axios";
// import "../Dashboard.css";
import "./Dashboard.css";

export default function CreateProject() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    skills_required: "",
    team_size: "",
    deadline: "",
  });

  const userId = localStorage.getItem("userId");
  const role = localStorage.getItem("role");

  const createProject = async () => {
    if (role !== "techlead") {
      alert("Only Tech Leads can create projects");
      return;
    }

    await axios.post("http://127.0.0.1:5000/create-project", {
      ...form,
      techlead_id: userId,
    });

    alert("Project Created ✅");
  };

  return (
    <div className="main">
      <h2>Create Project</h2>

      <input
        placeholder="Project Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <br />

      <input
        placeholder="Description"
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />
      <br />

      <input
        placeholder="Skills (React,Python)"
        onChange={(e) =>
          setForm({ ...form, skills_required: e.target.value })
        }
      />
      <br />

      <input
        placeholder="Team Size"
        onChange={(e) => setForm({ ...form, team_size: e.target.value })}
      />
      <br />

      <input
        type="date"
        onChange={(e) => setForm({ ...form, deadline: e.target.value })}
      />
      <br />

      <button onClick={createProject}>Create Project</button>
    </div>
  );
}