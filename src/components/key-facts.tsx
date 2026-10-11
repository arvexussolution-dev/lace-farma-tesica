/** Semantic emphasis preserves the original copy and participates in its parent reveal. */
export function KeyFacts({ text, phrases }: { text: string; phrases: readonly string[] }) {
  const matches = phrases.filter((phrase) => phrase.length > 0 && text.includes(phrase));
  if (!matches.length) return <>{text}</>;
  const escaped = matches.map((phrase) => phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${escaped.join("|")})`, "g"));
  return (
    <>
      {parts.map((part, index) =>
        matches.includes(part) ? (
          <strong key={index} className="font-semibold text-primary">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}
