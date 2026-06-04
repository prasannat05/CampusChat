import { useState } from "react";

const MAX_MESSAGE_LENGTH = 500;

export default function MessageInput({ onSend, disabled }) {
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const cleanText = text.trim();

    if (!cleanText || cleanText.length > MAX_MESSAGE_LENGTH) {
      return;
    }

    onSend(cleanText);
    setText("");
  }

  return (
    <form onSubmit={handleSubmit} className="border-t border-slate-200 bg-white p-3 sm:p-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          value={text}
          onChange={(event) => setText(event.target.value.slice(0, MAX_MESSAGE_LENGTH))}
          placeholder="Message Input"
          className="min-h-12 flex-1 rounded-md border border-slate-300 px-3 outline-none ring-sky-500 transition focus:ring-2"
          disabled={disabled}
        />
        <button
          type="submit"
          disabled={disabled || !text.trim()}
          className="min-h-12 rounded-md bg-sky-600 px-6 font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Send
        </button>
      </div>
      <div className="mt-2 text-right text-xs text-slate-500">
        {text.length}/{MAX_MESSAGE_LENGTH}
      </div>
    </form>
  );
}
