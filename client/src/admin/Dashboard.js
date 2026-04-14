import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  // 🔐 Protect Admin Route
  useEffect(() => {
    const isAdmin = localStorage.getItem("admin");

    if (!isAdmin) {
      alert("Access denied!");
      window.location.href = "/admin-login";
    }
  }, []);

  return (
    <div className="container">
      <h2>Admin Dashboard 👨‍💼</h2>

      <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
        
        <button
          className="big-btn"
          onClick={() => navigate("/admin/products")}
        >
          Manage Products
        </button>

        <button
          className="big-btn ghost"
          onClick={() => navigate("/admin/orders")}
        >
          View Orders
        </button>

        {/* 🔓 Logout Button */}
        <button
          className="big-btn"
          onClick={() => {
            localStorage.removeItem("admin");
            window.location.href = "/";
          }}
        >
          Logout
        </button>

      </div>
    </div>
  );
}

export default Dashboard;