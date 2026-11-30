
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Messages.css";

const API_URL = "https://academic-resource-management.onrender.com";

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const navigate = useNavigate();

  const fetchMessages = async (signal) => {
    const response = await fetch(`${API_URL}/contact`, { signal });

    if (!response.ok) {
      throw new Error("Failed to fetch messages.");
    }

    const data = await response.json();

    if (!data.success || !Array.isArray(data.messages)) {
      throw new Error("Invalid response from server.");
    }

    return data.messages;
  };

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    fetchMessages(controller.signal)
      .then((data) => {
        if (active) {
          setMessages(data);
          setError("");
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active && err.name !== "AbortError") {
          setError(err.message || "Unable to load messages.");
          setLoading(false);
        }
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const retryLoading = async () => {
    setLoading(true);
    setError("");

    const controller = new AbortController();

    try {
      const data = await fetchMessages(controller.signal);
      setMessages(data);
    } catch (err) {
      setError(err.message || "Unable to load messages.");
    } finally {
      setLoading(false);
    }
  };

  const deleteMessage = async (id) => {
    if (!window.confirm("Are you sure you want to delete this message?")) {
      return;
    }

    try {
      setDeletingId(id);

      const response = await fetch(`${API_URL}/contact/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to delete message.");
      }

      setMessages((previous) =>
        previous.filter((msg) => msg.id !== id)
      );
    } catch (err) {
      alert(err.message || "Unable to delete message.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="messages-container">
      <button
        className="back-btn"
        onClick={() => navigate("/dashboard")}
      >
        ← Back
      </button>

      <h1 className="messages-title">📨 Contact Messages</h1>

      {loading ? (
        <p className="no-messages">Loading messages...</p>
      ) : error ? (
        <div className="no-messages">
          <p>{error}</p>
          <button className="back-btn" onClick={retryLoading}>
            Try Again
          </button>
        </div>
      ) : messages.length === 0 ? (
        <p className="no-messages">No messages found</p>
      ) : (
        messages.map((msg) => (
          <div key={msg.id} className="message-card">
            <h3>{msg.name}</h3>
            <p><strong>Email:</strong> {msg.email}</p>
            <p><strong>Message:</strong> {msg.message}</p>
            <p>
              <strong>Date:</strong>{" "}
              {msg.created_at
                ? new Date(msg.created_at).toLocaleString()
                : "Not available"}
            </p>

            <button
              className="delete-btn"
              onClick={() => deleteMessage(msg.id)}
              disabled={deletingId === msg.id}
            >
              {deletingId === msg.id ? "Deleting..." : "Delete"}
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default Messages;
