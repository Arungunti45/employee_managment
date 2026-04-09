import { useState } from "react";
import axios from "axios";

export default function WorkLog() {
  const [form, setForm] = useState({
    project_id: "",
    hours: "",
    description: "",
    date: "",
  });

  const userId = localStorage.getItem("userId");

  const submitLog = async () => {
    await axios.post("http://127.0.0.1:5000/work-log", {
      user_id: userId,
      project_id: form.project_id,
      hours: form.hours,
      description: form.description,
      date: form.date,
    });

    alert("Work Logged ✅");
  };

  return (
    <div>
      <h2>Work Log</h2>

      <input
        placeholder="Project ID"
        onChange={(e) => setForm({ ...form, project_id: e.target.value })}
      />
      <br />

      <input
        placeholder="Hours"
        onChange={(e) => setForm({ ...form, hours: e.target.value })}
      />
      <br />

      <input
        placeholder="Task Description"
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />
      <br />

      <input
        type="date"
        onChange={(e) => setForm({ ...form, date: e.target.value })}
      />
      <br />

      <button onClick={submitLog}>Submit</button>
    </div>
  );
}