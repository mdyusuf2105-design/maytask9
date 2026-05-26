import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const handleSend = () => {
    if (message.trim() === "") return;

    setMessages([...messages, message]);
    setMessage("");
  };

  return (
    <div className="app">
      <div className="chat-container">
        <h1>Mini Chat App</h1>

        <div className="input-section">
          <input
            type="text"
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button onClick={handleSend}>
            Send Message
          </button>
        </div>

        <div className="messages">
          {messages.map((msg, index) => (
            <div className="message-box" key={index}>
              {msg}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}