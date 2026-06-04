export default function OnlineUsers({ users }) {
  return (
    <aside className="max-h-40 overflow-y-auto bg-slate-50 p-4 sm:p-5 lg:max-h-none">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-600">Online Users</h2>
        <span className="rounded-md bg-white px-2 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
          {users.length}
        </span>
      </div>

      <ul className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:block lg:space-y-2 lg:overflow-visible lg:pb-0">
        {users.map((user) => (
          <li key={user.nickname} className="flex min-w-32 items-center gap-2 rounded-md bg-white px-3 py-2 text-sm text-slate-800 ring-1 ring-slate-200 lg:min-w-0">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            <span className="truncate">{user.nickname}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
