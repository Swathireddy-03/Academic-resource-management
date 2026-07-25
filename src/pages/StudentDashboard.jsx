import React from "react";
import { useNavigate } from "react-router-dom";
import "./StudentDashboard.css";
import developersLogo from "../assets/developers-logo.jpeg";

function StudentDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <div className="student-dashboard">

      {/* Top Bar */}
      <div className="student-topbar">
        <button
          className="student-logout"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      {/* Hero Section */}
      <div className="hero-section">
        <h1 className="dashboard-title">
          EduVault Student Portal
        </h1>

        <p className="dashboard-subtitle">
          Learn • Explore • Download • Succeed
        </p>
      </div>

      {/* Student Role */}
      

      {/* Dashboard Cards */}
      <div className="student-cards">

        {/* Materials Card */}
        <div className="student-card">
          <h2>Available Materials</h2>

          <p>
            View PPTs, PDFs and study resources uploaded by faculty.
          </p>

          <button
            onClick={() => navigate("/student-files")}
          >
            PPTs & PDFs
          </button>
        </div>

        {/* Profile Card */}
        <div className="student-card">
          <h2>My Profile</h2>

          <p>
            View and manage your student profile details.
          </p>

          <button
            onClick={() => navigate("/student-profile")}
          >
            Profile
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
  );
}

export default StudentDashboard;