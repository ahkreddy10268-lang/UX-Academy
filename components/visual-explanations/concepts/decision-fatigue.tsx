/**
 * Decision fatigue — Level-2 relationship figure (conceptual, content-checked).
 * Separates the observation (a shift toward less effortful decisions, seen in
 * some studies) from possible explanations (theories), alternative
 * explanations that can produce the same pattern, and the context a study must
 * record. Based on Maier et al. (2025), Hagger et al. (2016), Pignatiello et al.
 * (2018) and Glöckner (2016).
 */
const SANS = "var(--font-plex-sans), sans-serif";

function Head({ y, children }: { y: number; children: string }) {
  return <text x={0} y={y} fontSize="15" fontWeight={600} fill="var(--ink)" fontFamily={SANS}>{children}</text>;
}

function Line({ x = 0, y, children, muted }: { x?: number; y: number; children: string; muted?: boolean }) {
  return <text x={x} y={y} fontSize="15" fill={muted ? "var(--ink-2)" : "var(--ink)"} fontFamily={SANS}>{children}</text>;
}

function Theory({ x, title, note }: { x: number; title: [string, string]; note: string }) {
  return (
    <g>
      <rect x={x} y={130} width={174} height={86} rx={8} fill="none" stroke="var(--rule-strong)" strokeWidth={1.2} strokeDasharray="5 4" />
      <Line x={x + 12} y={156}>{title[0]}</Line>
      <Line x={x + 12} y={176}>{title[1]}</Line>
      <Line x={x + 12} y={202} muted>{note}</Line>
    </g>
  );
}

export function FatigueExplanations() {
  return (
    <svg
      viewBox="0 0 360 500"
      className="h-auto w-full"
      role="img"
      aria-label="Four sections. 1, observed in some studies: later decisions shift toward less effortful options such as defaults, deferral or the status quo. 2, possible explanations, theories: resource depletion, which a replication found near zero; and attention or motivation shifts, which need testing. 3, alternative explanations that can produce the same pattern: case order, session time limits, and harder cases placed earlier. 4, context to record: time, order, workload and breaks. Footer: observed is not explained; there is no fixed budget."
    >
      <rect x={1} y={1} width={358} height={86} rx={8} fill="var(--soft)" stroke="var(--rule-strong)" strokeWidth={1.2} />
      <text x={14} y={26} fontSize="15" fontWeight={600} fill="var(--ink)" fontFamily={SANS}>1 · Observed (in some studies)</text>
      <Line x={14} y={52}>later decisions shift toward easier</Line>
      <Line x={14} y={74}>options: default, defer, status quo</Line>

      <Head y={118}>2 · Possible explanations (theories)</Head>
      <Theory x={1} title={["resource", "depletion"]} note="replication near zero" />
      <Theory x={185} title={["attention,", "motivation"]} note="needs testing" />

      <Head y={250}>3 · Alternative explanations</Head>
      <Line y={276}>case order · session time limits</Line>
      <Line y={298}>harder cases placed earlier</Line>
      <Line y={320} muted>can produce the same pattern</Line>

      <Head y={360}>4 · Context to record</Head>
      <Line y={386}>time · order · workload · breaks</Line>
      <Line y={408} muted>randomise order where fair</Line>

      <line x1={0} y1={440} x2={360} y2={440} stroke="var(--rule)" strokeWidth={1} />
      <text x={0} y={470} fontSize="15" fill="var(--ink-2)" fontFamily={SANS}>Observed is not explained; no fixed budget</text>
    </svg>
  );
}
