/**
 * Plates for Block B (D-138): Emerging (human-AI interaction) entries.
 * Sheet canvas; colour only through S.* tokens; text at or above T.min.
 */
import type { IllustrationEntry } from "../illustration-types";
import { Marker, S, UiButton, UiChip, UiText } from "../system/sheet";

const hair = { vectorEffect: "non-scaling-stroke" as const, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/* Human-AI interaction guidelines: one illustrative mail-sorting feature at each of Amershi et al.'s four moments. */
const HA_STEP = 72;
const HA_TOP = 8;
const HA_H = 64;
const HA_CARD_X = 132;
const HA_CARD_W = 260;
const HA_LINE_X = 20;
const HA_PHASES: { label: [string, string?]; guides: string }[] = [
  { label: ["Initially"], guides: "G1 G2" },
  { label: ["During", "interaction"], guides: "G3 G7 G8" },
  { label: ["When", "wrong"], guides: "G9 G11" },
  { label: ["Over", "time"], guides: "G17 G18" },
];

export const humanAiInteractionPlate: IllustrationEntry = {
  slug: "human-ai-interaction",
  title: "Human-AI interaction guidelines plate",
  canvas: "sheet",
  description:
    "An illustrative email feature called Smart sort, shown at the four moments by which Amershi and colleagues group their eighteen guidelines, joined by a vertical timeline with numbered markers. Initially, an introduction card says 'Smart sort: files receipts and newsletters. Gets about 1 in 10 wrong.', tagged G1 and G2. During interaction, a suggestion asks 'Move to Receipts?' with a filled 'Move' button and a 'Dismiss' button, tagged G3, G7 and G8. When wrong, a notice says 'Moved to Receipts' with 'Undo' and 'Why?' buttons, tagged G9 and G11. Over time, a notice says 'Now also sorts travel.' with a 'Sort settings' button, tagged G17 and G18.",
  key: [
    { n: "1", label: "Initially", detail: "say what the feature can do (G1) and how often it may be wrong (G2) before people rely on it" },
    { n: "2", label: "During interaction", detail: "offer help at a sensible moment (G3), easy to accept (G7) and easy to ignore or dismiss (G8)" },
    { n: "3", label: "When wrong", detail: "make correction cheap (G9) and let people see why the system acted (G11)" },
    { n: "4", label: "Over time", detail: "give global controls (G17) and tell people when the system's capabilities change (G18)" },
  ],
  Art: () => (
    <g>
      <line x1={HA_LINE_X} y1={HA_TOP + HA_H / 2} x2={HA_LINE_X} y2={HA_TOP + 3 * HA_STEP + HA_H / 2} stroke={S.ruleStrong} strokeWidth="1" {...hair} />
      {HA_PHASES.map((p, i) => {
        const y = HA_TOP + i * HA_STEP;
        const mid = y + HA_H / 2;
        return (
          <g key={p.guides}>
            <Marker x={HA_LINE_X} y={mid} n={i + 1} />
            {p.label[1] ? (
              <>
                <UiText x={38} y={mid - 3} mono tone="ink2">{p.label[0]}</UiText>
                <UiText x={38} y={mid + 13} mono tone="ink2">{p.label[1]}</UiText>
              </>
            ) : (
              <UiText x={38} y={mid + 5} mono tone="ink2">{p.label[0]}</UiText>
            )}
            <rect x={HA_CARD_X} y={y} width={HA_CARD_W} height={HA_H} rx={10} fill={S.surface} stroke={S.ruleStrong} strokeWidth="0.8" {...hair} />
            <UiText x={HA_CARD_X + HA_CARD_W - 12} y={y + 22} mono tone="ink3" anchor="end">{p.guides}</UiText>
          </g>
        );
      })}

      {/* 1 Initially: capability and expected error rate. */}
      <UiText x={HA_CARD_X + 12} y={HA_TOP + 22} weight={600}>Smart sort</UiText>
      <UiText x={HA_CARD_X + 12} y={HA_TOP + 40} tone="ink2">Files receipts and newsletters.</UiText>
      <UiText x={HA_CARD_X + 12} y={HA_TOP + 57} tone="ink2">Gets about 1 in 10 wrong.</UiText>

      {/* 2 During interaction: a suggestion that is easy to take or leave. */}
      <UiText x={HA_CARD_X + 12} y={HA_TOP + HA_STEP + 22} weight={600}>Move to Receipts?</UiText>
      <UiButton x={HA_CARD_X + 12} y={HA_TOP + HA_STEP + 31} w={64} label="Move" />
      <UiButton x={HA_CARD_X + 84} y={HA_TOP + HA_STEP + 31} w={76} label="Dismiss" variant="secondary" />

      {/* 3 When wrong: undo and an explanation on request. */}
      <UiText x={HA_CARD_X + 12} y={HA_TOP + 2 * HA_STEP + 22} weight={600}>Moved to Receipts</UiText>
      <UiButton x={HA_CARD_X + 12} y={HA_TOP + 2 * HA_STEP + 31} w={64} label="Undo" variant="secondary" />
      <UiButton x={HA_CARD_X + 84} y={HA_TOP + 2 * HA_STEP + 31} w={64} label="Why?" variant="secondary" />

      {/* 4 Over time: a change announced, with a global control. */}
      <UiText x={HA_CARD_X + 12} y={HA_TOP + 3 * HA_STEP + 22} weight={600}>Now also sorts travel.</UiText>
      <UiButton x={HA_CARD_X + 12} y={HA_TOP + 3 * HA_STEP + 31} w={112} label="Sort settings" variant="secondary" />
    </g>
  ),
};

/* Conversational UX: one illustrative returns chat showing four conversational mechanics. */
const CX_BOT_X = 40;
const CX_RIGHT = 390;
const CX_H = 26;
type CxTurn = { who: "bot" | "user"; y: number; w: number; lines: string[] };
const CX_TURNS: CxTurn[] = [
  { who: "bot", y: 8, w: 254, lines: ["I'm the shop's assistant, a bot.", "I can help with orders and returns."] },
  { who: "user", y: 56, w: 232, lines: ["Return the blue trainers, size 9"] },
  { who: "bot", y: 90, w: 220, lines: ["Got it: blue trainers, size 9."] },
  { who: "user", y: 124, w: 208, lines: ["no wait, the ones from March"] },
  { who: "bot", y: 158, w: 228, lines: ["Sorry, which pair did you mean?"] },
  { who: "user", y: 222, w: 160, lines: ["That's all, thanks"] },
  { who: "bot", y: 256, w: 250, lines: ["Return started for the boots. Bye!"] },
];

function cxBubble(t: CxTurn) {
  const h = t.lines.length === 1 ? CX_H : 40;
  const x = t.who === "bot" ? CX_BOT_X : CX_RIGHT - t.w;
  const user = t.who === "user";
  return (
    <g key={`${t.who}-${t.y}`}>
      <rect x={x} y={t.y} width={t.w} height={h} rx={10} fill={user ? S.ink : S.soft} stroke={user ? S.ink : S.rule} strokeWidth="0.8" {...hair} />
      {t.lines.map((line, i) => (
        <UiText key={line} x={x + 10} y={t.y + 17.5 + i * 15} tone={user ? "surface" : "ink"}>{line}</UiText>
      ))}
    </g>
  );
}

export const conversationalUxPlate: IllustrationEntry = {
  slug: "conversational-ux",
  title: "Conversational UX plate",
  canvas: "sheet",
  description:
    "An illustrative text chat with a shop's returns assistant, read from top to bottom, with the assistant's messages on the left and the customer's on the right. The assistant opens: 'I'm the shop's assistant, a bot. I can help with orders and returns.' The customer writes 'Return the blue trainers, size 9', and the assistant uses both details: 'Got it: blue trainers, size 9.' The customer corrects themselves: 'no wait, the ones from March'. The assistant asks 'Sorry, which pair did you mean?' and offers three options, 'Trainers, 2 Feb', 'Boots, 9 Mar' (selected) and 'Something else'. The customer writes 'That's all, thanks', and the assistant closes: 'Return started for the boots. Bye!'",
  key: [
    { n: "1", label: "Opening", detail: "say that this is a bot and what it can do, so people can set their expectations and their language (Budiu 2018; Luger and Sellen 2016)" },
    { n: "2", label: "Cooperative answer", detail: "people often give more than was asked; use all of it rather than asking again (Google conversation design)" },
    { n: "3", label: "Repair", detail: "the customer corrects themselves; the bot admits it is unsure and offers the likely options, the repair strategy users preferred (Ashktorab et al. 2019)" },
    { n: "4", label: "Closing", detail: "'That's all, thanks' means goodbye; handle the implied meaning and end the conversation cleanly (Google conversation design; Jain et al. 2018)" },
  ],
  Art: () => (
    <g>
      {CX_TURNS.map(cxBubble)}
      <UiChip x={CX_BOT_X} y={190} w={118} label="Trainers, 2 Feb" />
      <UiChip x={CX_BOT_X + 124} y={190} w={100} label="Boots, 9 Mar" selected />
      <UiChip x={CX_BOT_X + 230} y={190} w={110} label="Something else" />
      <Marker x={16} y={28} n={1} />
      <Marker x={16} y={69} n={2} />
      <Marker x={16} y={154} n={3} />
      <Marker x={16} y={235} n={4} />
    </g>
  ),
};

const plates: IllustrationEntry[] = [humanAiInteractionPlate, conversationalUxPlate];
export default plates;
