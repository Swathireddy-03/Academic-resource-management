
import { useRef, useState } from "react";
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
      <h1 className="dashboard-title">Materials Dashboard</h1>

      <div className="categories">
        {categories.map((category) => (
          <CategoryBox key={category} category={category} />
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
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState("");

  const fileInputRef = useRef(null);
  const xhrRef = useRef(null);

  const navigate = useNavigate();

  // SELECT FILE
  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0];

    setFile(selectedFile || null);
    setStatus("");
    setStatusType("");
    setProgress(0);
  };

  // UPLOAD FILE
  const submitFile = () => {
    if (uploading) return;

    if (!file) {
      setStatus("Please select a file first!");
      setStatusType("error");
      return;
    }

    const formData = new FormData();

    formData.append("file", file);
    formData.append("title", file.name);
    formData.append("category", category);
    formData.append("description", file.type || "");

    const xhr = new XMLHttpRequest();

    xhrRef.current = xhr;

    setUploading(true);
    setProgress(0);
    setStatus("Preparing your file...");
    setStatusType("info");

    xhr.open("POST", `${API_URL}/upload`);

    // REAL UPLOAD PROGRESS
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        const percentage = Math.round(
          (event.loaded / event.total) * 100
        );

        setProgress(percentage);

        if (percentage < 100) {
          setStatus("Uploading file...");
        } else {
          setStatus("File sent. Processing and saving details...");
        }
      }
    };

    // SERVER RESPONSE
    xhr.onload = () => {
      let responseData = {};

      try {
        responseData = JSON.parse(xhr.responseText || "{}");
      } catch (error) {
        console.error("Invalid server response:", error);
      }

      if (
        xhr.status >= 200 &&
        xhr.status < 300 &&
        responseData.success
      ) {
        setProgress(100);
        setStatus(
          responseData.message || "File uploaded successfully!"
        );
        setStatusType("success");

        setFile(null);

        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      } else {
        setStatus(
          responseData.message || "Upload failed. Please try again."
        );
        setStatusType("error");
      }

      setUploading(false);
      xhrRef.current = null;
    };

    // NETWORK ERROR
    xhr.onerror = () => {
      setStatus(
        "Network error. Please check your internet connection."
      );

      setStatusType("error");
      setUploading(false);
      xhrRef.current = null;
    };

    // ABORT ERROR
    xhr.onabort = () => {
      setStatus("Upload was cancelled.");
      setStatusType("error");
      setUploading(false);
      xhrRef.current = null;
    };

    xhr.send(formData);
  };

  // VIEW FILES
  const viewFiles = () => {
    navigate(`/materials/${encodeURIComponent(category)}`);
  };

  return (
    <div className="category-card">
      <h2
        className="category-title"
        onClick={viewFiles}
      >
        {category}
      </h2>

      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileChange}
        disabled={uploading}
        className="material-file-input"
      />

      {file && (
        <p className="selected-file">
          Selected: {file.name}
        </p>
      )}

      {/* THREE BUTTONS */}
      <div className="btn-group">
        <button
          className="upload-btn"
          type="button"
          disabled={uploading}
          onClick={() => fileInputRef.current?.click()}
        >
          Select File
        </button>

        <button
          className="submit-card-btn"
          type="button"
          disabled={uploading || !file}
          onClick={submitFile}
        >
          {uploading ? "Uploading..." : "Upload"}
        </button>

        <button
          className="view-btn"
          type="button"
          onClick={viewFiles}
        >
          View Files
        </button>
      </div>

      {/* UPLOAD PROGRESS */}
      {uploading && (
        <div className="upload-progress-container">
          <div className="upload-progress-info">
            <span>Upload Progress</span>
            <span>{progress}%</span>
          </div>

          <div
            className="upload-progress-track"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="upload-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="upload-wait-message">
            Please wait. Do not close or refresh this page.
          </p>
        </div>
      )}

      {/* SUCCESS / ERROR MESSAGE */}
      {status && (
        <div
          className={`upload-message ${statusType}`}
          role="status"
        >
          {status}
        </div>
      )}
    </div>
  );
};

export default Materials;
