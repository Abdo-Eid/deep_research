"use client";

import AnswerStream from "../components/AnswerStream";
import ResearchInput from "../components/ResearchInput";
import RunHeader from "../components/RunHeader";
import SourcesPanel from "../components/SourcesPanel";
import { useResearch } from "../context/ResearchContext";
import type { Run, Source } from "../lib/types";

export default function Home() {
  const { runs, activeRunId, isStreaming } = useResearch();

  const sources: Source[] = [
    {
      id: "1",
      title: "Nature: AI's Role in Modern Peer Review",
      url: "https://nature.com/articles/s41586-024-0000",
      snippet:
        "Initial screenings performed by language models showed a 94% correlation with senior editor assessments regarding basic formatting and scope checks...",
    },
    {
      id: "2",
      title: "arXiv: LLM Contextual Blindspots in Science",
      url: "https://arxiv.org/abs/2401.12345",
      snippet:
        "While Transformers excel at summarization, they lack the domain-specific causal reasoning necessary to identify subtle logic errors in niche methods...",
    },
    {
      id: "3",
      title: "ScienceDirect: Decentralized Review Pilots",
      url: "https://sciencedirect.com/science/article/pii/S123",
      snippet:
        "Implementation of AI matching increased the speed of reviewer recruitment by 40%, significantly alleviating reviewer fatigue...",
    },
    {
      id: "4",
      title: "Elsevier: 2024 AI Ethics Guidelines",
      url: "https://elsevier.com/about/policies/ai-use",
      snippet:
        "The mandatory disclosure policy ensures transparency and maintains the human-centric integrity of the peer-review process across all...",
    },
  ];

  const run: Run = {
    id: "run-001",
    query:
      "The Impact of Large Language Models on Academic Peer-Review Workflows",
    createdAt: "Jan 29, 2026 · 10:42 AM",
    status: "researching",
    depth: "normal",
    answer:
      "The integration of Large Language Models (LLMs) into the academic ecosystem has sparked a fundamental re-evaluation of the peer-review process. Recent studies suggest that automated agents can assist in initial screening, identifying formatting inconsistencies, and detecting potential methodological flaws with a high degree of precision [1]. However, the use of generative AI in drafting reviews introduces significant ethical concerns regarding the confidentiality of unpublished manuscripts and the potential for algorithmic bias.\n\n## Synthesis of Current Methodologies\n\nResearch by Smith et al. highlights that current Transformer-based architectures are capable of summarizing complex experimental results but often struggle with the nuanced context of disciplinary \"common sense\" [2]. This limitation necessitates a \"Human-in-the-loop\" framework where LLMs serve as augmentative tools rather than autonomous evaluators.",
    sources,
  };

  const activeRun =
    runs.find((item) => item.id === activeRunId) ?? run;

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="mx-auto w-full max-w-6xl px-6 py-12">
        <ResearchInput />
        <div className="mt-8 flex flex-col gap-6">
          <div>
            <RunHeader
              query={activeRun.query}
              createdAt={activeRun.createdAt}
              status={activeRun.status}
            />
            <AnswerStream
              query={activeRun.query}
              answer={activeRun.answer}
              isStreaming={isStreaming}
            />
          </div>
          <SourcesPanel sources={activeRun.sources} activeSourceId="2" />
        </div>
      </main>
    </div>
  );
}
