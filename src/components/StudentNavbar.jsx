import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./StudentNavbar.css";


function StudentNavbar() {


  const navigate = useNavigate();


  const username = localStorage.getItem("username") || "Student";


  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);



  // Fetch new uploaded files
  const checkNotifications = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/materials"
      );


      const files = await response.json();



      const oldFiles =
        JSON.parse(localStorage.getItem("seenFiles")) || [];



      const newFiles = files.filter(
        file => !oldFiles.includes(file.id)
      );



      setNotifications(newFiles);



    } catch(error) {

      console.log(
        "Notification error:",
        error
      );

    }

  };




  useEffect(() => {


    checkNotifications();



    const interval = setInterval(() => {

      checkNotifications();

    },10000);



    return () => clearInterval(interval);


  },[]);






  // Open notification dropdown
  const openNotifications = () => {


    setShowNotifications(
      !showNotifications
    );



    const ids = notifications.map(
      file => file.id
    );



    localStorage.setItem(
      "seenFiles",
      JSON.stringify(ids)
    );


  };







  // Open selected file
  const openNotification = (file) => {


    setShowNotifications(false);



    navigate("/student-files",{

      state:{
        fileId:file.id
      }

    });


  };






  // Logout
  const logout = () => {


    localStorage.removeItem(
      "isLoggedIn"
    );


    localStorage.removeItem(
      "role"
    );


    localStorage.removeItem(
      "username"
    );



    navigate("/",{
      replace:true
    });


  };






  return (


    <nav className="student-navbar">



      <div className="student-logo">

        🎓 Student Portal

      </div>





      <div className="student-welcome">

        Welcome, {username} 👋

      </div>







      {/* Notification Section */}

      <div className="notification-box">



        <button

          className="notification-btn"

          onClick={openNotifications}

        >

          🔔


          {
            notifications.length > 0 &&

            <span className="notification-count">

              {notifications.length}

            </span>

          }


        </button>







        {

          showNotifications &&


          <div className="notification-dropdown">



            <h3>
              Notifications
            </h3>





            {

              notifications.length === 0 ?


              (

                <p>
                  No new uploads
                </p>

              )

              :


              (

                notifications.map(file => (


                  <div

                    className="notification-item"

                    key={file.id}

                    onClick={() => openNotification(file)}

                  >



                    <strong>

                      📄 {file.title}

                    </strong>



                    <br />



                    <small>

                      {file.category}

                    </small>



                    <br />



                    <small className="click-text">

                      Click to open

                    </small>



                  </div>


                ))

              )


            }



          </div>


        }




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