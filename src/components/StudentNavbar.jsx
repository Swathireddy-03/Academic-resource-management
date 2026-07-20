import { Link, useNavigate } from "react-router-dom";
import "./StudentNavbar.css";

function StudentNavbar() {

  const navigate = useNavigate();


  // Get logged-in username
  const username = localStorage.getItem("username") || "Student";


  const logout = () => {

    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    localStorage.removeItem("username");

    navigate("/", { replace: true });

  };


  return (

    <nav className="student-navbar">


      <div className="student-logo">

        🎓 Student Portal

      </div>



      <div className="student-welcome">

        Welcome, {username} 👋

      </div>



      <ul className="student-links">
        <li>

          <Link to="/student-dashboard">
          Dashboard
          </Link>

        </li>



        <li>

          <Link to="/student-files">
            Files
          </Link>

        </li>



        <li>

          <Link to="/student-profile">
            Profile
          </Link>

        </li>



        <li>

          <button 
            className="logout-nav-btn"
            onClick={logout}
          >

            Logout

          </button>

        </li>


      </ul>


    </nav>

  );

}


export default StudentNavbar;