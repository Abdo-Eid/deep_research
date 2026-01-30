import { useEffect, useRef } from "react";
import DepthControls from "./DepthControls";
import { useResearch } from "../context/ResearchContext";

export default function ResearchInput() {
  const controllerRef = useRef<AbortController | null>(null);

  const {
    inputText,
    updateInput,
    depth,
    activeRunId,
    isStreaming,
    error,
    createRun,
    appendToRun,
    setActiveRun,
    setStreaming,
    setRunStatus,
    setError,
    clearError,
  } = useResearch();

  useEffect(() => {
    return () => {
      controllerRef.current?.abort();
    };
  }, []);

  const handleSubmit = async () => {
    const trimmed = inputText.trim();

    if (!trimmed) {
      setError("Please enter a question before researching.");
      return;
    }

    clearError();
    const runId = createRun(trimmed, depth);
    setRunStatus(runId, "researching");

    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      const response = await fetch("/api/research", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: trimmed, depth }),
        signal: controller.signal,
      });

      if (!response.ok || !response.body) {
        const message = await response.text();
        throw new Error(message || "Request failed.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { value, done } = await reader.read();
        if (done) {
          break;
        }

        if (controller.signal.aborted) {
          break;
        }

        appendToRun(runId, decoder.decode(value, { stream: true }));
      }

      setRunStatus(runId, "complete");
      updateInput("");
    } catch (err) {
      if (controller.signal.aborted) {
        setRunStatus(runId, "idle");
        return;
      }

      setRunStatus(runId, "error");
      const message = err instanceof Error ? err.message : "Streaming failed.";
      setError(message);
    } finally {
      setStreaming(false);
      controllerRef.current = null;
    }
  };

  const handleCancel = () => {
    if (!isStreaming) {
      return;
    }

    controllerRef.current?.abort();
    setStreaming(false);
    if (activeRunId) {
      setRunStatus(activeRunId, "idle");
    }
  };

  const handleNewRun = () => {
    updateInput("");
    clearError();
    setStreaming(false);
    setActiveRun(null);
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <textarea
        className="min-h-35 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-100"
        placeholder="What would you like to research today? Enter your academic or technical query..."
        value={inputText}
        onChange={(event) => {
          updateInput(event.target.value);
          if (error) {
            clearError();
          }
        }}
      />
      {error ? (
        <div className="mt-2 text-xs font-semibold text-rose-600">{error}</div>
      ) : null}
      {isStreaming ? (
        <div className="mt-2 text-xs font-semibold text-slate-500">
          Cancel the current run to start a new one.
        </div>
      ) : null}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <DepthControls />
        <div className="flex items-center gap-2">
          <button
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600"
            type="button"
            onClick={handleNewRun}
          >
            New Run
          </button>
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
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${
              isStreaming
                ? "border-rose-200 bg-rose-50 text-rose-600 hover:border-rose-300"
                : "border-slate-300 text-slate-600 hover:border-slate-400"
            }`}
            type="button"
            onClick={handleCancel}
            disabled={!isStreaming}
          >
            Cancel
          </button>
          <button
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-white shadow-sm transition ${
              isStreaming
                ? "cursor-not-allowed bg-blue-300"
                : "bg-blue-600 hover:bg-blue-500"
            }`}
            type="button"
            onClick={handleSubmit}
            disabled={isStreaming}
          >
            Research
            <span aria-hidden="true">⚡</span>
          </button>
        </div>
      </div>
    </section>
  );
}
