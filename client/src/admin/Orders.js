import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/orders")
      .then(res => res.json())
      .then(data => setOrders(data));
  }, []);

  return (
    <div className="container">
      <h2>Customer Orders</h2>

      <button className="big-btn ghost" onClick={() => navigate("/admin")}>
        ⬅ Back
      </button>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        <table className="table" style={{ marginTop: "20px" }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Total</th>
              <th>Items</th>
            </tr>
          </thead>

          <tbody>
            {orders.map(o => (
              <tr key={o._id}>
                <td>{o.name}</td>
                <td>{o.email}</td>
                <td>₹{o.total}</td>
                <td>
                  {o.items.map((i, idx) => (
                    <div key={idx}>
                      {i.name} x {i.qty}
                    </div>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminOrders;