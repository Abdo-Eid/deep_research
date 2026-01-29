export default function Loading() {
  return (
    <div className="min-h-screen bg-slate-50">
      <main className="mx-auto w-full max-w-6xl px-6 py-12">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="h-20 w-full rounded-xl bg-slate-100" />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="h-8 w-48 rounded-full bg-slate-100" />
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-full bg-slate-100" />
              <div className="h-9 w-9 rounded-full bg-slate-100" />
              <div className="h-9 w-28 rounded-full bg-slate-100" />
            </div>
          </div>
        </section>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="h-5 w-80 rounded-full bg-slate-100" />
                <div className="mt-2 h-4 w-36 rounded-full bg-slate-100" />
              </div>
              <div className="h-6 w-20 rounded-full bg-slate-100" />
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <div className="h-6 w-3/4 rounded-full bg-slate-100" />
              <div className="mt-4 space-y-3">
                <div className="h-4 w-full rounded-full bg-slate-100" />
                <div className="h-4 w-11/12 rounded-full bg-slate-100" />
                <div className="h-4 w-10/12 rounded-full bg-slate-100" />
              </div>
              <div className="mt-6 h-4 w-48 rounded-full bg-slate-100" />
              <div className="mt-3 space-y-3">
                <div className="h-4 w-full rounded-full bg-slate-100" />
                <div className="h-4 w-10/12 rounded-full bg-slate-100" />
              </div>
            </div>
          </div>
          <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="h-5 w-24 rounded-full bg-slate-100" />
              <div className="h-5 w-16 rounded-full bg-slate-100" />
            </div>
            <div className="mt-4 space-y-3">
              <div className="h-24 rounded-xl bg-slate-100" />
              <div className="h-24 rounded-xl bg-slate-100" />
              <div className="h-24 rounded-xl bg-slate-100" />
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
