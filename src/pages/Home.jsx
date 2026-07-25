import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import developersLogo from "../assets/developers-logo.jpeg";

const Home = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
  }, []);

  return (
    <div className={`home-container ${show ? "show" : ""}`}>
      
      {/* Hero Section */}
      <div className="hero-section">
        <h1> Welcome to EduVault</h1>

        <p>
          Academic Resource Management Portal
          for students and educators.
        </p>

       
      </div>

      {/* Features Section */}
      <div className="home-grid">

        <div className="home-card">
          <h2>📊 PowerPoint PPTs</h2>
          <p>
            Store and manage presentation
            materials securely.
          </p>
        </div>

        <div className="home-card">
          <h2>📝 Lecture Notes</h2>
          <p>
            Organize class notes and
            study content efficiently.
          </p>
        </div>

        <div className="home-card">
          <h2>📖 Textbook Documents</h2>
          <p>
            Maintain digital textbooks
            in one location.
          </p>
        </div>

        <div className="home-card">
          <h2>🧪 Lab Manual Materials</h2>
          <p>
            Access laboratory guides
            and practical documents.
          </p>
        </div>

      </div>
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
  );
};

export default Home;