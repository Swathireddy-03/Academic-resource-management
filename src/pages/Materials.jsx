import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Materials.css";
import developersLogo from "../assets/developers-logo.jpeg";

const API_URL = "https://academic-resource-management.onrender.com";

const categories = [
  "PowerPoint PPTs",
  "Lecture Notes",
  "Textbook Documents",
  "Lab Manual Materials",
];


const Materials = () => {

  return (
    <div className="materials-page">

      <h1 className="dashboard-title">
        Materials Dashboard
      </h1>


      <div className="categories">

        {categories.map((category)=>(
          <CategoryBox
            key={category}
            category={category}
          />
        ))}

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
};



const CategoryBox = ({category})=>{

  const [file,setFile] = useState(null);

  const navigate = useNavigate();


  const submitFile = async()=>{

    if(!file){

      alert("Please select a file before submitting!");
      return;

    }


    try{


      const formData = new FormData();


      formData.append(
        "file",
        file
      );


      formData.append(
        "title",
        file.name
      );


      formData.append(
        "category",
        category
      );


      formData.append(
        "description",
        file.type
      );



      const response = await fetch(
        `${API_URL}/upload`,
        {
          method:"POST",
          body:formData
        }
      );



      const data = await response.json();


      console.log(
        "UPLOAD RESPONSE:",
        data
      );



      if(response.ok){


        alert(
          "File uploaded successfully!"
        );


        setFile(null);


        // reset input
        document.getElementById(
          category
        ).value="";


      }
      else{


        alert(
          data.message ||
          "Upload failed"
        );

      }


    }
    catch(error){

      console.log(error);

      alert(
        "Upload failed"
      );

    }

  };



  return(

    <div className="category-card">


      <h2
        className="category-title"
        onClick={()=>
          navigate(
            `/materials/${encodeURIComponent(category)}`
          )
        }
      >

        {category}

      </h2>



      <input

        id={category}

        type="file"

        onChange={(e)=>
          setFile(
            e.target.files[0]
          )
        }

      />



      <div className="btn-group">


        <button

          className="upload-btn"

          onClick={()=>{

            if(file){

              alert(
                `${file.name} selected. Click Submit to upload.`
              );

            }
            else{

              alert(
                "Please select a file first!"
              );

            }

          }}

        >

          Upload

        </button>



        <button

          className="view-btn"

          onClick={()=>
            navigate(
              `/materials/${encodeURIComponent(category)}`
            )
          }

        >

          View Files

        </button>




        <button

          className="submit-card-btn"

          onClick={submitFile}

        >

          Submit

        </button>


      </div>


    </div>

  );

};


export default Materials;