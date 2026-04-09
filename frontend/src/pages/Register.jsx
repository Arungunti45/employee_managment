import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "employee",
    skills: "",
  });

  const register = async () => {
    if (!form.name || !form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://127.0.0.1:5000/register", form);

      alert("Registered Successfully ✅");
      window.location.href = "/login";
    } catch (err) {
      console.log(err.response?.data);
      alert(err.response?.data?.error || "Error");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2 style={styles.title}>Register</h2>

        <input
          style={styles.input}
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          style={styles.input}
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <input
          style={styles.input}
          placeholder="Skills (comma separated)"
          onChange={(e) => setForm({ ...form, skills: e.target.value })}
        />

        <select
          style={styles.input}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="employee">Employee</option>
          <option value="techlead">Tech Lead</option>
          <option value="admin">Admin</option>
        </select>

        <button style={styles.button} onClick={register}>
          Register
        </button>

        <p
          style={styles.link}
          onClick={() => (window.location.href = "/login")}
        >
          Already have an account? Login
        </p>
      </div>
    </div>
  );
}

// ✅ Inline styles
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
  },
  box: {
    background: "#fff",
    padding: "30px",
    width: "320px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    textAlign: "center",
  },
  title: {
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    border: "1px solid #ccc",
    borderRadius: "6px",
    outline: "none",
  },
  button: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    background: "#667eea",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  link: {
    marginTop: "15px",
    color: "#667eea",
    cursor: "pointer",
  },
};