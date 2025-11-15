import React, { useEffect, useState } from "react";
import RoomList from "./components/RoomList";
import ChatWindow from "./components/ChatWindow";
import { getRooms, createRoom } from "./services/api";

export default function App() {
  const [rooms, setRooms] = useState([]);
  const [activeRoom, setActiveRoom] = useState(null);

  async function loadRooms() {
    try {
      const r = await getRooms();
      setRooms(r);
      // keep active room if available, else pick first
      if (!activeRoom && r.length > 0) setActiveRoom(r[0]);
    } catch (e) {
      console.error("Failed to load rooms", e);
    }
  }

  useEffect(() => {
    loadRooms();
    // poll or use an event to refresh rooms when a new one is created
  }, []);

  async function handleCreateRoom(name) {
    if (!name?.trim()) return;
    try {
      const room = await createRoom(name.trim());
      setRooms((prev) => [room, ...prev]);
      setActiveRoom(room);
    } catch (e) {
      console.error("Create room failed", e);
      alert("Could not create room");
    }
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>Chat Rooms</h2>
        <RoomList
          rooms={rooms}
          activeRoom={activeRoom}
          onSelect={(r) => setActiveRoom(r)}
          onCreateRoom={handleCreateRoom}
        />
      </aside>

      <main className="main">
        {activeRoom ? (
          <ChatWindow room={activeRoom} key={activeRoom.id} />
        ) : (
          <div className="no-room">Select or create a room to start chatting</div>
        )}
      </main>
    </div>
  );
}
