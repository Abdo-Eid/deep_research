import type { Source } from "../lib/types";

type SourcesPanelProps = {
  sources: Source[];
  activeSourceId?: string;
};

export default function SourcesPanel({
  sources,
  activeSourceId,
}: SourcesPanelProps) {
  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 text-blue-600">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M4 6.5C4 5.1 5.1 4 6.5 4H20v14.5c0 1-0.8 1.5-1.8 1.5H7" />
              <path d="M6.5 4v14.5C6.5 19.9 5.4 20 4.5 20H4" />
            </svg>
          </span>
          Sources
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
          {sources.length} found
        </span>
      </div>
      <div className="mt-4 space-y-3">
        {sources.map((source) => {
          const isActive = source.id === activeSourceId;

          return (
          <article
            key={source.id}
            className={`rounded-xl border p-4 text-sm shadow-sm transition ${
              isActive
                ? "border-blue-500 bg-blue-50/60"
                : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-start gap-3">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-md text-xs font-semibold ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {source.id}
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="font-semibold text-slate-900">
                    {source.title}
                  </div>
                  {isActive ? (
                    <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                      Active
                    </span>
                  ) : null}
                </div>
                <div className="mt-1 text-xs text-blue-600">{source.url}</div>
                <p className="mt-2 text-xs leading-5 text-slate-600">
                  {source.snippet}
                </p>
              </div>
            </div>
          </article>
          );
        })}
      </div>
    </aside>
  );
}
