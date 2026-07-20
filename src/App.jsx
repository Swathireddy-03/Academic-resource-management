import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import LoginSelection from "./pages/LoginSelection";
import FacultyLogin from "./pages/FacultyLogin";
import StudentLogin from "./pages/StudentLogin";

import Navbar from "./components/Navbar";
import StudentNavbar from "./components/StudentNavbar";

import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import About from "./pages/About";
import Materials from "./pages/Materials";
import CategoryFiles from "./pages/CategoryFiles";
import Contact from "./pages/Contact";
import Messages from "./pages/Messages";

import StudentDashboard from "./pages/StudentDashboard";
import StudentProfile from "./pages/StudentProfile";
import StudentFiles from "./pages/StudentFiles";

import "./App.css";

function App() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const location = useLocation();

  const ProtectedRoute = ({ children }) => {
    return isLoggedIn ? children : <Navigate to="/" replace />;
  };

  const hideNavbar =
    location.pathname === "/" ||
    location.pathname === "/faculty-login" ||
    location.pathname === "/student-login" ||
    location.pathname === "/dashboard" ||
    location.pathname === "/student-dashboard";

  const isStudentPage =
    location.pathname === "/student-profile" ||
    location.pathname === "/student-files";

  const isFacultyPage =
    location.pathname === "/home" ||
    location.pathname === "/about" ||
    location.pathname === "/materials" ||
    location.pathname.startsWith("/materials/") ||
    location.pathname === "/contact" ||
    location.pathname === "/messages";

  return (
    <div className="layout">
      {!hideNavbar && isLoggedIn && isFacultyPage && <Navbar />}

      {!hideNavbar && isLoggedIn && isStudentPage && <StudentNavbar />}

      <div className="page-content">
        <Routes>
          <Route path="/" element={<LoginSelection />} />
          <Route path="/faculty-login" element={<FacultyLogin />} />
          <Route path="/student-login" element={<StudentLogin />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          <Route
            path="/about"
            element={
              <ProtectedRoute>
                <About />
              </ProtectedRoute>
            }
          />

          <Route
            path="/materials"
            element={
              <ProtectedRoute>
                <Materials />
              </ProtectedRoute>
            }
          />

          <Route
            path="/materials/:category"
            element={
              <ProtectedRoute>
                <CategoryFiles />
              </ProtectedRoute>
            }
          />

          <Route
            path="/contact"
            element={
              <ProtectedRoute>
                <Contact />
              </ProtectedRoute>
            }
          />

          <Route
            path="/messages"
            element={
              <ProtectedRoute>
                <Messages />
              </ProtectedRoute>
            }
          />

          <Route
            path="/student-dashboard"
            element={
              <ProtectedRoute>
                <StudentDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/student-profile"
            element={
              <ProtectedRoute>
                <StudentProfile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/student-files"
            element={
              <ProtectedRoute>
                <StudentFiles />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;