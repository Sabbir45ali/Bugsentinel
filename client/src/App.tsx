import { useEffect, useState } from "react";

const features = [
  { icon: "💬", title: "TestPilot", desc: "Write tests in plain English" },
  { icon: "🧩", title: "AutoTest Studio", desc: "No-code test builder" },
  { icon: "🐞", title: "BugHunter", desc: "Auto-detect broken links & errors" },
  { icon: "📸", title: "Visual Testing", desc: "Catch UI changes with screenshot diff" },
];

type ApiStatus = "checking" | "online" | "offline";

function App() {
  const [apiStatus, setApiStatus] = useState<ApiStatus>("checking");

  useEffect(() => {
    fetch("/api/health")
      .then((res) => setApiStatus(res.ok ? "online" : "offline"))
      .catch(() => setApiStatus("offline"));
  }, []);

  const statusStyle =
    apiStatus === "online"
      ? "text-green-400"
      : apiStatus === "offline"
      ? "text-red-400"
      : "text-amber-400";

  const statusText =
    apiStatus === "online" ? "Online" : apiStatus === "offline" ? "Offline" : "Checking...";

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center px-6">
      <div className="text-center max-w-2xl">
        <div className="text-6xl mb-4">🛡️</div>
        <h1 data-testid="app-title" className="text-5xl font-bold tracking-tight">
          Bug<span className="text-indigo-400">Sentinel</span>
        </h1>
        <p data-testid="app-tagline" className="mt-4 text-lg text-slate-400">
          Guarding every website, one test at a time.
        </p>
        <button
          data-testid="btn-get-started"
          className="mt-8 rounded-lg bg-indigo-500 px-6 py-3 font-semibold hover:bg-indigo-600 transition"
        >
          Get Started →
        </button>
      </div>

      <section className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-5xl">
        {features.map((f) => (
          <div
            key={f.title}
            data-testid={`feature-${f.title.toLowerCase().replace(/\s+/g, "-")}`}
            className="rounded-xl border border-slate-800 bg-slate-900 p-5 hover:border-indigo-500 transition"
          >
            <div className="text-3xl">{f.icon}</div>
            <h3 className="mt-3 font-semibold">{f.title}</h3>
            <p className="mt-1 text-sm text-slate-400">{f.desc}</p>
          </div>
        ))}
      </section>

      <footer className="mt-16 text-xs text-slate-500 flex items-center gap-3">
        <span>v0.1.0 · Built with Playwright + React</span>
        <span data-testid="api-status" className={statusStyle}>
          ● API: {statusText}
        </span>
      </footer>
    </main>
  );
}

export default App;