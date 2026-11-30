
import { useEffect, useState } from "react";
import "./StudentProfile.css";
import studentImg from "../assets/student.jpeg";
import developersLogo from "../assets/developers-logo.jpeg";

function StudentProfile() {
  const [editMode, setEditMode] = useState(false);

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("profileTheme") === "dark"
  );

  const studentRollNo = localStorage.getItem("studentRollNo") || "";

  const [student, setStudent] = useState(() => {
    const savedProfile = localStorage.getItem("studentProfile");

    const profileByRollNo = studentRollNo
      ? localStorage.getItem(`profile_${studentRollNo}`)
      : null;

    try {
      const parsedProfile = profileByRollNo
        ? JSON.parse(profileByRollNo)
        : savedProfile
          ? JSON.parse(savedProfile)
          : null;

      return {
        name:
          parsedProfile?.name ||
          localStorage.getItem("studentName") ||
          "Student",
        email:
          parsedProfile?.email ||
          localStorage.getItem("studentEmail") ||
          "",
        rollNo: parsedProfile?.rollNo || studentRollNo,
        branch: parsedProfile?.branch || "",
        year: parsedProfile?.year || "",
        downloads:
          Number(localStorage.getItem(`downloadCount_${studentRollNo}`)) || 0,
        favourites:
          Number(localStorage.getItem(`favoriteCount_${studentRollNo}`)) || 0,
      };
    } catch (error) {
      console.error("Profile loading error:", error);

      return {
        name: localStorage.getItem("studentName") || "Student",
        email: localStorage.getItem("studentEmail") || "",
        rollNo: studentRollNo,
        branch: "",
        year: "",
        downloads: 0,
        favourites: 0,
      };
    }
  });

  useEffect(() => {
    localStorage.setItem("profileTheme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    const updateStats = () => {
      setStudent((currentStudent) => ({
        ...currentStudent,
        downloads:
          Number(localStorage.getItem(`downloadCount_${studentRollNo}`)) || 0,
        favourites:
          Number(localStorage.getItem(`favoriteCount_${studentRollNo}`)) || 0,
      }));
    };

    window.addEventListener("focus", updateStats);

    return () => {
      window.removeEventListener("focus", updateStats);
    };
  }, [studentRollNo]);

  const updateStudentField = (field, value) => {
    setStudent((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const saveProfile = () => {
    const updatedProfile = {
      ...student,
      rollNo: studentRollNo,
    };

    setStudent(updatedProfile);

    localStorage.setItem(
      `profile_${studentRollNo}`,
      JSON.stringify(updatedProfile)
    );

    localStorage.setItem(
      "studentProfile",
      JSON.stringify(updatedProfile)
    );

    localStorage.setItem("studentName", updatedProfile.name);
    localStorage.setItem("studentEmail", updatedProfile.email);

    setEditMode(false);
    alert("Profile updated successfully!");
  };

  return (
    <div className={`student-profile-page ${darkMode ? "dark" : ""}`}>
      <h1>Student Profile</h1>

      <button
        className="theme-btn"
        onClick={() => setDarkMode((previous) => !previous)}
      >
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <div className="profile-card">
        <div className="student-image">
          <img src={studentImg} alt="Student" />
        </div>

        <div className="profile-details">
          <h2>{student.name}</h2>

          <h3>
            {student.branch || "Student"}
            {student.year ? ` • ${student.year}` : ""}
          </h3>

          {editMode ? (
            <>
              <div className="profile-item">
                <label>Name</label>
                <input
                  value={student.name}
                  onChange={(e) =>
                    updateStudentField("name", e.target.value)
                  }
                  required
                />
              </div>

              <div className="profile-item">
                <label>Email</label>
                <input
                  type="email"
                  value={student.email}
                  onChange={(e) =>
                    updateStudentField("email", e.target.value)
                  }
                />
              </div>

              <div className="profile-item">
                <label>Roll Number</label>
                <input value={student.rollNo} readOnly />
              </div>

              <div className="profile-item">
                <label>Branch</label>
                <input
                  value={student.branch}
                  onChange={(e) =>
                    updateStudentField("branch", e.target.value)
                  }
                  placeholder="Enter Branch"
                />
              </div>

              <div className="profile-item">
                <label>Year</label>
                <select
                  value={student.year}
                  onChange={(e) =>
                    updateStudentField("year", e.target.value)
                  }
                >
                  <option value="">Select Year</option>
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>
              </div>
            </>
          ) : (
            <>
              <div className="profile-item">
                <label>📧 Email</label>
                <p>{student.email || "Not provided"}</p>
              </div>

              <div className="profile-item">
                <label>🎓 Roll Number</label>
                <p>{student.rollNo || "Not provided"}</p>
              </div>

              <div className="profile-item">
                <label>🏛 Branch</label>
                <p>{student.branch || "Not provided"}</p>
              </div>

              <div className="profile-item">
                <label>📚 Year</label>
                <p>{student.year || "Not provided"}</p>
              </div>
            </>
          )}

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
            onClick={() =>
              editMode ? saveProfile() : setEditMode(true)
            }
          >
            {editMode ? "💾 Save Profile" : "✏ Edit Profile"}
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

export default StudentProfile;
