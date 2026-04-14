import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginCustomer() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email) {
      alert("Enter email");
      return;
    }

    if (password.length < 8) {
      alert("Password must be at least 8 characters");
      return;
    }

    // Save user in localStorage
    localStorage.setItem("customerEmail", email);
    localStorage.setItem("customerName", email.split("@")[0]);

    alert("Login successful!");
    navigate("/");
  };

  return (
    <div className="container">
      <h2>Customer Login</h2>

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

export default LoginCustomer;