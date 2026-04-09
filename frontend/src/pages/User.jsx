
import { useEffect, useState } from "react";
import axios from "axios";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await axios.get("http://127.0.0.1:5000/users");
    setUsers(res.data);
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Delete user?")) return;
    await axios.delete(`http://127.0.0.1:5000/delete-user/${id}`);
    fetchUsers();
  };

  const toggleStatus = async (id) => {
    await axios.post("http://127.0.0.1:5000/toggle-user-status", {
      user_id: id
    });
    fetchUsers();
  };

  // 🔥 NEW ROLE CHANGE (Dropdown)
  const changeRole = async (id, role) => {
    await axios.post("http://127.0.0.1:5000/change-role", {
      user_id: id,
      role
    });
    fetchUsers();
  };

  const openEdit = (user) => {
    setEditUser(user);
  };

  const saveEdit = async () => {
    await axios.post("http://127.0.0.1:5000/update-user", {
      user_id: editUser._id,
      name: editUser.name,
      email: editUser.email,
      skills: editUser.skills
    });

    setEditUser(null);
    fetchUsers();
  };

  // 🔍 SEARCH FILTER
  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>Manage Users</h2>

      {/* 🔍 SEARCH */}
      <input
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: 20, padding: 5 }}
      />

      {/* ✏️ EDIT FORM */}
      {editUser && (
        <div style={{ border: "2px solid black", padding: 10, marginBottom: 20 }}>
          <h3>Edit User</h3>

          <input
            value={editUser.name}
            onChange={(e) =>
              setEditUser({ ...editUser, name: e.target.value })
            }
          />
          <br />

          <input
            value={editUser.email}
            onChange={(e) =>
              setEditUser({ ...editUser, email: e.target.value })
            }
          />
          <br />

          <input
            value={editUser.skills}
            onChange={(e) =>
              setEditUser({ ...editUser, skills: e.target.value })
            }
          />
          <br />

          <button onClick={saveEdit}>💾 Save</button>
          <button onClick={() => setEditUser(null)}>❌ Cancel</button>
        </div>
      )}

      {/* 👥 USERS LIST */}
      {filteredUsers.map((u) => (
        <div
          key={u._id}
          style={{
            border: "1px solid #ccc",
            margin: 10,
            padding: 10,
            borderRadius: 8
          }}
        >
          <p><b>Name:</b> {u.name}</p>
          <p><b>Email:</b> {u.email}</p>
          <p><b>Status:</b> {u.status}</p>

          {/* 🔥 ROLE DROPDOWN */}
          <select
            value={u.role}
            onChange={(e) => changeRole(u._id, e.target.value)}
          >
            <option value="employee">Employee</option>
            <option value="techlead">TechLead</option>
            <option value="admin">Admin</option>
          </select>

          <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
            <button onClick={() => openEdit(u)}>✏️ Edit</button>
            <button onClick={() => deleteUser(u._id)}>❌ Delete</button>
            <button onClick={() => toggleStatus(u._id)}>
              {u.status === "active" ? "Deactivate" : "Activate"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}