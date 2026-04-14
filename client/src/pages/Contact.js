import React, { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.length < 3) {
      alert("Enter valid name");
      return;
    }

    if (!email.includes("@")) {
      alert("Enter valid email");
      return;
    }

    if (message.length < 10) {
      alert("Message must be at least 10 characters");
      return;
    }

    alert("Message sent successfully 🎉");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <main className="container">

      {/* 📞 HEADER */}
      <h2>Contact Us</h2>
      <p className="muted">
        Have questions or feedback? We'd love to hear from you!
      </p>

      {/* 📝 FORM */}
      <div style={{ display: "flex", gap: "30px", flexWrap: "wrap", marginTop: "20px" }}>

        <form onSubmit={handleSubmit} style={{ flex: 1, minWidth: "280px" }}>
          <label>Name</label>
          <input 
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>Email</label>
          <input 
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Message</label>
          <textarea 
            rows="5"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          ></textarea>

          <button className="big-btn" style={{ marginTop: "10px" }}>
            Send Message
          </button>
        </form>

        {/* 📍 INFO SECTION */}
        <div className="card" style={{ flex: 1, minWidth: "250px" }}>
          <h3>Visit Us</h3>
          <p>📍 MG Road, City Center</p>
          <p>🕒 8:00 AM — 10:00 PM</p>
          <p>📞 +91 98765 43210</p>
          <p>📧 cozycup@gmail.com</p>

          <h4 style={{ marginTop: "15px" }}>Follow Us</h4>
          <p>📸 Instagram: @cozycup</p>
          <p>👍 Facebook: Cozy Cup Café</p>
        </div>

      </div>

      {/* 🗺️ MAP (Optional but cool) */}
      <div style={{ marginTop: "30px" }}>
        <iframe
          title="map"
          width="100%"
          height="300"
          style={{ border: 0, borderRadius: "10px" }}
          loading="lazy"
          src="https://www.google.com/maps?q=coffee+shop&output=embed"
        ></iframe>
      </div>

    </main>
  );
}

export default Contact;