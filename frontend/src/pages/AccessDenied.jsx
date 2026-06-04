export default function AccessDenied() {
  return (
    <main className="app-height flex min-h-screen items-center justify-center px-4">
      <section className="w-full max-w-md rounded-md border border-red-100 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-red-600">CampusChat</p>
        <h1 className="mt-4 text-3xl font-semibold text-slate-950">Access Denied</h1>
        <p className="mt-3 text-slate-600">You must be connected to the campus network.</p>
      </section>
    </main>
  );
}
