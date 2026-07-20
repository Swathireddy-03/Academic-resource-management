import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./StudentLogin.css";

const StudentLogin = () => {

  const [student, setStudent] = useState({
    rollNo: "",
    password: "",
  });


  const navigate = useNavigate();



  const handleSubmit = (e) => {
    e.preventDefault();


    if (!student.rollNo || !student.password) {
      alert("Please fill all fields");
      return;
    }


    // Fixed Student Login Credentials
    const studentRollNo = "501";
    const studentPassword = "12345";



    if (
      student.rollNo === studentRollNo &&
      student.password === studentPassword
    ) {


      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", "Student");
      localStorage.setItem("studentRollNo", student.rollNo);





      navigate("/student-dashboard", { replace: true });


    } else {


      alert("Invalid Roll Number or Password");


    }

  };



  return (

    <div className="login-container">


      <div className="login-card">


        <h1> Student Login</h1>


        <p>
          Academic Resource Management Portal
        </p>



        <form onSubmit={handleSubmit}>


          <input
            type="text"
            placeholder="Enter Roll Number"
            value={student.rollNo}
            onChange={(e) =>
              setStudent({
                ...student,
                rollNo: e.target.value,
              })
            }
          />



          <input
            type="password"
            placeholder="Enter Password"
            value={student.password}
            onChange={(e) =>
              setStudent({
                ...student,
                password: e.target.value,
              })
            }
          />



          <button 
            type="submit" 
            className="login-btn"
          >
            Login
          </button>



        </form>


      </div>


    </div>

  );
};


export default StudentLogin;