import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./CategoryFiles.css";

function CategoryFiles() {
  const { category } = useParams();
  const navigate = useNavigate();

  const [files, setFiles] = useState([]);

  const API_URL = "https://academic-resource-management.onrender.com";

  const fetchFiles = () => {
    fetch(`${API_URL}/materials`)
      .then((res) => res.json())
      .then((data) => {
        const filteredFiles = data.filter(
          (file) => file.category === category
        );

        setFiles(filteredFiles);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchFiles();
  }, [category]);

  const deleteFile = async (id) => {
    if (!window.confirm("Delete this file?")) return;

    try {
      const response = await fetch(`${API_URL}/materials/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (response.ok) {
        alert("Deleted successfully");

        setFiles((prev) =>
          prev.filter((file) => file.id !== id)
        );
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Delete failed");
    }
  };

  return (
    <div className="category-page">
      <button
        className="back-btn"
        onClick={() => navigate("/materials")}
      >
        ← Back to Materials
      </button>

      <h1 className="category-heading">
        📂 {category}
      </h1>

      <p className="file-count">
        Total Files: {files.length}
      </p>

      {files.length === 0 ? (
        <div className="no-files">
          <h3>No files uploaded yet.</h3>
        </div>
      ) : (
        <div className="files-container">
          {files.map((file) => (
            <div
              key={file.id}
              className="file-card"
            >
              <h3>
                📄 {file.title}

                {(Date.now() -
                  new Date(file.timestamp).getTime()) <
                  7 * 24 * 60 * 60 * 1000 && (
                  <span className="new-badge">
                    NEW
                  </span>
                )}
              </h3>

              <p>
                <strong>Type:</strong> {file.description}
              </p>

              <p>
                <strong>Uploaded:</strong>{" "}
                {new Date(file.timestamp).toLocaleString(
                  "en-IN",
                  {
                    timeZone: "Asia/Kolkata",
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                    hour12: true,
                  }
                )}
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  marginTop: "10px",
                }}
              >
                <button
                  className="delete-btn"
                  onClick={() => deleteFile(file.id)}
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CategoryFiles;