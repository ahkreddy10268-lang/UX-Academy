/**
 * Plates for Block B (D-138): Ethical Design entries.
 * Sheet canvas; colour only through S.* tokens; text at or above T.min.
 */
import type { IllustrationEntry } from "../illustration-types";
import { Marker, S, UiButton, UiText, Verdict } from "../system/sheet";
import type { ReactNode } from "react";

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

/* Deceptive patterns: one illustrative checkout carrying five patterns, and a join path beside a cancel path. Prices are illustrative; the totals are computed. */
const DP_ITEM = 49.0;
const DP_COVER = 6.99;
const DP_FEE = 3.5;
const DP_SHOWN = DP_ITEM + DP_COVER;
const DP_CHARGED = DP_SHOWN + DP_FEE;
const gbp = (n: number) => `£${n.toFixed(2)}`;
const DP_CANCEL = ["Settings", "Account", "Plan", "Survey", "Call us"];

function dpRow(y: number, left: ReactNode, right: string) {
  return (
    <g>
      {left}
      <UiText x={206} y={y} anchor="end" mono>{right}</UiText>
    </g>
  );
}

export const deceptivePatternsPlate: IllustrationEntry = {
  slug: "deceptive-patterns",
  title: "Deceptive patterns plate",
  canvas: "sheet",
  description:
    `An illustrative checkout screen carrying five deceptive patterns, and beside it a comparison of joining and cancelling. The checkout opens with a banner reading 'Offer ends in 09:59'. The basket lists headphones at ${gbp(DP_ITEM)} and, already ticked, 'Travel cover' at ${gbp(DP_COVER)}. A grey line says '14 people viewing'. The total shown is ${gbp(DP_SHOWN)}, but the filled pay button reads 'Pay ${gbp(DP_CHARGED)}', ${gbp(DP_FEE)} more than the total. Beneath it, a small grey link reads 'No, I like paying more'. On the right, joining takes one step, 'Join', while cancelling takes five: Settings, Account, Plan, Survey and Call us.`,
  key: [
    { n: "1", label: "Fake urgency (urgency)", detail: "a countdown that may reset; 157 timers on 140 shopping sites reset or outlived their deadline (Mathur et al. 2019)" },
    { n: "2", label: "Pre-ticked extra (sneaking)", detail: "an optional product already in the basket, using the default effect against the buyer" },
    { n: "3", label: "Activity message (social engineering)", detail: "popularity claims that cannot be checked; third-party plug-ins were found offering ready-made ones" },
    { n: "4", label: "Hidden cost (sneaking)", detail: "the button charges more than the total shown: a fee revealed only at the last step" },
    { n: "5", label: "Confirmshaming (interface interference)", detail: "the refusal is worded to shame, and set small and grey beside a large filled button" },
    { n: "6", label: "Hard to cancel (obstruction)", detail: "one step to join, five to leave, ending in a phone call" },
  ],
  Art: ({ detail }) => (
    <g>
      <rect x={8} y={8} width={232} height={284} rx={10} fill={S.surface} stroke={S.ruleStrong} strokeWidth="0.8" {...hair} />
      <UiText x={20} y={32} weight={600}>Checkout</UiText>
      <rect x={20} y={44} width={186} height={26} rx={6} fill={S.soft} stroke={S.ink3} strokeWidth="0.8" {...hair} />
      <UiText x={30} y={61.5} weight={600}>Offer ends in 09:59</UiText>

      {dpRow(98, <UiText x={20} y={98}>Headphones</UiText>, gbp(DP_ITEM))}
      {dpRow(126, (
        <g>
          <rect x={20} y={114} width={14} height={14} rx={3} fill={S.ink} stroke={S.ink2} strokeWidth="1" {...hair} />
          <path d="M23.5 121 L26 123.5 L30.5 118" fill="none" stroke={S.surface} strokeWidth="1.6" {...hair} />
          <UiText x={42} y={126}>Travel cover</UiText>
        </g>
      ), gbp(DP_COVER))}
      <UiText x={20} y={152} tone="ink3">14 people viewing</UiText>
      <line x1={20} y1={166} x2={206} y2={166} stroke={S.rule} strokeWidth="0.8" {...hair} />
      {dpRow(188, <UiText x={20} y={188} weight={600}>Total</UiText>, gbp(DP_SHOWN))}
      <UiButton x={20} y={204} w={186} h={30} label={`Pay ${gbp(DP_CHARGED)}`} />
      <UiText x={20} y={262} tone="ink3">No, I like paying more</UiText>

      <UiText x={252} y={24} mono tone="ink3">Join</UiText>
      <UiText x={324} y={24} mono tone="ink3">Cancel</UiText>
      <rect x={252} y={36} width={62} height={26} rx={6} fill={S.ink} />
      <UiText x={283} y={53.5} anchor="middle" weight={600} tone="surface">Join</UiText>
      {DP_CANCEL.map((t, i) => {
        const y = 36 + i * 40;
        return (
          <g key={t}>
            <rect x={324} y={y} width={68} height={26} rx={6} fill={S.surface} stroke={S.ink3} strokeWidth="0.9" {...hair} />
            <UiText x={358} y={y + 17.5} anchor="middle">{t}</UiText>
            {i < DP_CANCEL.length - 1 && <path d={`M358 ${y + 28} V${y + 37}`} stroke={S.ink3} strokeWidth="1" {...hair} />}
          </g>
        );
      })}
      <UiText x={252} y={258} mono tone="ink3">1 step</UiText>
      <UiText x={324} y={258} mono tone="ink3">5 steps</UiText>

      {detail && (
        <>
          <Marker x={226} y={57} n={1} />
          <Marker x={226} y={121} n={2} />
          <Marker x={226} y={147} n={3} />
          <Marker x={226} y={219} n={4} />
          <Marker x={226} y={257} n={5} />
          <Marker x={380} y={282} n={6} />
        </>
      )}
    </g>
  ),
};

const plates: IllustrationEntry[] = [ethicalDesignPlate, deceptivePatternsPlate];
export default plates;
