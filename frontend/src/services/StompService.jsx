// wraps STOMP/SockJS connection and provides helper methods
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

const BACKEND_WS = (import.meta.env.VITE_WS_BASE || "http://localhost:8080") + "/ws-chat";

class StompService {
  constructor() {
    this.client = null;
    this.connected = false;
    this.subscriptions = {}; // roomId -> subscription
    this.connect();
  }

  connect() {
    // if already created, skip
    if (this.client) return;

    this.client = new Client({
      // use SockJS fallback:
      webSocketFactory: () => new SockJS(BACKEND_WS),
      debug: function (str) {
        // console.log("[STOMP]", str);
      },
      reconnectDelay: 5000,
      // heartbeatIncoming: 4000,
      // heartbeatOutgoing: 4000,
      onConnect: () => {
        this.connected = true;
        console.info("STOMP connected");
      },
      onStompError: (frame) => {
        console.error("Broker error", frame);
      },
      onDisconnect: () => {
        this.connected = false;
        console.info("STOMP disconnected");
      },
    });

    this.client.activate();
  }

  sendMessage(payload) {
    if (!this.client || !this.connected) {
      // try connecting then send after small delay
      console.warn("STOMP not connected yet — attempting to send anyway");
    }
    // send to application destination (mapped to @MessageMapping("/chats"))
    const body = JSON.stringify(payload);
    this.client.publish({
      destination: "/app/chats",
      body,
    });
  }

  subscribeToRoom(roomId, onMessageCallback) {
    // subscribe to /topic/rooms/{roomId}
    const dest = `/topic/rooms/${roomId}`;

    // if already subscribed, return existing subscription
    if (this.subscriptions[roomId]) {
      return this.subscriptions[roomId];
    }

    // Wait till connected before subscribing
    const subscribeNow = () => {
      try {
        const sub = this.client.subscribe(dest, (frame) => {
          try {
            const body = JSON.parse(frame.body);
            onMessageCallback(body);
          } catch (e) {
            console.error("Failed to parse message:", e);
          }
        });
        this.subscriptions[roomId] = sub;
        return sub;
      } catch (e) {
        console.error("Subscribe failed", e);
      }
    };

    if (this.connected) {
      return subscribeNow();
    }

    // not connected yet: set a short interval to wait for connect
    const waitSub = {
      unsubscribe: () => {
        // if unsubbed before connect, just clear placeholder
        if (this.subscriptions[roomId] && this.subscriptions[roomId].unsubscribe) {
          this.subscriptions[roomId].unsubscribe();
        }
        delete this.subscriptions[roomId];
      },
    };

    const interval = setInterval(() => {
      if (this.connected) {
        clearInterval(interval);
        const sub = subscribeNow();
        if (sub) waitSub.unsubscribe = sub.unsubscribe.bind(sub);
      }
    }, 200);

    // store placeholder so caller can call unsubscribe if needed
    this.subscriptions[roomId] = waitSub;
    return waitSub;
  }

  unsubscribeFromRoom(roomId) {
    const sub = this.subscriptions[roomId];
    if (sub && sub.unsubscribe) {
      try {
        sub.unsubscribe();
      } catch (e) {}
    }
    delete this.subscriptions[roomId];
  }

  disconnect() {
    if (this.client) {
      this.client.deactivate();
      this.client = null;
      this.connected = false;
      this.subscriptions = {};
    }
  }
}

const stompService = new StompService();
export default stompService;
