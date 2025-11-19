import { io } from "socket.io-client";
import { API_URL } from "./api";

let socket = null;

export function connectSocket({ role, userId, token }) {
  if (socket) return socket;

  // Allow polling fallback (more reliable in some environments) and
  // add logging to help diagnose connect errors.
  socket = io(API_URL, {
    transports: ["polling", "websocket"],
    auth: { token },
    // autoConnect: true // default
  });

  socket.on("connect", () => {
    console.log("socket connected", socket.id);
    // join role and userId rooms via custom event (server listens to join)
    socket.emit("join", { role, userId });
  });

  socket.on("connect_error", (err) => {
    console.error("socket connect_error:", err);
  });

  socket.on("error", (err) => {
    console.error("socket error:", err);
  });

  return socket;
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

export function getSocket() {
  return socket;
}
