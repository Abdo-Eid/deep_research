import DepthControls from "./DepthControls";
import { useResearch } from "../context/ResearchContext";

export default function ResearchInput() {
  const { inputText, updateInput } = useResearch();

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <textarea
        className="min-h-35 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-100"
        placeholder="What would you like to research today? Enter your academic or technical query..."
        value={inputText}
        onChange={(event) => updateInput(event.target.value)}
      />
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <DepthControls />
        <div className="flex items-center gap-2">
          <button
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 hover:text-slate-700"
            type="button"
            aria-label="Attach file"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M21.4 11.1 12 20.5a5 5 0 0 1-7.1-7.1l9.2-9.2a3.6 3.6 0 0 1 5.1 5.1l-9.1 9.1a1.7 1.7 0 0 1-2.4-2.4l8.6-8.6" />
            </svg>
          </button>
          <button
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 hover:text-slate-700"
            type="button"
            aria-label="Browse web"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
            </svg>
          </button>
          <button
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-500"
            type="button"
          >
            Research
            <span aria-hidden="true">⚡</span>
          </button>
        </div>
      </div>
    </section>
  );
}
