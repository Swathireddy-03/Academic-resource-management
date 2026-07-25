import React from "react";
import { useNavigate } from "react-router-dom";
import { FaChalkboardTeacher, FaUserGraduate } from "react-icons/fa";
import logo from "../assets/logo.jpeg";
import "./LoginSelection.css";
import developersLogo from "../assets/developers-logo.jpeg";

function LoginSelection() {
  const navigate = useNavigate();

  return (
    <div className="selection-page">
      <div className="selection-container">

        {/* Logo */}
        <div className="logo-circle">
          <img
            src={logo}
            alt="EduVault Logo"
            className="logo-image"
          />
        </div>

        <h1 className="brand-name">EduVault</h1>

        <p className="tagline">
          Learn • Share • Achieve
        </p>

        <h2 className="welcome">
          Welcome to EduVault
        </h2>

        <div className="cards-container">

          {/* Faculty Card */}
          <div
            className="role-card"
            onClick={() => navigate("/faculty-login")}
          >
            <div className="role-icon">
              <FaChalkboardTeacher />
            </div>

            <h3>Faculty</h3>

            <p>
              Upload and manage academic resources
            </p>

            <button>
              Continue →
            </button>
          </div>

          {/* Student Card */}
          <div
            className="role-card"
            onClick={() => navigate("/student-login")}
          >
            <div className="role-icon">
              <FaUserGraduate />
            </div>

            <h3>Student</h3>

            <p>
              Access notes, PPTs and study materials
            </p>

            <button>
              Continue →
            </button>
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
    </div>
  );
}

export default LoginSelection;