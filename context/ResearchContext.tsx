"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type { Depth, ResearchState, Run, RunStatus, Source } from "../lib/types";

type ResearchActions = {
  createRun: (query: string, depth: Depth) => string;
  setActiveRun: (runId: string | null) => void;
  updateInput: (text: string) => void;
  setDepth: (depth: Depth) => void;
  setStreaming: (isStreaming: boolean) => void;
  setError: (message: string) => void;
  clearError: () => void;
  appendToRun: (runId: string, chunk: string) => void;
  setRunSources: (runId: string, sources: Source[]) => void;
  setRunStatus: (runId: string, status: RunStatus) => void;
};

type ResearchContextValue = ResearchState & ResearchActions;

const ResearchContext = createContext<ResearchContextValue | null>(null);

const initialState: ResearchState = {
  runs: [],
  activeRunId: null,
  inputText: "",
  depth: "normal",
  isStreaming: false,
  error: null,
};

function createRunModel(query: string, depth: Depth): Run {
  const now = new Date();

  return {
    id: `run-${now.getTime()}`,
    query,
    createdAt: now.toLocaleString(),
    status: "researching",
    depth,
    answer: "",
    sources: [],
  };
}

export function ResearchProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ResearchState>(initialState);

  const createRun = useCallback((query: string, depth: Depth) => {
    const nextRun = createRunModel(query, depth);

    setState((prev) => ({
      ...prev,
      runs: [nextRun, ...prev.runs],
      activeRunId: nextRun.id,
      isStreaming: true,
      error: null,
    }));

    return nextRun.id;
  }, []);

  const setActiveRun = useCallback((runId: string | null) => {
    setState((prev) => ({
      ...prev,
      activeRunId: runId,
    }));
  }, []);

  const updateInput = useCallback((text: string) => {
    setState((prev) => ({
      ...prev,
      inputText: text,
    }));
  }, []);

  const setDepth = useCallback((depthValue: Depth) => {
    setState((prev) => ({
      ...prev,
      depth: depthValue,
    }));
  }, []);

  const setStreaming = useCallback((nextValue: boolean) => {
    setState((prev) => ({
      ...prev,
      isStreaming: nextValue,
    }));
  }, []);

  const setError = useCallback((message: string) => {
    setState((prev) => ({
      ...prev,
      error: message,
      isStreaming: false,
    }));
  }, []);

  const clearError = useCallback(() => {
    setState((prev) => ({
      ...prev,
      error: null,
    }));
  }, []);

  const appendToRun = useCallback((runId: string, chunk: string) => {
    setState((prev) => ({
      ...prev,
      runs: prev.runs.map((run) =>
        run.id === runId
          ? { ...run, answer: `${run.answer}${chunk}` }
          : run
      ),
    }));
  }, []);

  const setRunSources = useCallback((runId: string, sources: Source[]) => {
    setState((prev) => ({
      ...prev,
      runs: prev.runs.map((run) =>
        run.id === runId ? { ...run, sources } : run
      ),
    }));
  }, []);

  const setRunStatus = useCallback((runId: string, status: RunStatus) => {
    setState((prev) => ({
      ...prev,
      runs: prev.runs.map((run) =>
        run.id === runId ? { ...run, status } : run
      ),
    }));
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      createRun,
      setActiveRun,
      updateInput,
      setDepth,
      setStreaming,
      setError,
      clearError,
      appendToRun,
      setRunSources,
      setRunStatus,
    }),
    [
      state,
      createRun,
      setActiveRun,
      updateInput,
      setDepth,
      setStreaming,
      setError,
      clearError,
      appendToRun,
      setRunSources,
      setRunStatus,
    ]
  );

  return (
    <ResearchContext.Provider value={value}>
      {children}
    </ResearchContext.Provider>
  );
}

export function useResearch() {
  const context = useContext(ResearchContext);

  if (!context) {
    throw new Error("useResearch must be used within ResearchProvider");
  }

  return context;
}
