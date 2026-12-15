/**
 * Cognitive ease — Level-2 process figure (conceptual, not a measured model).
 * Processing conditions → felt fluency → interpretation (attribution) →
 * possible judgement, with moderators (knowledge, source evidence, context,
 * noticing why it feels easy) that can qualify the interpretation and the
 * judgement. Based on Alter & Oppenheimer (2009) and Brashier & Marsh (2020).
 */
const SANS = "var(--font-plex-sans), sans-serif";

function Stage({ y, h, title, lines, note }: { y: number; h: number; title: string; lines: string[]; note?: string }) {
  return (
    <g>
      <rect x={1} y={y} width={208} height={h} rx={8} fill="none" stroke="var(--rule-strong)" strokeWidth={1.2} />
      <text x={14} y={y + 24} fontSize="15" fontWeight={600} fill="var(--ink)" fontFamily={SANS}>{title}</text>
      {lines.map((l, i) => (
        <text key={l} x={14} y={y + 48 + i * 20} fontSize="15" fill="var(--ink)" fontFamily={SANS}>{l}</text>
      ))}
      {note && (
        <text x={14} y={y + 48 + lines.length * 20 + 6} fontSize="15" fill="var(--ink-2)" fontFamily={SANS}>{note}</text>
      )}
    </g>
  );
}

function Down({ y }: { y: number }) {
  return (
    <g stroke="var(--ink)" strokeWidth={1.4} fill="none">
      <line x1={105} y1={y} x2={105} y2={y + 14} />
      <path d={`M100 ${y + 9} L105 ${y + 15} L110 ${y + 9}`} />
    </g>
  );
}

function Left({ y }: { y: number }) {
  return (
    <g stroke="var(--ink-2)" strokeWidth={1.4} fill="none">
      <line x1={224} y1={y} x2={214} y2={y} strokeDasharray="4 3" />
      <path d={`M219 ${y - 5} L213 ${y} L219 ${y + 5}`} />
    </g>
  );
}

export function FluencyJudgement() {
  return (
    <svg
      viewBox="0 0 360 440"
      className="h-auto w-full"
      role="img"
      aria-label="A conceptual flow in four steps, not a measured model. 1, processing conditions: clarity, priming, simple wording, repetition and easy recall. 2, felt fluency: it feels easy, or hard. 3, interpretation: what the ease is taken to mean. 4, possible judgement: seems familiar, true, liked or certain, a tendency, not a rule. A side panel, can qualify, lists knowledge, source evidence, context and noticing why it feels easy, with dashed arrows into steps 3 and 4."
    >
      <Stage y={1} h={96} title="1 · Processing conditions" lines={["clarity, priming, simple", "wording, repetition,", "easy recall"]} />
      <Down y={99} />
      <Stage y={116} h={64} title="2 · Felt fluency" lines={["it feels easy, or hard"]} />
      <Down y={182} />
      <Stage y={199} h={76} title="3 · Interpretation" lines={["what is the ease", "taken to mean?"]} />
      <Down y={277} />
      <Stage y={294} h={108} title="4 · Possible judgement" lines={["seems familiar, true,", "liked or certain"]} note="a tendency, not a rule" />

      <rect x={226} y={199} width={133} height={203} rx={8} fill="var(--soft)" stroke="var(--rule-strong)" strokeWidth={1.2} strokeDasharray="5 4" />
      <text x={237} y={223} fontSize="15" fontWeight={600} fill="var(--ink)" fontFamily={SANS}>Can qualify</text>
      {["knowledge", "source evidence", "context", "noticing why", "it feels easy"].map((l, i) => (
        <text key={l} x={237} y={252 + i * 22} fontSize="15" fill="var(--ink)" fontFamily={SANS}>{l}</text>
      ))}
      <Left y={237} />
      <Left y={348} />

      <text x={0} y={432} fontSize="15" fill="var(--ink-2)" fontFamily={SANS}>Conceptual sketch, not a measured model</text>
    </svg>
  );
}
