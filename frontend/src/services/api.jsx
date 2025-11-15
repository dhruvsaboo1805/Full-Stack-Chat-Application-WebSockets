import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8080";

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

export async function getRooms() {
  const resp = await api.get("/api/chat/rooms");
  return resp.data;
}

export async function createRoom(name) {
  const resp = await api.post(`/api/chat/rooms?name=${encodeURIComponent(name)}`);
  return resp.data;
}

export async function getMessages(roomId) {
  const resp = await api.get(`/api/chat/rooms/${encodeURIComponent(roomId)}/messages`);
  return resp.data;
}
