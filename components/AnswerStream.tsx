import React from "react";
import ReactMarkdown from "react-markdown";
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

function renderInline(children: React.ReactNode) {
  return React.Children.map(children, (child) => {
    if (typeof child === "string") {
      return renderWithCitations(child);
    }

    return child;
  });
}

export default function AnswerStream({
  query,
  answer,
  isStreaming,
}: AnswerStreamProps) {
  return (
    <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">{query}</h2>
      <ReactMarkdown
        components={{
          h1: ({ children }) => (
            <h3 className="mt-6 text-lg font-semibold text-slate-900">
              {children}
            </h3>
          ),
          h2: ({ children }) => (
            <h3 className="mt-6 text-base font-semibold text-slate-900 sm:text-lg">
              {children}
            </h3>
          ),
          h3: ({ children }) => (
            <h4 className="mt-5 text-sm font-semibold text-slate-900 sm:text-base">
              {children}
            </h4>
          ),
          p: ({ children }) => (
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              {renderInline(children)}
            </p>
          ),
          ul: ({ children }) => (
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-600 sm:text-base">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-slate-600 sm:text-base">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="leading-7">{children}</li>,
          a: ({ children, href }) => (
            <a className="font-semibold text-blue-600" href={href}>
              {children}
            </a>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-slate-900">{children}</strong>
          ),
          code: ({ children }) => (
            <code className="rounded bg-slate-100 px-1 py-0.5 text-xs font-semibold text-slate-700">
              {children}
            </code>
          ),
          blockquote: ({ children }) => (
            <blockquote className="mt-4 border-l-2 border-slate-200 pl-4 text-sm text-slate-500">
              {children}
            </blockquote>
          ),
        }}
      >
        {answer}
      </ReactMarkdown>
      {isStreaming ? (
        <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-500">
          <span className="animate-pulse">▍</span>
          Streaming response...
        </div>
      ) : null}
    </section>
  );
}
