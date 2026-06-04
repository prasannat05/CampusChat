import { useState } from "react";

const NICKNAME_PATTERN = /^[A-Za-z0-9]{3,20}$/;

export default function Login({ onJoin }) {
  const [nickname, setNickname] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const cleanNickname = nickname.trim();

    if (!NICKNAME_PATTERN.test(cleanNickname)) {
      setError("Use 3-20 letters or numbers.");
      return;
    }

    onJoin(cleanNickname);
  }

  return (
    <main className="app-height flex min-h-screen items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm rounded-md border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-center text-3xl font-semibold text-slate-950">CampusChat</h1>
        <label htmlFor="nickname" className="mt-8 block text-sm font-medium text-slate-700">
          Enter Nickname
        </label>
        <input
          id="nickname"
          value={nickname}
          onChange={(event) => {
            setNickname(event.target.value);
            setError("");
          }}
          className="mt-2 w-full rounded-md border border-slate-300 px-3 py-3 outline-none ring-sky-500 transition focus:ring-2"
          maxLength={20}
          autoComplete="off"
          autoFocus
        />
        {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
        <button
          type="submit"
          className="mt-6 w-full rounded-md bg-slate-950 px-4 py-3 font-semibold text-white transition hover:bg-slate-800"
        >
          Join Chat
        </button>
      </form>
    </main>
  );
}
