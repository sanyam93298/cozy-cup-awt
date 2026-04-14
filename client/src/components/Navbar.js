import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [, setCount] = useState(0);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cafe-cart") || "[]");
    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    setCount(total);
  }, []);

  return (
    <header className="topbar container nav">
      <div className="brand">Cozy Cup ☕</div>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>

        {/* 🛒 Cart with count */}
        <Link to="/cart">Cart</Link>

        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login-admin">Admin</Link>
      </nav>
    </header>
  );
}

export default Navbar;