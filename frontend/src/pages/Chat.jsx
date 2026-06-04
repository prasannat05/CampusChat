import { useEffect, useMemo, useRef, useState } from "react";
import MessageInput from "../components/MessageInput.jsx";
import MessageList from "../components/MessageList.jsx";
import OnlineUsers from "../components/OnlineUsers.jsx";
import { createSocket } from "../socket.js";

export default function Chat({ nickname, onChangeNickname }) {
  const socket = useMemo(() => createSocket(), []);
  const [joined, setJoined] = useState(false);
  const [error, setError] = useState("");
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [events, setEvents] = useState([]);
  const joinedRef = useRef(false);

  useEffect(() => {
    socket.connect();

    socket.on("connect", () => {
      if (!joinedRef.current) {
        socket.emit("join", { nickname });
      }
    });

    socket.on("connect_error", (connectionError) => {
      setError(connectionError.message === "ACCESS_DENIED" ? "Campus network access is required." : "Unable to connect.");
    });

    socket.on("joined", () => {
      joinedRef.current = true;
      setJoined(true);
      setError("");
    });

    socket.on("join_error", ({ message }) => {
      setError(message);
    });

    socket.on("message_error", ({ message }) => {
      setError(message);
    });

    socket.on("online_users", setOnlineUsers);

    socket.on("recent_messages", (messages) => {
      setEvents(messages.map((message) => ({ type: "message", ...message })));
    });

    socket.on("receive_message", (message) => {
      setEvents((current) => [...current, { type: "message", ...message }].slice(-100));
    });

    socket.on("user_joined", ({ nickname: joinedNickname }) => {
      setEvents((current) => [...current, { id: `join_${Date.now()}`, type: "system", text: `${joinedNickname} joined the chat` }].slice(-100));
    });

    socket.on("user_left", ({ nickname: leftNickname }) => {
      setEvents((current) => [...current, { id: `left_${Date.now()}`, type: "system", text: `${leftNickname} left the chat` }].slice(-100));
    });

    return () => {
      socket.disconnect();
      socket.removeAllListeners();
    };
  }, [nickname, socket]);

  function sendMessage(text) {
    socket.emit("send_message", { text });
  }

  return (
    <main className="app-height min-h-screen bg-slate-100">
      <section className="app-height mx-auto flex min-h-screen w-full max-w-6xl flex-col px-0 py-0 sm:px-6 sm:py-4 lg:py-6">
        <header className="flex min-h-16 items-center justify-between border-b border-slate-200 bg-white px-4 shadow-sm sm:px-6">
          <h1 className="text-xl font-semibold text-slate-950">CampusChat</h1>
          <span className="max-w-[46vw] truncate rounded-md bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700 sm:max-w-none">
            {joined ? nickname : "Joining..."}
          </span>
        </header>

        <div className="grid min-h-0 flex-1 grid-cols-1 bg-white shadow-sm sm:border-x sm:border-slate-200 lg:grid-cols-[260px_1fr]">
          <OnlineUsers users={onlineUsers} />
          <section className="flex min-h-0 flex-1 flex-col border-t border-slate-200 lg:border-l lg:border-t-0">
            {error ? (
              <div className="flex flex-col gap-3 border-b border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between">
                <span>{error}</span>
                {!joined ? (
                  <button
                    type="button"
                    onClick={onChangeNickname}
                    className="rounded-md bg-white px-3 py-2 font-semibold text-red-700 ring-1 ring-red-200 transition hover:bg-red-100"
                  >
                    Change Nickname
                  </button>
                ) : null}
              </div>
            ) : null}
            <MessageList events={events} currentUser={nickname} />
            <MessageInput onSend={sendMessage} disabled={!joined} />
          </section>
        </div>
      </section>
    </main>
  );
}
