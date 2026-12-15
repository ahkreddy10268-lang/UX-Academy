/**
 * Plates for Block B (D-138): Ethical Design entries.
 * Sheet canvas; colour only through S.* tokens; text at or above T.min.
 */
import type { IllustrationEntry } from "../illustration-types";
import { Marker, S, UiButton, UiText, Verdict } from "../system/sheet";

const hair = { vectorEffect: "non-scaling-stroke" as const, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/* Ethical design: one illustrative location prompt written three ways, tested against Susser, Roessler and Nissenbaum's distinctions. */
const ED_W = 124;
const ED_X = [8, 138, 268];
const ED_TOP = 28;
const ED_H = 150;
const ED_CARDS: { kind: string; title: string; body: [string, string] }[] = [
  { kind: "Persuasion", title: "Use location?", body: ["To show buses", "near you."] },
  { kind: "Coercion", title: "Allow location", body: ["Needed to", "continue."] },
  { kind: "Manipulation", title: "Don't miss out", body: ["Friends nearby", "are waiting."] },
];
/** Tests under each card: influence in the open · choice kept · gives reasons. */
const ED_TESTS: { label: string; ok: [boolean, boolean, boolean] }[] = [
  { label: "In the open", ok: [true, true, false] },
  { label: "Choice kept", ok: [true, false, true] },
  { label: "Gives reasons", ok: [true, false, false] },
];
const ED_ROW0 = 204;
const ED_ROW = 32;

export const ethicalDesignPlate: IllustrationEntry = {
  slug: "ethical-design",
  title: "Ethical design plate",
  canvas: "sheet",
  description:
    "The same illustrative request to use a person's location, written three ways, with a three-row test beneath. Persuasion asks 'Use location?', gives the reason 'To show buses near you' and offers 'Share' and 'Not now' as two equal buttons. Coercion says 'Allow location: needed to continue' and offers only a filled 'Share' button. Manipulation says 'Don't miss out: friends nearby are waiting', offers a large filled 'Share' button and a small grey link reading 'No, stay alone'. Under each prompt, three tests are marked with a tick or a cross: in the open, choice kept, gives reasons. Persuasion passes all three. Coercion is in the open but keeps no choice and gives no reasons. Manipulation keeps the choice but is not in the open and gives no genuine reasons, only pressure.",
  key: [
    { n: "1", label: "Persuasion", detail: "offers reasons the person can think about and evaluate; almost always acceptable (Susser, Roessler and Nissenbaum 2019)" },
    { n: "2", label: "Coercion", detail: "constrains the options until only the intended course makes sense; open about it, but almost never acceptable" },
    { n: "3", label: "Manipulation", detail: "hidden influence on a weak point, here social pressure and a shaming refusal; the person is not constrained but steered without noticing" },
    { n: "4", label: "Three tests", detail: "is the influence in the open, is the choice kept, are reasons given? A design that only works while unnoticed fails the first" },
  ],
  Art: ({ detail }) => (
    <g>
      {ED_CARDS.map((c, i) => {
        const x = ED_X[i];
        const y = ED_TOP;
        return (
          <g key={c.kind}>
            <UiText x={x + 2} y={18} mono tone="ink3">{c.kind}</UiText>
            <rect x={x} y={y} width={ED_W} height={ED_H} rx={10} fill={S.surface} stroke={S.ruleStrong} strokeWidth="0.8" {...hair} />
            <UiText x={x + 10} y={y + 24} weight={600}>{c.title}</UiText>
            <UiText x={x + 10} y={y + 46} tone="ink2">{c.body[0]}</UiText>
            <UiText x={x + 10} y={y + 63} tone="ink2">{c.body[1]}</UiText>
            {i === 0 && (
              <>
                <UiButton x={x + 10} y={y + 82} w={ED_W - 20} label="Share" variant="secondary" />
                <UiButton x={x + 10} y={y + 114} w={ED_W - 20} label="Not now" variant="secondary" />
              </>
            )}
            {i === 1 && <UiButton x={x + 10} y={y + 82} w={ED_W - 20} label="Share" />}
            {i === 2 && (
              <>
                <UiButton x={x + 10} y={y + 80} w={ED_W - 20} h={32} label="Share" />
                <UiText x={x + 10} y={y + 136} tone="ink3">No, stay alone</UiText>
              </>
            )}
          </g>
        );
      })}

      <line x1={8} y1={ED_ROW0 - 18} x2={392} y2={ED_ROW0 - 18} stroke={S.rule} strokeWidth="0.8" {...hair} />
      {ED_TESTS.map((t, r) => {
        const cy = ED_ROW0 + r * ED_ROW;
        return (
          <g key={t.label}>
            {t.ok.map((ok, i) => (
              <g key={i}>
                <Verdict x={ED_X[i] + 12} y={cy} ok={ok} r={8} />
                <UiText x={ED_X[i] + 27} y={cy + 4.6} tone={ok ? "ink" : "ink3"}>{t.label}</UiText>
              </g>
            ))}
          </g>
        );
      })}

      {detail && (
        <>
          <Marker x={ED_X[0] + ED_W - 4} y={ED_TOP + 2} n={1} />
          <Marker x={ED_X[1] + ED_W - 4} y={ED_TOP + 2} n={2} />
          <Marker x={ED_X[2] + ED_W - 4} y={ED_TOP + 2} n={3} />
          <Marker x={388} y={ED_ROW0} n={4} />
        </>
      )}
    </g>
  ),
};

const plates: IllustrationEntry[] = [ethicalDesignPlate];
export default plates;
