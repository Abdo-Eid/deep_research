export type Depth = "shallow" | "normal" | "deep";

export type RunStatus = "idle" | "researching" | "error" | "complete";

export interface Source {
  id: string;
  title: string;
  url: string;
  snippet: string;
  verified?: boolean;
  usedFor?: string[];
}

export interface Run {
  id: string;
  query: string;
  createdAt: string;
  status: RunStatus;
  depth: Depth;
  answer: string;
  sources: Source[];
  error?: string;
}

export type ResearchState = {
  runs: Run[];
  activeRunId: string | null;
  inputText: string;
  depth: Depth;
  isStreaming: boolean;
  error: string | null;
};
