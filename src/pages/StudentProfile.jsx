import React from "react";
import "./StudentProfile.css";

function StudentProfile() {

  return (

    <div className="student-profile-page">


      <div className="student-profile-card">


        <h1>
          Student Profile
        </h1>


        <p><b>Name:</b> Swathi Reddy</p>

        <p><b>Roll No:</b> 22A91A05A1</p>

        <p><b>Branch:</b> CSE</p>

        <p><b>Year:</b> 3rd Year</p>

        <p>
          <b>College:</b> Vignan Institute of Technology and Science
        </p>


      </div>



      {/* Footer */}

        <footer className="footer">
  <p>© {new Date().getFullYear()} EduVault. All Rights Reserved.
    Developed by Swathi Reddy, Sana Afreen, Pooja.

  </p>
</footer>



    </div>

  );

}

export default StudentProfile;