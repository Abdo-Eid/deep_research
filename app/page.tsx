import AnswerStream from "../components/AnswerStream";
import ResearchInput from "../components/ResearchInput";
import RunHeader from "../components/RunHeader";
import SourcesPanel from "../components/SourcesPanel";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      <main className="mx-auto w-full max-w-6xl px-6 py-12">
        <ResearchInput />
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <RunHeader />
            <AnswerStream />
          </div>
          <SourcesPanel />
        </div>
      </main>
    </div>
  );
}
