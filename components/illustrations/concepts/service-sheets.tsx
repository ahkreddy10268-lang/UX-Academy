/**
 * Plates for Block B (D-138): Service Design & Systems Thinking entries.
 * Sheet canvas; colour only through S.* tokens; text at or above T.min.
 */
import type { IllustrationEntry } from "../illustration-types";
import { Marker, S, UiChip, UiText, Verdict } from "../system/sheet";
import { Card } from "./learning-sheets";

const hair = { vectorEffect: "non-scaling-stroke" as const, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const serviceDesignPlate: IllustrationEntry = {
  slug: "service-design",
  title: "Service design plate",
  canvas: "sheet",
  description:
    "Three nested boxes under the heading 'Three levels of one service'. The outer box is 'Service concept', described as 'value, for whom'. Inside it, 'Service system', described as 'channels and links'. Inside that, 'Service encounter', described as 'one interaction, step by step'. A lower band, 'Designed with the people in it', has four chips: Users, Staff, Managers and Partners.",
  key: [
    { n: "1", label: "Service concept", detail: "what value the service offers, within the wider set of providers a person uses (Patrício, Fisk, Falcão e Cunha and Constantine 2011)" },
    { n: "2", label: "Service system", detail: "the channels and how people move between them; customers meet organisations through many touchpoints, which means joining up functions and partners (Lemon and Verhoef 2016)" },
    { n: "3", label: "Service encounter", detail: "a single interaction mapped step by step, frontstage and backstage, as in a service blueprint (Shostack 1982; Bitner, Ostrom and Morgan 2008)" },
    { n: "4", label: "Designed with", detail: "service designers involve users, staff and managers, and align the people in the system to the user's experience (Kimbell 2011; Yu and Sangiorgi 2018)" },
  ],
  Art: ({ detail }) => (
    <g>
      <Card x={8} y={8} w={384} h={204} title="Three levels of one service">
        <rect x={18} y={40} width={364} height={162} rx={8} fill="none" stroke={S.ruleStrong} strokeWidth="1.1" {...hair} />
        <UiText x={28} y={60} weight={600}>Service concept</UiText>
        <UiText x={372} y={60} anchor="end" tone="ink2">value, for whom</UiText>
        <rect x={40} y={78} width={320} height={114} rx={7} fill={S.sunken} stroke={S.ruleStrong} strokeWidth="1" {...hair} />
        <UiText x={50} y={98} weight={600}>Service system</UiText>
        <UiText x={350} y={98} anchor="end" tone="ink2">channels and links</UiText>
        <rect x={62} y={116} width={276} height={66} rx={6} fill={S.surface} stroke={S.ink2} strokeWidth="1.1" {...hair} />
        <UiText x={74} y={142} weight={600}>Service encounter</UiText>
        <UiText x={74} y={166} tone="ink2">one interaction, step by step</UiText>
      </Card>
      <Card x={8} y={220} w={384} h={72} title="Designed with the people in it">
        <UiChip x={18} y={250} w={84} label="Users" />
        <UiChip x={110} y={250} w={84} label="Staff" />
        <UiChip x={202} y={250} w={84} label="Managers" />
        <UiChip x={294} y={250} w={86} label="Partners" />
      </Card>
      {detail && (
        <>
          <Marker x={196} y={54} n={1} />
          <Marker x={196} y={92} n={2} />
          <Marker x={316} y={150} n={3} />
          <Marker x={372} y={234} n={4} />
        </>
      )}
    </g>
  ),
};

/* Service blueprint plate: one illustrative scenario (account opening). */
const BP_COLS = [124, 236, 348];
const BP_ROWS: { y: number; label: string; items: string[] }[] = [
  { y: 14, label: "Evidence", items: ["Web form", "Branch desk", "Card letter"] },
  { y: 50, label: "Customer", items: ["Apply online", "Visit branch", "Get card"] },
  { y: 96, label: "Front", items: ["Online form", "Asks address", ""] },
  { y: 146, label: "Back", items: ["Check ID", "Re-key data", "Print card"] },
  { y: 196, label: "Support", items: ["Web app", "Branch app", "Card bureau"] },
];

export const serviceBlueprintsPlate: IllustrationEntry = {
  slug: "service-blueprints",
  title: "Service blueprint plate",
  canvas: "sheet",
  description:
    "An illustrative blueprint for opening a bank account, in five rows and three steps. Rows: Evidence (web form, branch desk, card letter), Customer (apply online, visit branch, get card), Front (online form, asks address), Back (check ID, re-key data, print card) and Support (web app, branch app, card bureau). Three horizontal lines separate them: the line of interaction under the customer row, a dashed line of visibility under the front row, and a dotted line of internal interaction above the support row. Vertical lines connect each column. The 'Asks address' step is marked as a problem, and a cross between the web app and the branch app shows they are not linked; a note reads 'Branch cannot see the online form, so it asks again'.",
  key: [
    { n: "1", label: "Line of interaction", detail: "where the person meets the organisation, in person or through self-service technology (Gibbons, Nielsen Norman Group 2017)" },
    { n: "2", label: "Line of visibility", detail: "above it, what the person sees; below it, work out of sight (Shostack 1982, as described by Kimbell 2011)" },
    { n: "3", label: "Line of internal interaction", detail: "separates contact staff from the teams and systems that support them" },
    { n: "4", label: "Failure point", detail: "illustrative: the branch app cannot read the online form, so staff ask again; reusing information gathered earlier removes the repeat (Gibbons 2017)" },
  ],
  Art: ({ detail }) => (
    <g>
      {BP_ROWS.map((r) => (
        <g key={r.label}>
          <UiText x={8} y={r.y + 18} mono tone="ink3">{r.label}</UiText>
          {r.items.map((it, i) => {
            if (!it) return null;
            const problem = it === "Asks address";
            const cx = BP_COLS[i];
            return (
              <g key={it}>
                <rect x={cx - 46} y={r.y} width={92} height={26} rx={5} fill={problem ? S.errorWash : r.label === "Customer" ? S.sunken : S.surface} stroke={problem ? S.error : S.ink2} strokeWidth={problem ? 1.3 : 0.9} {...hair} />
                <UiText x={cx} y={r.y + 17.5} anchor="middle" weight={r.label === "Customer" ? 600 : 400}>{it}</UiText>
              </g>
            );
          })}
        </g>
      ))}
      {BP_COLS.map((cx, i) => (
        <g key={cx}>
          <line x1={cx} y1={76} x2={cx} y2={i === 2 ? 146 : 96} stroke={S.ink3} strokeWidth="0.9" {...hair} />
          {i < 2 && <line x1={cx} y1={122} x2={cx} y2={146} stroke={S.ink3} strokeWidth="0.9" {...hair} />}
          <line x1={cx} y1={172} x2={cx} y2={196} stroke={S.ink3} strokeWidth="0.9" {...hair} />
        </g>
      ))}
      <line x1={72} y1={86} x2={378} y2={86} stroke={S.ink2} strokeWidth="1.1" {...hair} />
      <line x1={72} y1={134} x2={378} y2={134} stroke={S.ink} strokeWidth="1.4" strokeDasharray="6 4" {...hair} />
      <line x1={72} y1={184} x2={378} y2={184} stroke={S.ink3} strokeWidth="1" strokeDasharray="1.5 3" {...hair} />
      <line x1={170} y1={209} x2={190} y2={209} stroke={S.error} strokeWidth="1" strokeDasharray="2 2" {...hair} />
      <Verdict x={180} y={209} ok={false} r={6.5} />
      <Verdict x={20} y={262} ok={false} />
      <UiText x={36} y={267}>Branch cannot see the online form, so it asks again</UiText>
      {detail && (
        <>
          <Marker x={390} y={86} n={1} />
          <Marker x={390} y={134} n={2} />
          <Marker x={390} y={184} n={3} />
          <Marker x={180} y={240} n={4} />
        </>
      )}
    </g>
  ),
};

const plates: IllustrationEntry[] = [serviceDesignPlate, serviceBlueprintsPlate];
export default plates;
