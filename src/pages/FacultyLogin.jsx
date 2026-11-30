
import { useState } from "react";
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
      localStorage.setItem("facultyName", username.trim());

      navigate("/dashboard");
    } else {
      alert("Invalid Username or Password");
    }
  };

  return (
    <div className="faculty-login-container">
      <form className="faculty-login-card" onSubmit={handleLogin}>

        <button
          type="button"
          className="faculty-back-btn"
          onClick={() => navigate("/")}
        >
          ← Back
        </button>

        <h1>Faculty Login</h1>

        <p className="faculty-subtitle">
          Login to continue
        </p>

        <input
          type="text"
          placeholder="Enter Faculty Name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />

        <button type="submit" className="faculty-login-btn">
          Login
        </button>

        <p className="faculty-demo-password">
          Demo Password: 123456
        </p>

      </form>
    </div>
  );
}

export default FacultyLogin;
