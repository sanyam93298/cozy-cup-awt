import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">

      {/* 🔥 HERO SECTION */}
      <div className="hero">
        <h1>Exquisite flavors, timeless moments ☕</h1>
        <p>Relax, unwind and enjoy your perfect cup at Cozy Cup.</p>

        <div style={{ marginTop: "15px" }}>
          <button
            className="big-btn"
            onClick={() => navigate("/menu")}
          >
            View Menu
          </button>

          <button
            className="big-btn ghost"
            onClick={() => navigate("/cart")}
            style={{ marginLeft: "10px" }}
          >
            View Cart
          </button>
        </div>
      </div>

      {/* ⭐ SPECIAL ITEMS */}
      <h2 style={{ marginTop: "30px" }}>Our Specialities</h2>

      <div className="menu-grid">

        <div className="card">
          <img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93" alt="" />
          <h3>Cappuccino</h3>
          <p className="muted">Smooth, bold & aromatic</p>
          <div className="price">₹150</div>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1528735602780-2552fd46c7af" alt="" />
          <h3>Sandwich</h3>
          <p className="muted">Fresh & tasty delight</p>
          <div className="price">₹120</div>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c" alt="" />
          <h3>Brownie</h3>
          <p className="muted">Chocolate heaven</p>
          <div className="price">₹90</div>
        </div>

      </div>

      {/* 💡 WHY CHOOSE US */}
      <h2 style={{ marginTop: "40px" }}>Why Choose Us?</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "16px",
        marginTop: "16px"
      }}>
        <div className="card">
          <h3>☕ Premium Coffee</h3>
          <p className="muted">Best quality beans sourced globally.</p>
        </div>

        <div className="card">
          <h3>🍰 Fresh Bakery</h3>
          <p className="muted">Prepared fresh every day.</p>
        </div>

        <div className="card">
          <h3>🎶 Cozy Ambience</h3>
          <p className="muted">Perfect place to relax and chill.</p>
        </div>
      </div>

      {/* ⭐ REVIEWS */}
      <h2 style={{ marginTop: "40px" }}>Customer Reviews</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "16px",
        marginTop: "16px"
      }}>
        <div className="card">
          <h3>⭐ 4.8 / 5</h3>
          <p>"Amazing place! Love the coffee."</p>
          <p className="muted">— Priya</p>
        </div>

        <div className="card">
          <h3>⭐ 4.7 / 5</h3>
          <p>"My daily go-to café!"</p>
          <p className="muted">— Rahul</p>
        </div>

        <div className="card">
          <h3>⭐ 4.9 / 5</h3>
          <p>"Best cold coffee ever!"</p>
          <p className="muted">— Aditi</p>
        </div>
      </div>

      {/* 📍 VISIT US */}
      <h2 style={{ marginTop: "40px" }}>Visit Us</h2>

      <div className="card" style={{ padding: "20px" }}>
        <h3>Cozy Cup Café</h3>
        <p>📍 118 MG Road, Your City</p>
        <p>🕒 8:00 AM — 10:00 PM</p>
        <p>📞 +91 98765 43210</p>
      </div>

    </div>
  );
}

export default Home;