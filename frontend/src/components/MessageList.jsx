import { useEffect, useRef } from "react";

function formatTime(timestamp) {
  return new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(timestamp));
}

export default function MessageList({ events, currentUser }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [events]);

  return (
    <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6">
      <div className="space-y-4">
        {events.length === 0 ? (
          <p className="rounded-md border border-dashed border-slate-300 px-4 py-8 text-center text-sm text-slate-500">
            The chat is quiet.
          </p>
        ) : null}

        {events.map((event) => {
          if (event.type === "system") {
            return (
              <div key={event.id} className="text-center text-sm font-medium text-slate-500">
                {event.text}
              </div>
            );
          }

          const mine = event.sender === currentUser;

          return (
            <article key={event.id} className={`max-w-[88%] sm:max-w-2xl ${mine ? "ml-auto text-right" : ""}`}>
              <div className={`mb-1 flex items-center gap-2 text-xs text-slate-500 ${mine ? "justify-end" : ""}`}>
                <span className="font-semibold text-slate-700">{event.sender}</span>
                <span>{formatTime(event.timestamp)}</span>
              </div>
              <p className={`inline-block max-w-full rounded-md px-4 py-3 text-left text-sm leading-6 [overflow-wrap:anywhere] ${mine ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-900"}`}>
                {event.text}
              </p>
            </article>
          );
        })}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
