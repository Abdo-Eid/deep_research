export default function TopBar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="currentColor"
            >
              <path d="M12 2l2.2 5.6L20 9l-5 3.3L16.4 18 12 14.8 7.6 18 9 12.3 4 9l5.8-1.4L12 2z" />
            </svg>
          </div>
          <div>
            <div className="text-lg font-semibold leading-tight">
              Deep Research Assistant
            </div>
            <div className="text-sm text-slate-500">Research workspace</div>
          </div>
        </div>
        <div className="hidden items-center gap-6 text-sm font-medium text-slate-500 md:flex">
          <a className="hover:text-slate-900" href="#">
            History
          </a>
          <a className="hover:text-slate-900" href="#">
            Collections
          </a>
          <a className="hover:text-slate-900" href="#">
            Settings
          </a>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            IDLE
          </div>
          <button
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:border-slate-300 hover:text-slate-700 sm:flex"
            type="button"
            aria-label="Notifications"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M15 17H9c-1.7 0-3-1.3-3-3V9a6 6 0 0 1 12 0v5c0 1.7-1.3 3-3 3Z" />
              <path d="M9 17a3 3 0 0 0 6 0" />
            </svg>
          </button>
          <div className="h-9 w-9 rounded-full border border-slate-200 bg-slate-100" />
        </div>
      </div>
    </header>
  );
}
