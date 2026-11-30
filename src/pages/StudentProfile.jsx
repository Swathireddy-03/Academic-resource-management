
import { useState, useEffect } from "react";
import "./StudentProfile.css";
import studentImg from "../assets/student.jpeg";
import developersLogo from "../assets/developers-logo.jpeg";

function StudentProfile() {
  const [editMode, setEditMode] = useState(false);

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("profileTheme") === "dark"
  );

  // Logged-in student
  const studentRollNo =
    localStorage.getItem("studentRollNo") || "student";

  // Load saved profile
  const savedProfile = JSON.parse(
    localStorage.getItem(`profile_${studentRollNo}`)
  );

  const [student, setStudent] = useState(
    savedProfile || {
      name: "Swathi Reddy",
      email: "student@gmail.com",
      rollNo: studentRollNo,
      branch: "Computer Science",
      year: "3rd Year",

      downloads:
        Number(
          localStorage.getItem(
            `downloadCount_${studentRollNo}`
          )
        ) || 0,

      favourites:
        Number(
          localStorage.getItem(
            `favoriteCount_${studentRollNo}`
          )
        ) || 0,
    }
  );

  // Save theme preference
  useEffect(() => {
    localStorage.setItem(
      "profileTheme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  // Refresh download and favourite counts
  useEffect(() => {
    const updateStats = () => {
      setStudent((currentStudent) => {
        const profile =
          JSON.parse(
            localStorage.getItem(
              `profile_${studentRollNo}`
            )
          ) || currentStudent;

        return {
          ...profile,

          downloads:
            Number(
              localStorage.getItem(
                `downloadCount_${studentRollNo}`
              )
            ) || 0,

          favourites:
            Number(
              localStorage.getItem(
                `favoriteCount_${studentRollNo}`
              )
            ) || 0,
        };
      });
    };

    window.addEventListener("focus", updateStats);

    return () => {
      window.removeEventListener("focus", updateStats);
    };
  }, [studentRollNo]);

  // Save profile
  const saveProfile = () => {
    localStorage.setItem(
      `profile_${studentRollNo}`,
      JSON.stringify(student)
    );

    setEditMode(false);
  };

  return (
    <div
      className={`student-profile-page ${
        darkMode ? "dark" : ""
      }`}
    >
      <h1>Student Profile</h1>

      <button
        className="theme-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <div className="profile-card">
        <div className="student-image">
          <img src={studentImg} alt="Student" />
        </div>

        <div className="profile-details">
          <h2>{student.name}</h2>

          <h3>Computer Science Student</h3>

          {editMode ? (
            <>
              <div className="profile-item">
                <label>Name</label>
                <input
                  value={student.name}
                  onChange={(e) =>
                    setStudent({
                      ...student,
                      name: e.target.value,
                    })
                  }
                />
              </div>

              <div className="profile-item">
                <label>Email</label>
                <input
                  value={student.email}
                  onChange={(e) =>
                    setStudent({
                      ...student,
                      email: e.target.value,
                    })
                  }
                />
              </div>

              <div className="profile-item">
                <label>Roll Number</label>
                <input
                  value={student.rollNo}
                  readOnly
                />
              </div>

              <div className="profile-item">
                <label>Branch</label>
                <input
                  value={student.branch}
                  onChange={(e) =>
                    setStudent({
                      ...student,
                      branch: e.target.value,
                    })
                  }
                />
              </div>

              <div className="profile-item">
                <label>Year</label>
                <input
                  value={student.year}
                  onChange={(e) =>
                    setStudent({
                      ...student,
                      year: e.target.value,
                    })
                  }
                />
              </div>
            </>
          ) : (
            <>
              <div className="profile-item">
                <label>📧 Email</label>
                <p>{student.email}</p>
              </div>

              <div className="profile-item">
                <label>🎓 Roll Number</label>
                <p>{student.rollNo}</p>
              </div>

              <div className="profile-item">
                <label>🏛 Branch</label>
                <p>{student.branch}</p>
              </div>

              <div className="profile-item">
                <label>📚 Year</label>
                <p>{student.year}</p>
              </div>
            </>
          )}

          {/* Stats */}
          <div className="stats">
            <div className="stat-card">
              <h2>⬇️ {student.downloads}</h2>
              <p>Downloads</p>
            </div>

            <div className="stat-card">
              <h2>❤️ {student.favourites}</h2>
              <p>Favourite Files</p>
            </div>
          </div>

          <button
            className="change-btn"
            onClick={() => {
              if (editMode) {
                saveProfile();
              } else {
                setEditMode(true);
              }
            }}
          >
            {editMode ? "💾 Save Profile" : "✏ Edit Profile"}
          </button>
        </div>
      </div>

      {/* Footer */}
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

export default StudentProfile;
