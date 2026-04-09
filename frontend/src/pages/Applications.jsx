import { useEffect, useState } from "react";
import axios from "axios";

export default function Applications() {
  const [apps, setApps] = useState([]);
  const role = localStorage.getItem("role");

  useEffect(() => {
    fetchApps();
  }, []);

  const fetchApps = async () => {
    const res = await axios.get("http://127.0.0.1:5000/applications");
    setApps(res.data);
  };

  const updateStatus = async (id, status) => {
    await axios.post("http://127.0.0.1:5000/update-application", {
      application_id: id,
      status: status,
    });

    alert("Updated!");
    fetchApps();
  };

  return (
    <div>
      <h2>Applications</h2>

      {apps.map((a) => (
        <div key={a._id} style={{ border: "1px solid", margin: 10 }}>
          <p>User ID: {a.user_id}</p>
          <p>Project ID: {a.project_id}</p>
          <p>Match: {a.match}%</p>
          <p>Status: {a.status}</p>

          {/* Only TechLead/Admin can update */}
          {(role === "techlead" || role === "admin") && (
            <>
              <button onClick={() => updateStatus(a._id, "Accepted")}>
                Accept
              </button>

              <button onClick={() => updateStatus(a._id, "Rejected")}>
                Reject
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}