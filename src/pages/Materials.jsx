import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Materials.css";

// AUTO CATEGORY DETECTION
const getCategoryFromFile = (file) => {
  if (!file) return "";

  const name = file.name.toLowerCase();

  if (
    name.endsWith(".pdf") ||
    name.endsWith(".png") ||
    name.endsWith(".jpg") ||
    name.endsWith(".jpeg")
  ) {
    return "Textbook Documents";
  }

  if (
    name.endsWith(".ppt") ||
    name.endsWith(".pptx")
  ) {
    return "PowerPoint PPTs";
  }

  if (
    name.endsWith(".doc") ||
    name.endsWith(".docx")
  ) {
    return "Lecture Notes";
  }

  return "Lab Manual Materials";
};

const categories = [
  "PowerPoint PPTs",
  "Lecture Notes",
  "Textbook Documents",
  "Lab Manual Materials",
];

const Materials = () => {
  const [files, setFiles] = useState([]);

  useEffect(() => {
    const allFiles = [];

    categories.forEach((category) => {
      const stored =
        JSON.parse(localStorage.getItem(category)) || [];

      allFiles.push(...stored);
    });

    setFiles(allFiles);
  }, []);

  const handleUpload = (file) => {
    if (!file) {
      alert("Please select a file first!");
      return;
    }

    const category = getCategoryFromFile(file);

    const reader = new FileReader();

    reader.onload = (e) => {
      let existing =
        JSON.parse(localStorage.getItem(category)) || [];

      // Prevent duplicate uploads
      const alreadyExists = existing.some(
        (f) => f.name === file.name
      );

      if (alreadyExists) {
        alert("This file is already uploaded!");
        return;
      }

      existing = existing.map((f) => ({
        ...f,
        isNew: false,
      }));

      const newFile = {
        name: file.name,
        type: file.type,
        category,
        timestamp: new Date().toLocaleString(),
        isNew: true,
        fileData: e.target.result,
      };

      existing.push(newFile);

      localStorage.setItem(
        category,
        JSON.stringify(existing)
      );

      const allFiles = [];

      categories.forEach((cat) => {
        const stored =
          JSON.parse(localStorage.getItem(cat)) || [];

        allFiles.push(...stored);
      });

      setFiles(allFiles);

      alert("File uploaded successfully!");
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="materials-page">
      <h1 className="dashboard-title">
        Materials Dashboard
      </h1>

      <p className="file-count">
        Total Files: {files.length}
      </p>

      <div className="categories">
        {categories.map((category) => (
          <CategoryBox
            key={category}
            category={category}
            handleUpload={handleUpload}
          />
        ))}
      </div>

      <footer className="footer">
        <p>© 2026 EduVault | All rights reserved.</p>
        <p>Developed by Swathi Reddy, Sana Afreen, Pooja</p>
      </footer>
    </div>
  );
};

// CATEGORY CARD
const CategoryBox = ({ category, handleUpload }) => {
  const [file, setFile] = useState(null);

  const navigate = useNavigate();

  

  const uploadFile = () => {
  if (!file) {
    alert("Please select a file!");
    return;
  }

  // Only confirms file selection
  alert(`${file.name} selected successfully! Click Submit to save.`);
};

const submitFile = async () => {
  if (!file) {
    alert("Please select a file before submitting!");
    return;
  }

  try {
    // Save file using existing handleUpload function
    handleUpload(file);

    alert(`${file.name} submitted successfully to ${category}`);

    setFile(null);
  } catch (error) {
    console.error(error);
    alert("Error submitting file");
  }
};

  return (
    <div className="category-card">
      <h2
        className="category-title"
        onClick={() => navigate(`/Materials/${category}`)}
      >
        {category}
      </h2>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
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
            navigate(`/Materials/${category}`)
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