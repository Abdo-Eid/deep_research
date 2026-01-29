const options = ["Shallow", "Normal", "Deep"] as const;

export default function DepthControls() {
  return (
    <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 p-1">
      {options.map((label) => {
        const isActive = label === "Normal";
        return (
          <button
            key={label}
            type="button"
            className={`rounded-full px-4 py-1 text-xs font-semibold transition ${
              isActive
                ? "bg-white text-blue-600 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
