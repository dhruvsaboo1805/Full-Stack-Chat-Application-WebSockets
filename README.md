
# 📡 Real-Time Chat Application  
### **Spring Boot (WebSockets + STOMP + SockJS) + React (Vite)**

A fully functional **real-time group chat application** where users can join or create chat rooms and exchange messages instantly.  
Messages are persisted in the database and pushed to all connected clients using **WebSockets (STOMP protocol)**.

---

## 🚀 Features

- 🏷️ **Create & List Chat Rooms**  
- 💬 **Real-time Messaging** using WebSockets (STOMP + SockJS)  
- 📡 **Room-Based Broadcasting** (`/topic/rooms/{roomId}`)  
- 🗄️ **Message Persistence** with Timestamp  
- ⚛️ **React + Vite Frontend**  
- 🔌 **Axios REST Integration**  
- 🔧 **Auto-Reconnect WebSocket Client**  
- 🎨 **Clean UI with responsive layout**  

---

## 🛠 Tech Stack

### **Backend**
- Java 21+
- Spring Boot 3.x
- Spring WebSockets (STOMP + SockJS)
- Spring Data JPA
- H2 Database (in-memory)
- Lombok

### **Frontend**
- React 18
- Vite
- Axios
- SockJS-Client
- @stomp/stompjs  
- Vanilla CSS

---

## 📐 Architecture Overview

```
┌───────────────────────┐        STOMP         ┌─────────────────────────┐
│      React Frontend    │  <---------------->  │   Spring Boot Backend   │
│  (Vite + STOMP client) │   WebSocket (/ws)    │ (WebSocketController)   │
└──────────┬────────────┘                      └─────────────┬───────────┘
           │  REST (Axios)                                   │
           ▼                                                 ▼
┌─────────────────────────┐                       ┌─────────────────────────┐
│  /api/chat/rooms         │                       │ ChatService + Repos     │
│  /api/chat/messages      │                       │ H2 DB persisted          │
└─────────────────────────┘                       └─────────────────────────┘
```

---

# 📦 Project Structure

```
chat-app/
│
├── backend/
│   ├── src/main/java/com/example/Chat/Application/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── entities/
│   │   ├── repositories/
│   │   ├── dto/
│   │   └── config/
│   └── pom.xml
│
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── services/
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

---

# 📚 Backend Setup (Spring Boot)

### **1. Clone repo**
```bash
git clone https://github.com/dhruvsaboo1805/Full-Stack-Chat-Application-WebSockets.git
cd backend
```

### **2. Run the Server**
```bash
./gradlew bootRun
```

Backend will start at:

```
http://localhost:8080
WebSocket endpoint: ws://localhost:8080/ws
```

---

## 🔌 Available REST Endpoints

### **Rooms**
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/chat/rooms` | Get all chat rooms |
| POST | `/api/chat/rooms?name={name}` | Create new room |

### **Messages**
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/chat/rooms/{roomId}/messages` | Get all messages of a room |

---

## 🔊 WebSocket Endpoints

### **Client Sends To**
```
/app/chats
```

### **Server Broadcasts To**
```
/topic/rooms/{roomId}
```

---

# 🎨 Frontend Setup (React + Vite)

### **1. Navigate to frontend**
```bash
cd frontend
```

### **2. Install packages**
```bash
npm install
```

### **3. Run dev server**
```bash
npm run dev
```

The app starts at:
```
http://localhost:5173/
```

---

## 🔧 Environment Variables

Create a `.env` file for custom backend URLs:

---

# 💡 How It Works (Short Summary)

1. React connects to backend using **SockJS + STOMP**.  
2. Client subscribes to a room:  
   ```
   /topic/rooms/{roomId}
   ```
3. When user sends message → React calls:  
   ```
   stompClient.send("/app/chats", payload)
   ```
4. Backend saves message → broadcasts to all room subscribers.  
5. React receives broadcast → updates UI instantly.

---

# 🤝 Contributing

1. Fork the repo  
2. Create your feature branch  
3. Open a pull request  

---

# 📜 License

MIT License © 2025 — **Dhruv Saboo**
