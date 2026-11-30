
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./StudentLogin.css";

const API_URL = "https://academic-resource-management.onrender.com";

const initialStudent = {
  name: "",
  rollNo: "",
  email: "",
  branch: "",
  year: "",
  password: "",
  confirmPassword: "",
};

const StudentLogin = () => {
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [student, setStudent] = useState(initialStudent);

  const updateField = (e) => {
    const { name, value } = e.target;

    setStudent((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (!student.rollNo.trim() || !student.password) {
      alert("Please enter your roll number and password");
      return;
    }

    if (isRegister) {
      if (
        !student.name.trim() ||
        !student.email.trim() ||
        !student.branch ||
        !student.year ||
        !student.confirmPassword
      ) {
        alert("Please fill all registration fields");
        return;
      }

      if (student.password.length < 8) {
        alert("Password must contain at least 8 characters");
        return;
      }

      if (student.password !== student.confirmPassword) {
        alert("Passwords do not match");
        return;
      }
    }

    setLoading(true);

    try {
      const endpoint = isRegister
        ? `${API_URL}/student/register`
        : `${API_URL}/student/login`;

      const payload = isRegister
        ? {
            name: student.name.trim(),
            rollNo: student.rollNo.trim(),
            email: student.email.trim(),
            branch: student.branch,
            year: student.year,
            password: student.password,
          }
        : {
            rollNo: student.rollNo.trim(),
            password: student.password,
          };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Something went wrong");
      }

      if (isRegister) {
        alert("Registration successful! Please log in.");

        setStudent({
          ...initialStudent,
          rollNo: student.rollNo.trim().toUpperCase(),
        });

        setIsRegister(false);
        return;
      }

      const loggedInStudent = data.student;

      const studentProfile = {
        ...loggedInStudent,
        branch: loggedInStudent.branch || "",
        year: loggedInStudent.year || "",
      };

      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", "Student");

      localStorage.setItem("studentRollNo", studentProfile.rollNo);
      localStorage.setItem("studentName", studentProfile.name);
      localStorage.setItem("studentEmail", studentProfile.email);
      localStorage.setItem("studentId", String(studentProfile.id));

      localStorage.setItem(
        "studentProfile",
        JSON.stringify(studentProfile)
      );

      localStorage.setItem(
        `profile_${studentProfile.rollNo}`,
        JSON.stringify(studentProfile)
      );

      alert("Login successful!");

      navigate("/student-dashboard", {
        replace: true,
      });
    } catch (error) {
      console.error("Student authentication error:", error);
      alert(error.message || "Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  const toggleAuthMode = () => {
    setIsRegister((previous) => !previous);
    setStudent(initialStudent);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <button
          type="button"
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ← Back
        </button>

        <h1>{isRegister ? "Student Sign Up" : "Student Login"}</h1>

        <p className="login-subtitle">
          Academic Resource Management Portal
        </p>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <>
              <input
                type="text"
                name="name"
                placeholder="Enter Full Name"
                value={student.name}
                onChange={updateField}
                maxLength={150}
                autoComplete="name"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Enter Email Address"
                value={student.email}
                onChange={updateField}
                autoComplete="email"
                required
              />

              <select
                name="branch"
                value={student.branch}
                onChange={updateField}
                required
              >
                <option value="">Select Branch</option>
                <option value="CSE">Computer Science and Engineering (CSE)</option>
                <option value="IT">Information Technology (IT)</option>
                <option value="ECE">Electronics and Communication (ECE)</option>
                <option value="EEE">Electrical and Electronics (EEE)</option>
                <option value="CSM">Computer Science and Machine Learning (CSM)</option>
                <option value="CSD">Computer Science and Data Science (CSD)</option>
                <option value="Other">Other</option>
              </select>

              <select
                name="year"
                value={student.year}
                onChange={updateField}
                required
              >
                <option value="">Select Year</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>
            </>
          )}

          <input
            type="text"
            name="rollNo"
            placeholder="Enter Roll Number"
            value={student.rollNo}
            onChange={updateField}
            autoComplete="username"
            required
          />

          <input
            type="password"
            name="password"
            placeholder={
              isRegister
                ? "Create Your Password (minimum 8 characters)"
                : "Enter Password"
            }
            value={student.password}
            onChange={updateField}
            autoComplete={isRegister ? "new-password" : "current-password"}
            required
          />

          {isRegister && (
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Your Password"
              value={student.confirmPassword}
              onChange={updateField}
              autoComplete="new-password"
              required
            />
          )}

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : isRegister
                ? "Create Account"
                : "Login"}
          </button>
        </form>

        <div className="auth-switch">
          <p>
            {isRegister
              ? "Already have an account?"
              : "Don't have an account?"}
          </p>

          <button
            type="button"
            onClick={toggleAuthMode}
            disabled={loading}
          >
            {isRegister ? "Login Here" : "Sign Up Here"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentLogin;
