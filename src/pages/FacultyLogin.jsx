import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./FacultyLogin.css";

function FacultyLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (username.trim() !== "" && password === "123456") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", "faculty");
      localStorage.setItem("facultyName", username);

      navigate("/dashboard");
    } else {
      alert("Invalid Username or Password");
    }
  };

  return (
    <div className="login-container">
      {/* Back Button */}
      <button
        className="back-btn"
        onClick={() => navigate("/")}
      >
        ← Back
      </button>

      <form className="login-card" onSubmit={handleLogin}>
        <h1>Faculty Login</h1>

        <p>Login to continue</p>

        <input
          type="text"
          placeholder="Enter Faculty Name"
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

        <p className="demo-password">
          Demo Password: 123456
        </p>
      </form>
    </div>
  );
}

export default FacultyLogin;