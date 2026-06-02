import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = () => {
    // 👇 SIMPLE ADMIN LOGIN (for project only)
    if (email === "admin@pizza.com" && password === "admin123") {
      navigate("/admin");
    } else {
      alert("Invalid Admin Login");
    }
  };

  return (
    <div style={page}>
      <div style={box}>
        <h2>👨‍💼 Admin Login</h2>

        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          style={input}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          style={input}
        />

        <button onClick={login} style={btn}>
          Login
        </button>
      </div>
    </div>
  );
}

const page = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "url('/pp.png') center/cover",
  color: "white",
};

const box = {
  background: "#222",
  padding: "30px",
  borderRadius: "10px",
  width: "300px",
};

const input = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
};

const btn = {
  width: "100%",
  padding: "10px",
  background: "red",
  color: "black",
  border: "none",
};