import { io } from "socket.io-client";

const API_URL =
  import.meta.env.VITE_API_URL ||
  `${window.location.protocol}//${window.location.hostname}:4000`;

export function createSocket() {
  return io(API_URL, {
    autoConnect: false,
    transports: ["websocket", "polling"],
  });
}

export { API_URL };
