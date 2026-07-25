import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const username =
    localStorage.getItem("facultyName") || "Faculty";

  const facultyAccounts = [
    "swathi",
    "sana",
    "pooja",
    "faculty"
  ];

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    localStorage.removeItem("facultyName");

    navigate("/");
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">EduVault</div>

      {/* Navigation Links */}
      <ul className="nav-links">
        <li>
    <Link to="/dashboard">Dashboard</Link>
  </li>

        <li>
          <Link to="/home">Home</Link>
        </li>

        <li>
          <Link to="/about">About</Link>
        </li>

        <li>
          <Link to="/materials">Materials</Link>
        </li>

        <li>
          <Link to="/contact">Contact</Link>
        </li>
      </ul>

      {/* Right Section */}
      <div className="navbar-right">

        {/* Username Dropdown */}
        <div className="dropdown">

          <button
            className="user-btn"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            👤 {username} ▼
          </button>

          {showDropdown && (
            <div className="dropdown-menu">

              <div className="dropdown-title">
                Faculty Accounts
              </div>

              {facultyAccounts.map((faculty, index) => (
                <div
                  key={index}
                  className={
                    faculty === username
                      ? "faculty-item active"
                      : "faculty-item"
                  }
                >
                  {faculty}
                </div>
              ))}

            </div>
          )}

        </div>

        {/* Logout Button */}
        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>
    </nav>
  );
}

export default Navbar;