import CitationLink from "./CitationLink";
import type { Run } from "../lib/types";

type AnswerStreamProps = Pick<Run, "query" | "answer"> & {
  isStreaming: boolean;
};

function renderWithCitations(text: string) {
  return text.split(/\[(\d+)\]/g).map((chunk, index) => {
    if (index % 2 === 1) {
      const number = Number(chunk);
      return <CitationLink key={`cite-${index}`} number={number} />;
    }

    return <span key={`text-${index}`}>{chunk}</span>;
  });
}

export default function AnswerStream({
  query,
  answer,
  isStreaming,
}: AnswerStreamProps) {
  const blocks = answer.split("\n\n");

  return (
    <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">{query}</h2>
      {blocks.map((block, index) => {
        if (block.startsWith("## ")) {
          return (
            <h3
              key={`heading-${index}`}
              className="mt-6 text-base font-semibold text-slate-900 sm:text-lg"
            >
              {block.replace("## ", "")}
            </h3>
          );
        }

        return (
          <p
            key={`para-${index}`}
            className="mt-4 text-sm leading-7 text-slate-600 sm:text-base"
          >
            {renderWithCitations(block)}
          </p>
        );
      })}
      {isStreaming ? (
        <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-500">
          <span className="animate-pulse">▍</span>
          Streaming response...
        </div>
      ) : null}
    </section>
  );
}
