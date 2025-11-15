import React, { useEffect, useState, useRef } from "react";
import { getMessages } from "../services/api";
import stompService from "../services/stompService";

export default function ChatWindow({ room }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sender, setSender] = useState("Anonymous");
  const scrollRef = useRef(null);

  useEffect(() => {
    // load initial messages via REST
    async function load() {
      try {
        const msgs = await getMessages(room.id);
        setMessages(msgs);
      } catch (e) {
        console.error("Could not fetch messages", e);
      }
    }
    load();

    // subscribe to STOMP topic for this room
    const sub = stompService.subscribeToRoom(room.id, (msg) => {
      // msg is ChatMessageResponseDTO from backend
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      // unsubscribe when component unmounts (or room changes)
      if (sub) sub.unsubscribe();
    };
  }, [room.id]);

  useEffect(() => {
    // auto-scroll
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  function sendMessage(e) {
    e.preventDefault();
    if (!input.trim()) return;
    const payload = {
      sender: sender || "Anonymous",
      content: input.trim(),
      roomId: room.id,
    };
    stompService.sendMessage(payload);
    setInput("");
    // note: we do not optimistically add message — backend broadcast will add it
  }

  return (
    <div className="chat-window">
      <header className="chat-header">
        <h3>{room.name}</h3>
        <small className="muted">Room id: {room.id}</small>
      </header>

      <div className="messages" ref={scrollRef}>
        {messages.length === 0 && <div className="muted center">No messages yet</div>}
        {messages.map((m) => (
          <div key={m.id ?? `${m.timestamp ?? ""}-${Math.random()}`} className="message">
            <div className="message-meta">
              <strong>{m.sender}</strong>
              <span className="muted small">
                {m.timestamp ? new Date(m.timestamp).toLocaleString() : ""}
              </span>
            </div>
            <div className="message-content">{m.content}</div>
          </div>
        ))}
      </div>

      <form className="composer" onSubmit={sendMessage}>
        <input
          className="sender-input"
          value={sender}
          onChange={(e) => setSender(e.target.value)}
          placeholder="Your name"
        />
        <input
          className="message-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message and press Enter"
        />
        <button type="submit" className="send-btn">Send</button>
      </form>
    </div>
  );
}
