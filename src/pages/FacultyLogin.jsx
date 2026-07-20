import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./FacultyLogin.css";

function FacultyLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const facultyAccounts = [
      {
        username: "swathi",
        password: "1234",
      },
      {
        username: "sana",
        password: "1234",
      },
      {
        username: "pooja",
        password: "1234",
      },
      {
        username: "faculty",
        password: "admin",
      },
    ];

    const validFaculty = facultyAccounts.find(
      (faculty) =>
        faculty.username === username &&
        faculty.password === password
    );

    if (validFaculty) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", "faculty");

      // Save logged in faculty name
      localStorage.setItem(
        "facultyName",
        validFaculty.username
      );

      navigate("/dashboard");
    } else {
      alert("Invalid Username or Password");
    }
  };

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleLogin}>
        <h1>Faculty Login</h1>

        <p>Login to continue</p>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="login-btn">
          Login
        </button>
      </form>
    </div>
  );
}

export default FacultyLogin;