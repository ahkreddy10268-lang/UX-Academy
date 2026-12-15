/**
 * Mere exposure effect — Level-2 comparison figure (illustrative, no data).
 * Three possible shapes of the exposure-liking relationship (rise then level
 * off; rise then decline; little change for already familiar stimuli) and the
 * conditions that can change the shape. Based on Zajonc (1968), Montoya et al.
 * (2017) and Hekkert, Thurgood & Whitfield (2013). No scale and no peak number.
 */
const SANS = "var(--font-plex-sans), sans-serif";

function LegendRow({ y, dash, stroke, label }: { y: number; dash?: string; stroke: string; label: string }) {
  return (
    <g>
      <line x1={4} y1={y - 5} x2={40} y2={y - 5} stroke={stroke} strokeWidth={2.4} strokeDasharray={dash} strokeLinecap="round" />
      <text x={52} y={y} fontSize="15" fill="var(--ink)" fontFamily={SANS}>{label}</text>
    </g>
  );
}

export function ExposureCurves() {
  return (
    <svg
      viewBox="0 0 360 440"
      className="h-auto w-full"
      role="img"
      aria-label="Illustrative shapes, not data, with no scale. Liking is plotted against number of exposures. A solid line rises, then levels off. A dashed line rises, then declines. A dotted line shows little change, as for an already familiar stimulus. Below, conditions that can change the shape: visual or auditory stimulus, exposure duration, sequence and spacing, when ratings are taken, prior familiarity and attention to design. There is no universal peak or number of exposures."
    >
      <text x={0} y={16} fontSize="15" fontWeight={600} fill="var(--ink)" fontFamily={SANS}>Possible shapes (illustrative, no scale)</text>
      <g stroke="var(--rule-strong)" strokeWidth={1.2} fill="none">
        <line x1={40} y1={30} x2={40} y2={190} />
        <line x1={40} y1={190} x2={344} y2={190} />
      </g>
      <text x={0} y={46} fontSize="15" fill="var(--ink-2)" fontFamily={SANS}>liking</text>
      <text x={344} y={212} fontSize="15" fill="var(--ink-2)" fontFamily={SANS} textAnchor="end">exposures →</text>
      <path d="M44 160 C 90 110, 140 80, 200 70 S 300 64, 340 62" fill="none" stroke="var(--ink)" strokeWidth={2.4} strokeLinecap="round" />
      <path d="M44 160 C 90 110, 140 86, 190 84 S 290 120, 340 140" fill="none" stroke="var(--ink-2)" strokeWidth={2.4} strokeDasharray="8 5" strokeLinecap="round" />
      <path d="M44 160 C 120 156, 240 154, 340 152" fill="none" stroke="var(--accent)" strokeWidth={2.4} strokeDasharray="1.5 5" strokeLinecap="round" />

      <LegendRow y={236} stroke="var(--ink)" label="rises, then levels off" />
      <LegendRow y={260} stroke="var(--ink-2)" dash="8 5" label="rises, then declines" />
      <LegendRow y={284} stroke="var(--accent)" dash="1.5 5" label="little change (already familiar)" />

      <text x={0} y={322} fontSize="15" fontWeight={600} fill="var(--ink)" fontFamily={SANS}>Can change the shape</text>
      {["visual or auditory · duration", "sequence and spacing · rating timing", "prior familiarity · attention to design"].map((l, i) => (
        <text key={l} x={0} y={348 + i * 22} fontSize="15" fill="var(--ink)" fontFamily={SANS}>{l}</text>
      ))}
      <text x={0} y={426} fontSize="15" fill="var(--ink-2)" fontFamily={SANS}>No universal peak or number of exposures</text>
    </svg>
  );
}
