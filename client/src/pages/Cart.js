import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cafe-cart") || "[]");
    setCart(data);
  }, []);

  const updateQty = (index, action) => {
    let updated = [...cart];

    if (action === "plus") updated[index].qty++;

    if (action === "minus") {
      if (updated[index].qty > 1) {
        updated[index].qty--;
      } else {
        updated.splice(index, 1);
      }
    }

    setCart(updated);
    localStorage.setItem("cafe-cart", JSON.stringify(updated));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="container">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <h3 style={{ textAlign: "center" }}>🛒 Your cart is empty</h3>
      ) : (
        <>
          {/* 📊 Total Items */}
          <h4>
            Total Items: {cart.reduce((sum, i) => sum + i.qty, 0)}
          </h4>

          <table className="table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Total</th>
              </tr>
            </thead>

            <tbody>
              {cart.map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>₹{item.price}</td>

                  <td>
                    <button
                      className="btn-inline"
                      onClick={() => updateQty(index, "minus")}
                    >
                      -
                    </button>

                    <span style={{ margin: "0 10px" }}>
                      {item.qty}
                    </span>

                    <button
                      className="btn-inline"
                      onClick={() => updateQty(index, "plus")}
                    >
                      +
                    </button>
                  </td>

                  <td>₹{item.price * item.qty}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>Total: ₹{total}</h3>

          <button className="big-btn" onClick={() => navigate("/checkout")}>
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;