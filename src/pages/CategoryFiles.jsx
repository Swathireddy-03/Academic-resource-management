import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./CategoryFiles.css";

function CategoryFiles() {
  const { category } = useParams();
  const navigate = useNavigate();

  const [files, setFiles] = useState(
    JSON.parse(localStorage.getItem(category)) || []
  );

  const deleteFile = (indexToDelete) => {
    const updatedFiles = files.filter(
      (_, index) => index !== indexToDelete
    );

    localStorage.setItem(
      category,
      JSON.stringify(updatedFiles)
    );

    setFiles(updatedFiles);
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
          {files.map((file, index) => (
            <div
              key={index}
              className="file-card"
            >
              <h3>📄 {file.name}</h3>

              <p>
                <strong>Type:</strong> {file.type}
              </p>

              <p>
                <strong>Uploaded:</strong>{" "}
                {file.timestamp}
              </p>

              {file.isNew && (
                <span className="new-badge">
                  NEW
                </span>
              )}

              <button
                className="delete-btn"
                onClick={() => deleteFile(index)}
              >
                🗑 Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CategoryFiles;