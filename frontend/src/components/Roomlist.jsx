import React, { useState } from "react";

export default function RoomList({ rooms = [], activeRoom, onSelect, onCreateRoom }) {
  const [newRoom, setNewRoom] = useState("");

  function submit(e) {
    e.preventDefault();
    if (newRoom.trim()) {
      onCreateRoom(newRoom.trim());
      setNewRoom("");
    }
  }

  return (
    <div className="room-list">
      <form onSubmit={submit} className="create-room-form">
        <input
          placeholder="New room name..."
          value={newRoom}
          onChange={(e) => setNewRoom(e.target.value)}
        />
        <button type="submit">Create</button>
      </form>

      <ul>
        {rooms.length === 0 && <li className="muted">No rooms available</li>}
        {rooms.map((r) => (
          <li
            key={r.id}
            onClick={() => onSelect(r)}
            className={activeRoom?.id === r.id ? "room active" : "room"}
          >
            <div className="room-name">{r.name}</div>
            <div className="room-id">{r.id.slice(0, 8)}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
