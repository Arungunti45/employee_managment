import { useEffect, useState } from "react";
import axios from "axios";

export default function Notifications() {
  const [notes, setNotes] = useState([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    const res = await axios.get(
      `http://127.0.0.1:5000/notifications/${userId}`
    );
    setNotes(res.data);
  };

  return (
    <div>
      <h2>Notifications</h2>

      {notes.map((n, i) => (
        <p key={i}>{n.message}</p>
      ))}
    </div>
  );
}