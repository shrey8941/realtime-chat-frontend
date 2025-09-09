import React, { useEffect, useState } from 'react';
import io from 'socket.io-client';

const socket = io('http://localhost:5000');

function ChatRoom({ roomId, username }) {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.emit('join', { roomId, username });

    socket.on('message', (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.off('message');
    };
  }, [roomId, username]);

  const sendMessage = () => {
    if (message.trim() === '') return;
    socket.emit('message', { roomId, username, message });
    setMessage('');
  };

  return (
    <div className="container">
      <h2>Room: {roomId}</h2>
      <h4>Logged in as: {username}</h4>

      <div className="chat-box">
        {messages.length === 0 ? (
          <p>No messages yet...</p>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`message ${msg.username === username ? 'user' : ''}`}
            >
              <strong>{msg.username}:</strong> {msg.message}
            </div>
          ))
        )}
      </div>

      <div className="input-section">
        <input
          type="text"
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default ChatRoom;
