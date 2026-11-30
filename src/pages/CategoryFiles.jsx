
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";
import "./CategoryFiles.css";

const API_URL = "https://academic-resource-management.onrender.com";

function CategoryFiles() {
  const { category } = useParams();
  const navigate = useNavigate();

  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentTime] = useState(() => Date.now());

  // FETCH FILES
  const fetchFiles = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/materials`);

      if (!response.ok) {
        throw new Error("Failed to fetch materials.");
      }

      const data = await response.json();

      const materials = Array.isArray(data)
        ? data
        : Array.isArray(data.materials)
        ? data.materials
        : [];

      const selectedCategory = (category || "")
        .trim()
        .toLowerCase();

      const filteredFiles = materials.filter((file) => {
        const fileCategory = (file.category || "")
          .trim()
          .toLowerCase();

        return fileCategory === selectedCategory;
      });

      console.log("Selected category:", category);
      console.log("Filtered files:", filteredFiles);

      setFiles(filteredFiles);
    } catch (err) {
      console.error("Fetch files error:", err);
      setError("Unable to load files. Please try again.");
      setFiles([]);
    } finally {
      setLoading(false);
    }
  }, [category]);

  // LOAD FILES WHEN CATEGORY CHANGES
  useEffect(() => {
    let active = true;

    const loadFiles = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`${API_URL}/materials`);

        if (!response.ok) {
          throw new Error("Failed to fetch materials.");
        }

        const data = await response.json();

        const materials = Array.isArray(data)
          ? data
          : Array.isArray(data.materials)
          ? data.materials
          : [];

        const selectedCategory = (category || "")
          .trim()
          .toLowerCase();

        const filteredFiles = materials.filter((file) => {
          const fileCategory = (file.category || "")
            .trim()
            .toLowerCase();

          return fileCategory === selectedCategory;
        });

        if (active) {
          console.log("Selected category:", category);
          console.log("Filtered files:", filteredFiles);
          setFiles(filteredFiles);
        }
      } catch (err) {
        console.error("Fetch files error:", err);

        if (active) {
          setError("Unable to load files. Please try again.");
          setFiles([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadFiles();

    return () => {
      active = false;
    };
  }, [category]);

  // DELETE FILE
  const deleteFile = async (id) => {
    if (!window.confirm("Are you sure you want to delete this file?")) {
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/materials/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed.");
      }

      alert("File deleted successfully!");

      setFiles((previousFiles) =>
        previousFiles.filter((file) => file.id !== id)
      );
    } catch (err) {
      console.error("Delete error:", err);
      alert(err.message || "Unable to delete file.");
    }
  };

  // FORMAT DATE
  const formatDate = (timestamp) => {
    if (!timestamp) return "Date unavailable";

    const date = new Date(timestamp);

    if (Number.isNaN(date.getTime())) {
      return "Date unavailable";
    }

    return date.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  // CHECK NEW FILE
  const isNewFile = (timestamp) => {
    if (!timestamp) return false;

    const uploadedDate = new Date(timestamp).getTime();

    if (Number.isNaN(uploadedDate)) return false;

    const oneWeek = 7 * 24 * 60 * 60 * 1000;

    return (
      currentTime >= uploadedDate &&
      currentTime - uploadedDate < oneWeek
    );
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

      {loading ? (
        <div className="no-files">
          <h3>Loading files...</h3>
        </div>
      ) : error ? (
        <div className="no-files">
          <h3>{error}</h3>

          <button
            className="view-btn"
            onClick={fetchFiles}
          >
            Retry
          </button>
        </div>
      ) : files.length === 0 ? (
        <div className="no-files">
          <h3>No files uploaded yet.</h3>
          <p>Upload a file in this category to see it here.</p>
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

                {isNewFile(file.timestamp) && (
                  <span className="new-badge">
                    NEW
                  </span>
                )}
              </h3>

              <p>
                <strong>Category:</strong>{" "}
                {file.category}
              </p>

              <p>
                <strong>Type:</strong>{" "}
                {file.description || "Not specified"}
              </p>

              <p>
                <strong>Uploaded:</strong>{" "}
                {formatDate(file.timestamp)}
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  marginTop: "15px",
                  flexWrap: "wrap",
                }}
              >

                {file.file_url && (
                  <a
                    href={file.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="view-btn"
                  >
                    👁 View File
                  </a>
                )}

                {file.file_url && (
                  <a
                    href={file.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="view-btn"
                  >
                    ⬇ Download
                  </a>
                )}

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
