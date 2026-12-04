/**
 * Status quo bias — Level-2 relationship figure (conceptual, content-checked).
 * Three families of reasons to stay (Godefroid et al., 2022), with examples
 * from the cited sources, feeding the possible outcomes of a decision about
 * the current option: stay, switch, defer or delegate (forms of decision
 * avoidance studied by Han et al., 2023). Kim & Kankanhalli (2009) and Xiao
 * et al. (2021) supply the examples and the replication boundary.
 */
const SANS = "var(--font-plex-sans), sans-serif";

function Family({ y, title, lines, note }: { y: number; title: string; lines: [string, string]; note?: boolean }) {
  return (
    <g>
      <rect x={1} y={y} width={358} height={74} rx={8} fill="none" stroke="var(--rule-strong)" strokeWidth={1.2} />
      <text x={14} y={y + 24} fontSize="15" fontWeight={600} fill="var(--ink)" fontFamily={SANS}>{title}</text>
      <text x={14} y={y + 46} fontSize="15" fill="var(--ink)" fontFamily={SANS}>{lines[0]}</text>
      <text x={14} y={y + 66} fontSize="15" fill={note ? "var(--ink-2)" : "var(--ink)"} fontFamily={SANS}>{lines[1]}</text>
    </g>
  );
}

function Outcome({ x, label, strong }: { x: number; label: string; strong?: boolean }) {
  return (
    <g>
      <rect x={x} y={318} width={80} height={36} rx={6} fill={strong ? "var(--soft)" : "none"} stroke={strong ? "var(--ink)" : "var(--rule-strong)"} strokeWidth={strong ? 1.6 : 1.2} />
      <text x={x + 40} y={341} fontSize="15" fontWeight={strong ? 600 : 400} fill="var(--ink)" fontFamily={SANS} textAnchor="middle">{label}</text>
    </g>
  );
}

export function StatusQuoExplanations() {
  return (
    <svg
      viewBox="0 0 360 450"
      className="h-auto w-full"
      role="img"
      aria-label="Three families of reasons to stay with the current option. Rational decision making: switching costs and risk of change, which can justify staying. Cognitive misperception: losses loom larger than gains, and existence taken as goodness. Psychological commitment: consistency with past choices, and colleagues and self-efficacy for change. Arrows lead to four possible outcomes: stay, the status quo, emphasised; switch; defer; delegate. Note: staying is a bias only beyond what real costs justify, and it did not appear in every scenario tested."
    >
      <Family y={1} title="Rational decision making" lines={["switching costs · risk of change", "can justify staying"]} note />
      <Family y={83} title="Cognitive misperception" lines={["losses loom larger than gains", "existence taken as goodness"]} />
      <Family y={165} title="Psychological commitment" lines={["consistency with past choices", "colleagues · self-efficacy for change"]} />
      <g stroke="var(--ink-2)" strokeWidth={1.4} fill="none">
        <line x1={180} y1={242} x2={180} y2={268} />
        <path d="M175 262 L180 268 L185 262" />
      </g>
      <text x={0} y={296} fontSize="15" fontWeight={600} fill="var(--ink)" fontFamily={SANS}>Possible outcomes</text>
      <Outcome x={1} label="Stay" strong />
      <Outcome x={93} label="Switch" />
      <Outcome x={185} label="Defer" />
      <Outcome x={277} label="Delegate" />
      <text x={0} y={392} fontSize="15" fill="var(--ink-2)" fontFamily={SANS}>Bias only beyond what real costs justify;</text>
      <text x={0} y={414} fontSize="15" fill="var(--ink-2)" fontFamily={SANS}>not found in every scenario tested</text>
    </svg>
  );
}
