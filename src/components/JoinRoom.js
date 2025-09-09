import React, { useState } from "react";
import ChatRoom from "./ChatRoom";

function JoinRoom() {
  const [roomId, setRoomId] = useState("");
  const [username, setUsername] = useState("");
  const [joined, setJoined] = useState(false);

  const handleJoin = () => {
    if (roomId.trim() !== "" && username.trim() !== "") {
      setJoined(true);
    } else {
      alert("Please enter both Room ID and Username");
    }
  };

  return (
    <div className="join-container">
      {!joined ? (
        <>
          <h2>Join a Chat Room</h2>
          <input
            type="text"
            placeholder="Enter Room ID"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
          />
          <input
            type="text"
            placeholder="Enter Your Name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button onClick={handleJoin}>Join</button>
        </>
      ) : (
        <ChatRoom roomId={roomId} username={username} />
      )}
    </div>
  );
}

export default JoinRoom;
