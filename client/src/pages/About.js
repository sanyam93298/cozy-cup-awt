import React from "react";

function About() {
  return (
    <div className="container">

      {/* HEADING */}
      <h2>About Cozy Cup ☕</h2>

      {/* INTRO */}
      <p style={{ marginTop: "10px", lineHeight: "1.6" }}>
        Cozy Cup is more than just a café — it's a place where comfort meets flavor. 
        Founded in 2020, we aim to provide a warm and relaxing environment where people 
        can enjoy freshly brewed coffee, delicious snacks, and unforgettable moments.
      </p>

      {/* MISSION */}
      <h3 style={{ marginTop: "25px" }}>🎯 Our Mission</h3>
      <p className="muted">
        To serve high-quality coffee and food while creating a cozy and welcoming 
        atmosphere for everyone.
      </p>

      {/* FEATURES */}
      <h3 style={{ marginTop: "25px" }}>✨ What Makes Us Special</h3>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "15px",
        marginTop: "15px"
      }}>
        <div className="card">
          <h4>☕ Premium Coffee</h4>
          <p className="muted">
            We use high-quality beans sourced from trusted farms.
          </p>
        </div>

        <div className="card">
          <h4>🍰 Fresh Bakery</h4>
          <p className="muted">
            All pastries and desserts are freshly prepared daily.
          </p>
        </div>

        <div className="card">
          <h4>🎶 Cozy Ambience</h4>
          <p className="muted">
            A peaceful environment perfect for study, work, or relaxation.
          </p>
        </div>
      </div>

      {/* TEAM */}
      <h3 style={{ marginTop: "30px" }}>👨‍🍳 Our Team</h3>
      <p className="muted">
        Our passionate baristas and chefs work hard to deliver the best experience 
        with every cup and every bite.
      </p>

      {/* VISIT */}
      <h3 style={{ marginTop: "30px" }}>📍 Visit Us</h3>
      <div className="card">
        <p><strong>Cozy Cup Café</strong></p>
        <p>118 MG Road, Your City</p>
        <p>🕒 8:00 AM — 10:00 PM</p>
        <p>📞 +91 98765 43210</p>
      </div>

    </div>
  );
}

export default About;