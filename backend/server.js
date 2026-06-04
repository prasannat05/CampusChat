const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const configureSocket = require("./socket");
const { getClientIP, isCampusIP } = require("./access");
const { getOnlineUsers } = require("./users");

const PORT = process.env.PORT || 4000;
const CLIENT_ORIGINS = (process.env.CLIENT_ORIGINS || process.env.CLIENT_ORIGIN || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

function isAllowedOrigin(origin) {
  if (!origin) return true;
  if (CLIENT_ORIGINS.length > 0) return CLIENT_ORIGINS.includes(origin);

  try {
    const { hostname } = new URL(origin);
    return (
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname.startsWith("192.168.") ||
      hostname.startsWith("10.") ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(hostname)
    );
  } catch {
    return false;
  }
}

const corsOptions = {
  origin(origin, callback) {
    callback(null, isAllowedOrigin(origin));
  },
  credentials: true,
};

const app = express();
const server = http.createServer(app);

app.set("trust proxy", true);
app.use(cors(corsOptions));
app.use(express.json());

const io = new Server(server, {
  cors: corsOptions,
});

configureSocket(io);

app.get("/api/access", (req, res) => {
  const ip = getClientIP(req);

  res.json({
    allowed: isCampusIP(ip),
  });
});

app.get("/api/users", (req, res) => {
  res.json(getOnlineUsers());
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

server.listen(PORT, () => {
  console.log(`CampusChat backend running on http://localhost:${PORT}`);
});
