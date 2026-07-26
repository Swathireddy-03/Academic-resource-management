import React, { useEffect, useState } from "react";
import "./StudentFiles.css";
import developersLogo from "../assets/developers-logo.jpeg";

const API_URL = "https://academic-resource-management.onrender.com";

function StudentFiles() {

  const [files, setFiles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const studentRollNo =
    localStorage.getItem("studentRollNo") || "student";


  const [favorites, setFavorites] = useState(
    JSON.parse(
      localStorage.getItem(`favorites_${studentRollNo}`)
    ) || []
  );


  // FETCH MATERIALS

  useEffect(() => {

    fetch(`${API_URL}/materials`)
      .then(res => res.json())
      .then(data => {

        setFiles(data);

        const favs =
          JSON.parse(
            localStorage.getItem(
              `favorites_${studentRollNo}`
            )
          ) || [];


        setFavorites(favs);


        localStorage.setItem(
          `favoriteCount_${studentRollNo}`,
          favs.length
        );

      })
      .catch(err =>
        console.log(err)
      );


  }, [studentRollNo]);





  // FAVORITE

  const toggleFavorite = (file) => {

    let updatedFavorites;


    if (
      favorites.some(
        f => f.id === file.id
      )
    ) {

      updatedFavorites =
        favorites.filter(
          f => f.id !== file.id
        );

    } else {

      updatedFavorites = [
        ...favorites,
        file
      ];

    }


    setFavorites(updatedFavorites);


    localStorage.setItem(
      `favorites_${studentRollNo}`,
      JSON.stringify(updatedFavorites)
    );


    localStorage.setItem(
      `favoriteCount_${studentRollNo}`,
      updatedFavorites.length
    );

  };






  // SEARCH

  const filteredFiles =
    files.filter(file =>

      file.title
        ?.toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        )

      ||

      file.category
        ?.toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        )

    );






  // PREVIEW

  const handlePreview = (file) => {

    if (!file.file_url) {

      alert("File not found");
      return;

    }


    window.open(
      file.file_url,
      "_blank"
    );

  };






  // DOWNLOAD

  const handleDownload = (file) => {


    if (!file.file_url) {

      alert("File not found");
      return;

    }


    const count =
      Number(
        localStorage.getItem(
          `downloadCount_${studentRollNo}`
        )
      ) || 0;



    localStorage.setItem(
      `downloadCount_${studentRollNo}`,
      count + 1
    );



    const downloadUrl =
      file.file_url.replace(
        "/upload/",
        "/upload/fl_attachment/"
      );



    const link =
      document.createElement("a");


    link.href = downloadUrl;

    link.download = file.title;


    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

  };







  return (

    <div className="student-files-container">


      <h1>
        Available Materials
      </h1>




      <h2 className="fav-title">

        ⭐ My Favorites ({favorites.length})

      </h2>





      <div className="search-container">


        <input

          className="search-input"

          placeholder="🔍 Search by file name or category..."

          value={searchTerm}

          onChange={
            (e) => setSearchTerm(e.target.value)
          }

        />


      </div>






      <table className="files-table">


        <thead>

          <tr>

            <th>
              Category
            </th>

            <th>
              File Name
            </th>

            <th>
              Uploaded Date
            </th>

            <th>
              Preview
            </th>

            <th>
              Download
            </th>

            <th>
              Favorite
            </th>


          </tr>


        </thead>





        <tbody>


        {

          filteredFiles.length > 0 ?


          filteredFiles.map(file => {


            const isNew =
              file.timestamp &&
              (
                Date.now() -
                new Date(file.timestamp).getTime()
              )
              <
              7 * 24 * 60 * 60 * 1000;



            return (

              <tr key={file.id}>


                <td>
                  {file.category}
                </td>





                <td>

                  {file.title}


                  {
                    isNew &&

                    <span className="new-badge">
                      NEW
                    </span>

                  }


                </td>





                <td>

                  {
                    file.timestamp

                    ?

                    new Date(
                      file.timestamp
                    ).toLocaleDateString(
                      "en-IN",
                      {
                        day:"2-digit",
                        month:"2-digit",
                        year:"numeric"
                      }
                    )

                    :

                    "Recently Uploaded"
                  }


                </td>






                <td>

                  <button

                    className="preview-btn"

                    onClick={
                      () => handlePreview(file)
                    }

                  >

                    👁 Preview

                  </button>


                </td>







                <td>

                  <button

                    className="download-btn"

                    onClick={
                      () => handleDownload(file)
                    }

                  >

                    ⬇ Download


                  </button>


                </td>







                <td>


                  <button

                    className="favorite-btn"

                    onClick={
                      () => toggleFavorite(file)
                    }

                  >


                    {

                      favorites.some(
                        f => f.id === file.id
                      )

                      ?

                      "❤️"

                      :

                      "🤍"

                    }


                  </button>


                </td>





              </tr>


            );


          })


          :


          <tr>

            <td
              colSpan="6"
              className="not-found"
            >

              ❌ No materials found

            </td>

          </tr>


        }


        </tbody>


      </table>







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


export default StudentFiles;