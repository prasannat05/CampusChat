const users = new Map();
const messages = [];

function getOnlineUsers() {
  return [...users.values()]
    .sort((a, b) => a.nickname.localeCompare(b.nickname))
    .map(({ nickname }) => ({ nickname }));
}

function isNicknameTaken(nickname) {
  const target = nickname.toLowerCase();
  return [...users.values()].some((user) => user.nickname.toLowerCase() === target);
}

function addUser(socketId, nickname, ip) {
  const user = {
    socketId,
    nickname,
    ip,
    joinedAt: Date.now(),
  };

  users.set(socketId, user);
  return user;
}

function removeUser(socketId) {
  const user = users.get(socketId);
  users.delete(socketId);
  return user;
}

function getUser(socketId) {
  return users.get(socketId);
}

function addMessage(sender, text) {
  const message = {
    id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    sender,
    text,
    timestamp: Date.now(),
  };

  messages.push(message);

  if (messages.length > 100) {
    messages.splice(0, messages.length - 100);
  }

  return message;
}

function getRecentMessages() {
  return [...messages];
}

module.exports = {
  addMessage,
  addUser,
  getOnlineUsers,
  getRecentMessages,
  getUser,
  isNicknameTaken,
  messages,
  removeUser,
  users,
};
