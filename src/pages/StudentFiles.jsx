import React from "react";
import "./StudentFiles.css";

function StudentFiles() {

  const uploadedFiles = [
    ...(JSON.parse(localStorage.getItem("PowerPoint PPTs")) || []),
    ...(JSON.parse(localStorage.getItem("Lecture Notes")) || []),
    ...(JSON.parse(localStorage.getItem("Textbook Documents")) || []),
    ...(JSON.parse(localStorage.getItem("Lab Manual Materials")) || []),
  ];


  const handleDownload = (file) => {

    if (!file.fileData) {
      alert("File data not found.");
      return;
    }


    const link = document.createElement("a");

    link.href = file.fileData;

    link.download = file.name;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

  };


  return (

    <div className="student-files-container">


      <h1>
        Available Materials
      </h1>



      <table className="files-table">

        <thead>

          <tr>

            <th>Category</th>

            <th>File Name</th>

            <th>Uploaded Time</th>

            <th>Download</th>

          </tr>

        </thead>



        <tbody>

          {uploadedFiles.length > 0 ? (

            uploadedFiles.map((file,index)=>(

              <tr key={index}>

                <td>{file.category}</td>

                <td>{file.name}</td>

                <td>{file.timestamp}</td>


                <td>

                  <button
                    className="download-btn"
                    onClick={() => handleDownload(file)}
                  >

                    ⬇ Download

                  </button>

                </td>

              </tr>

            ))

          ) : (

            <tr>

              <td colSpan="4">
                No files available.
              </td>

            </tr>

          )}

        </tbody>

      </table>



      {/* Footer */}

        <footer className="footer">
  <p>© {new Date().getFullYear()} EduVault. All Rights Reserved.
    Developed by Swathi Reddy, Sana Afreen, Pooja.

  </p>
</footer>
    </div>

  );

}


export default StudentFiles;