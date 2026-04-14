import React, { useState } from "react";

function Checkout() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleOrder = async (e) => {
    e.preventDefault();

    const cart = JSON.parse(localStorage.getItem("cafe-cart") || "[]");

    // 🚫 Prevent empty order
    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }

    if (!name || !email) {
      alert("Fill all details");
      return;
    }

    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

    const orderData = {
      name,
      email,
      phone: "1234567890",
      items: cart,
      total
    };

    try {
      await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(orderData)
      });

      alert(`Order placed successfully 🎉\nTotal: ₹${total}`);

      // 🧹 Clear cart
      localStorage.removeItem("cafe-cart");

      // 🔄 Redirect to home
      window.location.href = "/";

    } catch (err) {
      console.log(err);
      alert("Error placing order");
    }
  };

  return (
    <div className="container">
      <h2>Checkout</h2>

      <form onSubmit={handleOrder} style={{ maxWidth: "400px" }}>
        
        <label>Name</label>
        <input
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Email</label>
        <input
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="big-btn" type="submit">
          Place Order
        </button>

      </form>
    </div>
  );
}

export default Checkout;