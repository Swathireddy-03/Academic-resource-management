
import { useEffect, useState } from "react";
import "./StudentFiles.css";
import developersLogo from "../assets/developers-logo.jpeg";

const API_URL = "https://academic-resource-management.onrender.com";

function StudentFiles() {
  const [files, setFiles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentTime] = useState(() => Date.now());

  const studentRollNo =
    localStorage.getItem("studentRollNo") || "student";

  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(
      localStorage.getItem(`favorites_${studentRollNo}`) || "[]"
    );
  });

  // FETCH MATERIALS
  useEffect(() => {
    let active = true;

    fetch(`${API_URL}/materials`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch materials");
        }

        return res.json();
      })
      .then((data) => {
        if (!active) return;

        const materials = Array.isArray(data)
          ? data
          : data.materials || [];

        setFiles(materials);

        const favs = JSON.parse(
          localStorage.getItem(`favorites_${studentRollNo}`) || "[]"
        );

        setFavorites(favs);

        localStorage.setItem(
          `favoriteCount_${studentRollNo}`,
          favs.length
        );
      })
      .catch((err) => {
        console.error("Fetch materials error:", err);
      });

    return () => {
      active = false;
    };
  }, [studentRollNo]);

  // FAVORITE
  const toggleFavorite = (file) => {
    let updatedFavorites;

    if (favorites.some((f) => f.id === file.id)) {
      updatedFavorites = favorites.filter(
        (f) => f.id !== file.id
      );
    } else {
      updatedFavorites = [...favorites, file];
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
  const filteredFiles = files.filter(
    (file) =>
      file.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      file.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // PREVIEW
  const handlePreview = (file) => {
    if (!file.file_url) {
      alert("File not found");
      return;
    }

    window.open(
      file.file_url,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // DOWNLOAD
  const handleDownload = (file) => {
    if (!file.file_url) {
      alert("File not found");
      return;
    }

    try {
      const url = new URL(file.file_url);

      if (!url.hostname.endsWith("cloudinary.com")) {
        alert("Invalid file URL");
        return;
      }

      // Add Cloudinary attachment flag
      url.pathname = url.pathname.replace(
        "/upload/",
        "/upload/fl_attachment/"
      );

      const link = document.createElement("a");

      link.href = url.toString();
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      document.body.appendChild(link);
      link.click();
      link.remove();

      // Update download count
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
    } catch (error) {
      console.error("Download error:", error);
      alert("Unable to download file. Please try again.");
    }
  };

  return (
    <div className="student-files-container">
      <h1>Available Materials</h1>

      <h2 className="fav-title">
        ⭐ My Favorites ({favorites.length})
      </h2>

      {/* SEARCH */}
      <div className="search-container">
        <input
          className="search-input"
          placeholder="🔍 Search by file name or category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* MATERIALS TABLE */}
      <table className="files-table">
        <thead>
          <tr>
            <th>Category</th>
            <th>File Name</th>
            <th>Uploaded Date</th>
            <th>Preview</th>
            <th>Download</th>
            <th>Favorite</th>
          </tr>
        </thead>

        <tbody>
          {filteredFiles.length > 0 ? (
            filteredFiles.map((file) => {
              const uploadTime = file.timestamp
                ? new Date(file.timestamp).getTime()
                : null;

              const isNew =
                uploadTime !== null &&
                !Number.isNaN(uploadTime) &&
                currentTime - uploadTime < 7 * 24 * 60 * 60 * 1000 &&
                currentTime - uploadTime >= 0;

              return (
                <tr key={file.id}>
                  <td>{file.category}</td>

                  <td>
                    {file.title}

                    {isNew && (
                      <span className="new-badge">
                        NEW
                      </span>
                    )}
                  </td>

                  <td>
                    {file.timestamp
                      ? new Date(file.timestamp).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric",
                          }
                        )
                      : "Recently Uploaded"}
                  </td>

                  {/* PREVIEW */}
                  <td>
                    <button
                      className="preview-btn"
                      onClick={() => handlePreview(file)}
                    >
                      👁 Preview
                    </button>
                  </td>

                  {/* DOWNLOAD */}
                  <td>
                    <button
                      className="download-btn"
                      onClick={() => handleDownload(file)}
                    >
                      ⬇ Download
                    </button>
                  </td>

                  {/* FAVORITE */}
                  <td>
                    <button
                      className="favorite-btn"
                      onClick={() => toggleFavorite(file)}
                    >
                      {favorites.some((f) => f.id === file.id)
                        ? "❤️"
                        : "🤍"}
                    </button>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="6" className="not-found">
                ❌ No materials found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* FOOTER */}
      <footer className="footer">
        <div className="developers-logo-container">
          <img
            src={developersLogo}
            alt="Developers Logo"
            className="developers-logo"
          />
        </div>

        <p className="footer-text">
          © {new Date(currentTime).getFullYear()} EduVault.
          All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

export default StudentFiles;
