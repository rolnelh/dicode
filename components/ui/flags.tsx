// Petits drapeaux en SVG (les emojis drapeaux ne s'affichent pas sous Windows).
// Format 3:2, coins arrondis par le CSS (.flag).
const flags = {
  bj: (
    <>
      <rect width="30" height="20" fill="#fcd116" />
      <rect y="10" width="30" height="10" fill="#e8112d" />
      <rect width="12" height="20" fill="#008751" />
    </>
  ),
  ch: (
    <>
      <rect width="30" height="20" fill="#da291c" />
      <rect x="13" y="4" width="4" height="12" fill="#fff" />
      <rect x="9" y="8" width="12" height="4" fill="#fff" />
    </>
  ),
  fr: (
    <>
      <rect width="30" height="20" fill="#fff" />
      <rect width="10" height="20" fill="#002654" />
      <rect x="20" width="10" height="20" fill="#ce1126" />
    </>
  ),
  my: (
    <>
      <rect width="30" height="20" fill="#fff" />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} y={(i * 20) / 7} width="30" height={10 / 7} fill="#cc0001" />
      ))}
      <rect width="15" height={(20 / 14) * 8} fill="#010066" />
      <circle cx="6.2" cy="5.7" r="3.6" fill="#fc0" />
      <circle cx="7.3" cy="5.7" r="3" fill="#010066" />
      <path
        d="M11.6 3.4l.5 1.5 1.5-.6-.9 1.3 1.4.8-1.6.1.2 1.6-1.1-1.2-1.1 1.2.2-1.6-1.6-.1 1.4-.8-.9-1.3 1.5.6z"
        fill="#fc0"
      />
    </>
  ),
};

export type FlagCode = keyof typeof flags;

export const flagNames: Record<FlagCode, string> = {
  bj: "Bénin",
  ch: "Suisse",
  fr: "France",
  my: "Malaisie",
};

export function Flag({ code }: { code: FlagCode }) {
  return (
    <svg className="flag" viewBox="0 0 30 20" width="30" height="20" role="img" aria-label={flagNames[code]}>
      <title>{flagNames[code]}</title>
      {flags[code]}
    </svg>
  );
}
