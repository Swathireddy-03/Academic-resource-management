import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Messages.css";

const API_URL = "https://academic-resource-management.onrender.com";

const Messages = () => {
  const [messages, setMessages] = useState([]);

  const navigate = useNavigate();

  const loadMessages = async () => {
    try {
      const res = await fetch(`${API_URL}/contact`);
      const data = await res.json();
      setMessages(data);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteMessage = async (id) => {
    try {
      await fetch(`${API_URL}/contact/${id}`, {
        method: "DELETE",
      });

      loadMessages();

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  return (
    <div className="messages-container">

      <button
        className="back-btn"
        onClick={() => navigate("/dashboard")}
      >
        ← Back
      </button>

      <h1 className="messages-title">
        📨 Contact Messages
      </h1>

      {messages.length === 0 ? (
        <p className="no-messages">
          No messages found
        </p>
      ) : (
        messages.map((msg) => (
          <div
            key={msg.id}
            className="message-card"
          >

            <h3>{msg.name}</h3>

            <p>
              <strong>Email:</strong> {msg.email}
            </p>

            <p>
              <strong>Message:</strong> {msg.message}
            </p>

            <button
              className="delete-btn"
              onClick={() => deleteMessage(msg.id)}
            >
              🗑 Delete
            </button>

          </div>
        ))
      )}

    </div>
  );
};

export default Messages;