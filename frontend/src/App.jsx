import { useEffect, useState } from "react";
import AccessDenied from "./pages/AccessDenied.jsx";
import Chat from "./pages/Chat.jsx";
import Login from "./pages/Login.jsx";
import { API_URL } from "./socket.js";

export default function App() {
  const [access, setAccess] = useState("checking");
  const [nickname, setNickname] = useState("");

  useEffect(() => {
    let active = true;

    async function checkAccess() {
      try {
        const response = await fetch(`${API_URL}/api/access`);
        const data = await response.json();

        if (active) {
          setAccess(data.allowed ? "allowed" : "denied");
        }
      } catch {
        if (active) {
          setAccess("denied");
        }
      }
    }

    checkAccess();

    return () => {
      active = false;
    };
  }, []);

  if (access === "checking") {
    return (
      <main className="app-height flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-sm rounded-md border border-slate-200 bg-white p-6 text-center shadow-sm">
          <h1 className="text-2xl font-semibold text-slate-950">CampusChat</h1>
          <p className="mt-3 text-sm text-slate-600">Checking campus network access...</p>
        </div>
      </main>
    );
  }

  if (access === "denied") {
    return <AccessDenied />;
  }

  if (!nickname) {
    return <Login onJoin={setNickname} />;
  }

  return <Chat nickname={nickname} onChangeNickname={() => setNickname("")} />;
}
