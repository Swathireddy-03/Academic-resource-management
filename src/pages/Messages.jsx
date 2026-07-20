import { useEffect, useState } from "react";
import "./Messages.css";

const Messages = () => {
  const [messages, setMessages] = useState([]);

  const loadMessages = async () => {
    try {
      const res = await fetch("http://localhost:5000/contact");
      const data = await res.json();
      setMessages(data);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteMessage = async (id) => {
    try {
      await fetch(`http://localhost:5000/contact/${id}`, {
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