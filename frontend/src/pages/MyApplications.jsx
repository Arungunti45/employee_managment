import { useEffect, useState } from "react";
import axios from "axios";

export default function MyApplications() {
  const [apps, setApps] = useState([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetchApps();
  }, []);

  const fetchApps = async () => {
    const res = await axios.get(
      `http://127.0.0.1:5000/my-applications/${userId}`
    );
    setApps(res.data);
  };

  return (
    <div>
      <h2>My Applications</h2>

      {apps.length === 0 && <p>No applications yet</p>}

      {apps.map((a) => (
        <div key={a._id} style={{ border: "1px solid", margin: 10 }}>
          <p>Project: {a.project_name}</p>
<p>Match: {a.match}%</p>
<p>Status: {a.status}</p>
        </div>
      ))}
    </div>
  );
}