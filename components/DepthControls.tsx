import { useResearch } from "../context/ResearchContext";

const options = ["Shallow", "Normal", "Deep"] as const;

const depthMap = {
  Shallow: "shallow",
  Normal: "normal",
  Deep: "deep",
} as const;

export default function DepthControls() {
  const { depth, setDepth } = useResearch();

  return (
    <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 p-1">
      {options.map((label) => {
        const value = depthMap[label];
        const isActive = depth === value;

        return (
          <button
            key={label}
            type="button"
            className={`rounded-full px-4 py-1 text-xs font-semibold transition ${
              isActive
                ? "bg-white text-blue-600 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
            onClick={() => setDepth(value)}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
