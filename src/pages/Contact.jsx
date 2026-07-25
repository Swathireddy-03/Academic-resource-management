import { useState } from "react";
import { Link } from "react-router-dom";
import "./Contact.css";
import developersLogo from "../assets/developers-logo.jpeg";

const API_URL = "https://academic-resource-management.onrender.com";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      form.name.trim() === "" ||
      form.email.trim() === "" ||
      form.message.trim() === ""
    ) {
      alert("⚠️ Please fill in all fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(form.email)) {
      alert("⚠️ Please enter a valid email address.");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        alert("✅ Message Sent Successfully");

        setForm({
          name: "",
          email: "",
          message: "",
        });
      } else {
        alert(data.message || "❌ Failed to send message.");
      }
    } catch (err) {
      console.log(err);
      alert("❌ Server Error");
    }
  };

  return (
    <div className="contact-container">
      <div className="glass contact-card">
        <h1>📞 Contact Us</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
            required
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            value={form.message}
            onChange={(e) =>
              setForm({
                ...form,
                message: e.target.value,
              })
            }
            required
          />

          <button type="submit" className="btn">
            Send Message ✉️
          </button>
        </form>

        <Link to="/Messages">
          <button
            type="button"
            className="btn"
            style={{ marginTop: "15px" }}
          >
            📨 View Messages
          </button>
        </Link>

        <footer className="footer">
          <div className="developers-logo-container">
            <img
              src={developersLogo}
              alt="Developers Logo"
              className="developers-logo"
            />
          </div>

          <p className="footer-text">
            © {new Date().getFullYear()} EduVault. All Rights Reserved.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Contact;