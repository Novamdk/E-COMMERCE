/**
 * Renders a heading string in which words wrapped in *asterisks* become the
 * italic amber accent (SK's premium heading look, Dec 2026). Strings with no
 * asterisks render unchanged, so translations can opt in one at a time.
 *
 * @param {object} props
 * @param {string} props.text
 */
export function AccentTitle({ text }) {
  const parts = text.split(/\*([^*]+)\*/);
  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <em key={index} className="text-gold-600 italic">
        {part}
      </em>
    ) : (
      part
    ),
  );
}
