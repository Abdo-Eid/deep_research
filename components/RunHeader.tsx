import type { Run } from "../lib/types";

type RunHeaderProps = Pick<Run, "query" | "createdAt" | "status">;

const statusStyles = {
  idle: "bg-slate-100 text-slate-600",
  researching: "bg-blue-50 text-blue-700",
  error: "bg-rose-50 text-rose-700",
  complete: "bg-emerald-50 text-emerald-700",
};

const statusLabels = {
  idle: "IDLE",
  researching: "ACTIVE",
  error: "ERROR",
  complete: "COMPLETE",
};

export default function RunHeader({ query, createdAt, status }: RunHeaderProps) {
  return (
    <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
      <div>
        <div className="text-lg font-semibold text-slate-900">{query}</div>
        <div className="text-sm text-slate-500">{createdAt}</div>
      </div>
      <span
        className={`rounded-full px-3 py-1 text-xs font-semibold ${
          statusStyles[status]
        }`}
      >
        {statusLabels[status]}
      </span>
    </div>
  );
}
