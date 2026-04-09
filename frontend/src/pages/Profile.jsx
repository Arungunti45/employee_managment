import { useEffect, useState } from "react";
import axios from "axios";

export default function Profile() {
  const [user, setUser] = useState({});
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const res = await axios.get(`http://127.0.0.1:5000/profile/${userId}`);
    setUser(res.data);
  };

  return (
    <div>
      <h2>My Profile</h2>

      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Role:</b> {user.role}</p>
      <p><b>Skills:</b> {user.skills}</p>
      <p><b>Status:</b> {user.status}</p>
    </div>
  );
}