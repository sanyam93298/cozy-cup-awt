import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginAdmin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === "admin@cafe.com" && password === "admin123") {
      localStorage.setItem("admin", "true");
      alert("Admin login successful!");
      navigate("/admin");
    } else {
      alert("Invalid admin credentials");
    }
  };

  return (
    <div className="container">
      <h2>Admin Login</h2>

      <form onSubmit={handleLogin} style={{ maxWidth: "400px" }}>
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="big-btn" type="submit">
          Login
        </button>
      </form>
    </div>
  );
}

export default LoginAdmin;