const { getOnlineUsers, getRecentMessages, getUser, addMessage, addUser, isNicknameTaken, removeUser } = require("./users");
const { isCampusIP, normalizeIP } = require("./access");

const NICKNAME_PATTERN = /^[A-Za-z0-9]{3,20}$/;
const MAX_MESSAGE_LENGTH = 500;

function configureSocket(io) {
  io.use((socket, next) => {
    const ip = normalizeIP(socket.handshake.headers["x-forwarded-for"] || socket.handshake.address);

    if (!isCampusIP(ip)) {
      return next(new Error("ACCESS_DENIED"));
    }

    socket.clientIP = ip;
    return next();
  });

  io.on("connection", (socket) => {
    socket.emit("online_users", getOnlineUsers());
    socket.emit("recent_messages", getRecentMessages());

    socket.on("join", ({ nickname } = {}) => {
      const cleanNickname = String(nickname || "").trim();

      if (!NICKNAME_PATTERN.test(cleanNickname)) {
        socket.emit("join_error", {
          message: "Nickname must be 3-20 letters or numbers.",
        });
        return;
      }

      if (getUser(socket.id)) {
        socket.emit("join_error", {
          message: "You have already joined.",
        });
        return;
      }

      if (isNicknameTaken(cleanNickname)) {
        socket.emit("join_error", {
          message: "That nickname is already online.",
        });
        return;
      }

      addUser(socket.id, cleanNickname, socket.clientIP);

      socket.emit("joined", { nickname: cleanNickname });
      io.emit("user_joined", { nickname: cleanNickname });
      io.emit("online_users", getOnlineUsers());
    });

    socket.on("send_message", ({ text } = {}) => {
      const user = getUser(socket.id);

      if (!user) {
        socket.emit("message_error", {
          message: "Join the chat before sending messages.",
        });
        return;
      }

      const cleanText = String(text || "").trim();

      if (!cleanText || cleanText.length > MAX_MESSAGE_LENGTH) {
        socket.emit("message_error", {
          message: `Message must be 1-${MAX_MESSAGE_LENGTH} characters.`,
        });
        return;
      }

      const message = addMessage(user.nickname, cleanText);
      io.emit("receive_message", message);
    });

    socket.on("disconnect", () => {
      const user = removeUser(socket.id);

      if (!user) return;

      io.emit("user_left", { nickname: user.nickname });
      io.emit("online_users", getOnlineUsers());
    });
  });
}

module.exports = configureSocket;
