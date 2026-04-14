import React, { useEffect, useState } from "react";

function Menu() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data));

    const savedCart = JSON.parse(localStorage.getItem("cafe-cart") || "[]");
    setCart(savedCart);
  }, []);

  const updateCart = (product, action) => {
    let updatedCart = [...cart];
    const index = updatedCart.findIndex(i => i._id === product._id);

    if (action === "add") {
      if (index !== -1) {
        updatedCart[index].qty += 1;
      } else {
        updatedCart.push({ ...product, qty: 1 });
      }
    }

    if (action === "plus") {
      updatedCart[index].qty += 1;
    }

    if (action === "minus") {
      if (updatedCart[index].qty > 1) {
        updatedCart[index].qty -= 1;
      } else {
        updatedCart.splice(index, 1);
      }
    }

    setCart(updatedCart);
    localStorage.setItem("cafe-cart", JSON.stringify(updatedCart));
  };

  const getQty = (id) => {
    const item = cart.find(i => i._id === id);
    return item ? item.qty : 0;
  };

  return (
    <div className="container">
      <h2>Menu</h2>

      <div className="menu-grid">
        {products.map(p => {
          const qty = getQty(p._id);

          return (
            <div className="card" key={p._id}>
              <img src={p.img} alt="" />
              <h3>{p.name}</h3>
              <p>₹{p.price}</p>

              {qty > 0 ? (
  <div style={{ marginTop: "10px" }}>
    <button
      className="btn-inline"
      onClick={() => updateCart(p, "minus")}
    >
      -
    </button>

    <span style={{ margin: "0 10px", fontWeight: "bold" }}>
      {qty}
    </span>

    <button
      className="btn-inline"
      onClick={() => updateCart(p, "plus")}
    >
      +
    </button>
  </div>
) : (
  <button
    className="btn-inline"
    onClick={() => updateCart(p, "add")}
  >
    Add
  </button>
)}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Menu;