type CitationLinkProps = {
  number: number;
};

export default function CitationLink({ number }: CitationLinkProps) {
  return (
    <span className="inline-flex items-center">
      <span className="rounded-md border border-blue-200 bg-blue-50 px-1.5 py-0.5 text-xs font-semibold text-blue-700">
        [{number}]
      </span>
    </span>
  );
}
