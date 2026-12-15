/**
 * Plates for Block C (D-138): Accessibility & Inclusive Design entries.
 * Sheet canvas; colour only through S.* tokens; text at or above T.min.
 */
import type { IllustrationEntry } from "../illustration-types";
import { Marker, S, T, UiButton, UiFrame, UiText, Verdict } from "../system/sheet";

const hair = { vectorEffect: "non-scaling-stroke" as const, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/* Inclusive design: one design decision (captions) checked against permanent, temporary and situational exclusion, then "who is still missing?". */
const ID_A = 220;
const ID_B = 336;
const ID_ROWS = [
  { y: 142, head: "Permanent", sub: "deaf viewer" },
  { y: 182, head: "Temporary", sub: "ear infection" },
  { y: 222, head: "Situational", sub: "loud train" },
] as const;

export const inclusiveDesignPlate: IllustrationEntry = {
  slug: "inclusive-design",
  title: "Inclusive design plate",
  canvas: "sheet",
  description:
    "Two versions of the same illustrative video player sit side by side: the first plays with sound only; the second shows a caption bar reading 'Due 2pm'. Below them, rows list three people who meet the same barrier for different reasons: Permanent, a deaf viewer; Temporary, a viewer with an ear infection; Situational, a viewer on a loud train. Each row has a cross under the sound-only player and a tick under the captioned one. A last row, 'Still missing?', names a sign-language user, with a cross under sound only and a question mark under captions, because captions are not sign language.",
  key: [
    { n: "1", label: "A design demand", detail: "sound-only video asks every viewer to hear; anyone who cannot, for any reason, is excluded by that decision" },
    { n: "2", label: "Lower the demand", detail: "captions remove the need to hear, starting from one group's need" },
    { n: "3", label: "Solve for one, extend to many", detail: "the same change helps people excluded permanently, temporarily or by their situation; their experiences are not equivalent" },
    { n: "4", label: "Who is still missing?", detail: "a person whose first language is a sign language may still be excluded; inclusive design keeps asking" },
  ],
  Art: () => (
    <g>
      <UiFrame x={168} y={14} w={104} h={96}>
        <rect x={8} y={6} width={88} height={50} rx={4} fill={S.soft} stroke={S.rule} strokeWidth="0.8" {...hair} />
        <path d="M46 22 L60 31 L46 40 Z" fill={S.ink2} />
        <UiText x={52} y={70} anchor="middle">
          Sound only
        </UiText>
      </UiFrame>
      <UiFrame x={284} y={14} w={104} h={96}>
        <rect x={8} y={6} width={88} height={50} rx={4} fill={S.soft} stroke={S.rule} strokeWidth="0.8" {...hair} />
        <path d="M47 13 L57 20 L47 27 Z" fill={S.ink2} />
        <rect x={20} y={34} width={64} height={18} rx={3} fill={S.ink} />
        <UiText x={52} y={47} anchor="middle" tone="surface">
          Due 2pm
        </UiText>
        <UiText x={52} y={70} anchor="middle">
          Captions on
        </UiText>
      </UiFrame>

      <UiText x={10} y={40} size={T.strong} weight={600}>
        One decision,
      </UiText>
      <UiText x={10} y={60} size={T.strong} weight={600}>
        many people
      </UiText>
      <UiText x={10} y={90} tone="ink3" mono>
        WHO MEETS IT
      </UiText>

      {[121, 161, 201, 241, 284].map((y) => (
        <path key={y} d={`M10 ${y} H390`} stroke={S.rule} strokeWidth="0.8" {...hair} />
      ))}

      {ID_ROWS.map((row) => (
        <g key={row.head}>
          <UiText x={10} y={row.y - 3} weight={600}>
            {row.head}
          </UiText>
          <UiText x={10} y={row.y + 14} tone="ink2">
            {row.sub}
          </UiText>
          <Verdict x={ID_A} y={row.y + 2} ok={false} />
          <Verdict x={ID_B} y={row.y + 2} ok />
        </g>
      ))}

      <UiText x={10} y={259} weight={600}>
        Still missing?
      </UiText>
      <UiText x={10} y={276} tone="ink2">
        sign-language user
      </UiText>
      <Verdict x={ID_A} y={264} ok={false} />
      <circle cx={ID_B} cy={264} r={9} fill={S.surface} stroke={S.ink} strokeWidth="1.1" {...hair} />
      <UiText x={ID_B} y={269} weight={600} anchor="middle">
        ?
      </UiText>

      <Marker x={168} y={14} n={1} />
      <Marker x={284} y={14} n={2} />
      <Marker x={156} y={182} n={3} />
      <Marker x={156} y={264} n={4} />
    </g>
  ),
};

/* Semantic HTML: one card that looks the same, built from divs or from HTML elements, and what assistive technology and the keyboard get from each. */
const SH_L = 12;
const SH_R = 212;

export const semanticHtmlPlate: IllustrationEntry = {
  slug: "semantic-html",
  title: "Semantic HTML plate",
  canvas: "sheet",
  description:
    "An illustrative checkout card with the heading 'Checkout' and a 'Pay now' button, labelled 'Same look, two builds'. Below it, two columns. The left, 'DIV MARKUP', shows the card built as '<div> Checkout' and '<div> Pay now'; a screen reader announces only 'Checkout' and 'Pay now', and a cross marks 'Tab skips it'. The right, 'HTML ELEMENTS', shows '<h2> Checkout' and '<button> Pay now'; a screen reader announces 'Checkout, heading 2' and 'Pay now, button', and a tick marks 'Tab, Enter, Space'. Numbered markers point to the card, the element names, the announcements and the keyboard row.",
  key: [
    { n: "1", label: "Same pixels", detail: "styling can make a div look exactly like a heading or a button; the screen shows nothing of the difference" },
    { n: "2", label: "Elements carry meaning", detail: "h2 and button have defined semantics in the HTML standard; div has none" },
    { n: "3", label: "Meaning reaches assistive technology", detail: "the browser maps each element to a role in the accessibility tree, so a screen reader can say 'heading 2' and 'button' and list headings for navigation" },
    { n: "4", label: "Behaviour comes with it", detail: "a native button is focusable and works with Enter and Space; a div needs a role, tabindex and key handling added by hand" },
  ],
  Art: () => (
    <g>
      <UiText x={10} y={40} size={T.strong} weight={600}>
        Same look,
      </UiText>
      <UiText x={10} y={60} size={T.strong} weight={600}>
        two builds
      </UiText>
      <UiFrame x={150} y={8} w={200} h={84}>
        <UiText x={16} y={24} size={T.strong} weight={600}>
          Checkout
        </UiText>
        <UiButton x={16} y={32} w={96} label="Pay now" />
      </UiFrame>

      <path d="M200 104 V292" stroke={S.rule} strokeWidth="0.8" {...hair} />

      <UiText x={SH_L} y={118} tone="ink3" mono>
        DIV MARKUP
      </UiText>
      <UiText x={SH_R} y={118} tone="ink3" mono>
        HTML ELEMENTS
      </UiText>

      <UiText x={SH_L} y={144} mono>
        {"<div> Checkout"}
      </UiText>
      <UiText x={SH_L} y={162} mono>
        {"<div> Pay now"}
      </UiText>
      <UiText x={SH_R} y={144} mono>
        {"<h2> Checkout"}
      </UiText>
      <UiText x={SH_R} y={162} mono>
        {"<button> Pay now"}
      </UiText>

      <UiText x={SH_L} y={192} tone="ink2">
        Screen reader hears
      </UiText>
      <UiText x={SH_R} y={192} tone="ink2">
        Screen reader hears
      </UiText>
      <UiText x={SH_L} y={212} weight={600}>
        Checkout
      </UiText>
      <UiText x={SH_L} y={230} weight={600}>
        Pay now
      </UiText>
      <UiText x={SH_R} y={212} weight={600}>
        Checkout, heading 2
      </UiText>
      <UiText x={SH_R} y={230} weight={600}>
        Pay now, button
      </UiText>

      <Verdict x={SH_L + 9} y={265} ok={false} />
      <UiText x={SH_L + 26} y={270}>
        Tab skips it
      </UiText>
      <Verdict x={SH_R + 9} y={265} ok />
      <UiText x={SH_R + 26} y={270}>
        Tab, Enter, Space
      </UiText>

      <Marker x={150} y={8} n={1} />
      <Marker x={376} y={153} n={2} />
      <Marker x={376} y={221} n={3} />
      <Marker x={376} y={265} n={4} />
    </g>
  ),
};

const plates: IllustrationEntry[] = [inclusiveDesignPlate, semanticHtmlPlate];
export default plates;
