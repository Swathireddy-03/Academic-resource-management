import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Materials.css";
import developersLogo from "../assets/developers-logo.jpeg";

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
        {categories.map((category) => (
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

const CategoryBox = ({ category }) => {
  const [file, setFile] = useState(null);

  const navigate = useNavigate();

  const uploadFile = () => {
    if (!file) {
      alert("Please select a file first!");
      return;
    }

    alert(
      `${file.name} selected. Click Submit to upload.`
    );
  };

  const submitFile = async () => {
    if (!file) {
      alert(
        "Please select a file before submitting!"
      );
      return;
    }

    try {
      const formData = new FormData();

      formData.append("file", file);
      formData.append("title", file.name);
      formData.append("category", category);
      formData.append(
        "description",
        file.type
      );

      const response = await fetch(
        "http://localhost:5000/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const data =
        await response.json();

      console.log(
        "UPLOAD RESPONSE:",
        data
      );

      if (response.ok) {
        alert(
          "File uploaded successfully!"
        );

        setFile(null);

        document.querySelectorAll(
          'input[type="file"]'
        ).forEach((input) => {
          input.value = "";
        });
      } else {
        alert(
          data.message ||
            "Upload failed"
        );
      }
    } catch (error) {
      console.log(error);
      alert("Upload failed");
    }
  };

  return (
    <div className="category-card">
      <h2
        className="category-title"
        onClick={() =>
          navigate(
            `/Materials/${category}`
          )
        }
      >
        {category}
      </h2>

      <input
        type="file"
        onChange={(e) =>
          setFile(
            e.target.files[0]
          )
        }
      />

      <div className="btn-group">
        <button
          className="upload-btn"
          onClick={uploadFile}
        >
          Upload
        </button>

        <button
          className="view-btn"
          onClick={() =>
            navigate(
              `/Materials/${category}`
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