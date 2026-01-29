import CitationLink from "./CitationLink";

export default function AnswerStream() {
  return (
    <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
        The Impact of Large Language Models on Academic Peer-Review Workflows
      </h2>
      <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
        The integration of Large Language Models (LLMs) into the academic ecosystem
        has sparked a fundamental re-evaluation of the peer-review process. Recent
        studies suggest that automated agents can assist in initial screening,
        identifying formatting inconsistencies, and detecting potential methodological
        flaws with a high degree of precision <CitationLink number={1} />. However, the use of generative AI
        in drafting reviews introduces significant ethical concerns regarding the
        confidentiality of unpublished manuscripts and the potential for algorithmic
        bias.
      </p>
      <h3 className="mt-6 text-base font-semibold text-slate-900 sm:text-lg">
        Synthesis of Current Methodologies
      </h3>
      <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
        Research by Smith et al. highlights that current Transformer-based
        architectures are capable of summarizing complex experimental results but
        often struggle with the nuanced context of disciplinary "common sense" <CitationLink number={2} />.
        This limitation necessitates a "Human-in-the-loop" framework where LLMs
        serve as augmentative tools rather than autonomous evaluators.
      </p>
    </section>
  );
}
