/**
 * Plates for Block C (D-138): Accessibility & Inclusive Design entries.
 * Sheet canvas; colour only through S.* tokens; text at or above T.min.
 */
import type { IllustrationEntry } from "../illustration-types";
import { Marker, S, T, TextBar, UiButton, UiField, UiFrame, UiText, Verdict } from "../system/sheet";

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

/* Keyboard accessibility: one product page and its tab order, with a skip link, a single tab stop for a tab list (arrows inside) and a visible focus indicator. */
const KB_ORDER = ["Skip link", "Nav links", "Search", "Tabs (1 stop)", "Add to basket"] as const;
const KB_Y = [66, 104, 142, 180, 222] as const;

export const keyboardAccessibilityPlate: IllustrationEntry = {
  slug: "keyboard-accessibility",
  title: "Keyboard accessibility plate",
  canvas: "sheet",
  description:
    "An illustrative product page with, from top to bottom, a 'Skip to content' link, navigation links Home, Orders and Help, a Search field, a tab list with Details (selected), Delivery and Returns, a note 'arrows between tabs', two lines of panel text and an 'Add to basket' button outlined by a focus ring. Beside the page, a column headed 'Tab order' lists the stops in sequence, joined by downward arrows: Skip link, Nav links, Search, Tabs (1 stop), Add to basket, the last outlined as the current focus.",
  key: [
    { n: "1", label: "Skip link", detail: "the first Tab stop lets keyboard users bypass repeated navigation and go straight to the content" },
    { n: "2", label: "Order follows the page", detail: "Tab moves through controls in the order they appear in the source, which matches the visual reading order" },
    { n: "3", label: "One stop per widget", detail: "the tab list takes one Tab stop; arrow keys move between its tabs, as in desktop interfaces" },
    { n: "4", label: "Visible focus", detail: "a clear focus indicator shows where the next key press will act" },
  ],
  Art: () => (
    <g>
      <UiFrame x={8} y={8} w={244} h={284}>
        <rect x={10} y={8} width={120} height={24} rx={4} fill={S.surface} stroke={S.ruleStrong} strokeWidth="0.8" {...hair} />
        <UiText x={18} y={25} tone="accent">
          Skip to content
        </UiText>
        <UiText x={12} y={52} tone="accent">
          Home
        </UiText>
        <UiText x={60} y={52} tone="accent">
          Orders
        </UiText>
        <UiText x={122} y={52} tone="accent">
          Help
        </UiText>
        <UiField x={12} y={76} w={150} label="Search" />
        {[
          { x: 12, w: 72, label: "Details", sel: true },
          { x: 84, w: 74, label: "Delivery", sel: false },
          { x: 158, w: 74, label: "Returns", sel: false },
        ].map((t) => (
          <g key={t.label}>
            <rect x={t.x} y={128} width={t.w} height={28} fill={t.sel ? S.soft : S.surface} stroke={S.rule} strokeWidth="0.8" {...hair} />
            {t.sel && <path d={`M${t.x} 156 H${t.x + t.w}`} stroke={S.ink} strokeWidth="2" {...hair} />}
            <UiText x={t.x + t.w / 2} y={147} anchor="middle" weight={t.sel ? 600 : 400}>
              {t.label}
            </UiText>
          </g>
        ))}
        <UiText x={12} y={178} tone="ink2">
          arrows between tabs
        </UiText>
        <TextBar x={12} y={188} w={200} />
        <TextBar x={12} y={200} w={150} />
        <UiButton x={12} y={218} w={130} label="Add to basket" focus />
      </UiFrame>

      <UiText x={268} y={40} tone="ink3" mono>
        TAB ORDER
      </UiText>
      {KB_ORDER.map((label, i) => (
        <g key={label}>
          {i === KB_ORDER.length - 1 && <rect x={262} y={KB_Y[i] - 17} width={124} height={26} rx={6} fill="none" stroke={S.accent} strokeWidth="1.4" {...hair} />}
          <UiText x={270} y={KB_Y[i]} weight={i === KB_ORDER.length - 1 ? 600 : 400}>
            {label}
          </UiText>
          {i < KB_ORDER.length - 1 && <path d={`M282 ${KB_Y[i] + 8} V${KB_Y[i + 1] - 20} M278 ${KB_Y[i + 1] - 24} L282 ${KB_Y[i + 1] - 20} L286 ${KB_Y[i + 1] - 24}`} fill="none" stroke={S.ink2} strokeWidth="1" {...hair} />}
        </g>
      ))}

      <Marker x={152} y={50} n={1} />
      <Marker x={372} y={123} n={2} />
      <Marker x={170} y={204} n={3} />
      <Marker x={166} y={261} n={4} />
    </g>
  ),
};

/* Focus management: one modal dialog's life — focus moves in, the page behind is inert, Tab wraps, and focus returns to the trigger. */
const FM_FILES = [
  { y: 10, name: "budget.xlsx" },
  { y: 44, name: "report.pdf" },
  { y: 78, name: "notes.txt" },
] as const;
const FM_PATH = ["Delete (trigger)", "Cancel, in dialog", "Tab wraps inside", "Esc or Cancel", "Back to Delete"] as const;
const FM_Y = [74, 112, 150, 188, 226] as const;

export const focusManagementPlate: IllustrationEntry = {
  slug: "focus-management",
  title: "Focus management plate",
  canvas: "sheet",
  description:
    "An illustrative file list with three rows, budget.xlsx, report.pdf and notes.txt, each with a Delete button. The page is dimmed because a modal dialog sits over it, titled 'Delete report.pdf?', with two lines of text and two buttons, Cancel and Delete. Cancel has the focus ring. A looped arrow under the buttons runs from Delete back to Cancel. The Delete button in the report.pdf row has a dashed outline marking where focus will return. Beside the page, a column headed 'Focus path' lists the sequence joined by downward arrows: Delete (trigger); Cancel, in dialog; Tab wraps inside; Esc or Cancel; Back to Delete, the last outlined as the final focus.",
  key: [
    { n: "1", label: "Focus moves in", detail: "opening the dialog puts focus inside it; for a destructive step, on the least destructive choice" },
    { n: "2", label: "The page behind is inert", detail: "content outside a modal dialog cannot be reached by keyboard, pointer or screen reader until it closes" },
    { n: "3", label: "Tab stays inside", detail: "Tab and Shift+Tab wrap within the dialog, and Escape closes it" },
    { n: "4", label: "Focus comes back", detail: "on close, focus returns to the control that opened the dialog, so the user continues where they were" },
  ],
  Art: () => (
    <g>
      <UiFrame x={8} y={8} w={248} h={284}>
        {FM_FILES.map((f) => (
          <g key={f.name}>
            <UiText x={12} y={f.y + 18}>
              {f.name}
            </UiText>
            <UiButton x={166} y={f.y + 2} w={70} h={24} label="Delete" variant="secondary" />
          </g>
        ))}
        <rect x={0} y={0} width={248} height={262} fill={S.sunken} fillOpacity={0.7} />
        <rect x={161} y={41} width={80} height={34} rx={9} fill="none" stroke={S.accent} strokeWidth="1.2" strokeDasharray="3 3" {...hair} />
        <rect x={14} y={112} width={220} height={136} rx={8} fill={S.surface} stroke={S.ruleStrong} strokeWidth="0.9" {...hair} />
        <UiText x={28} y={138} size={T.strong} weight={600}>
          Delete report.pdf?
        </UiText>
        <TextBar x={28} y={152} w={176} />
        <TextBar x={28} y={164} w={120} />
        <UiButton x={46} y={184} w={84} label="Cancel" variant="secondary" focus />
        <UiButton x={142} y={184} w={80} label="Delete" />
        <path d="M182 214 C182 236, 88 236, 88 217 M84 222 L88 216 L92 222" fill="none" stroke={S.ink2} strokeWidth="1" {...hair} />
      </UiFrame>

      <UiText x={268} y={46} tone="ink3" mono>
        FOCUS PATH
      </UiText>
      {FM_PATH.map((label, i) => (
        <g key={label}>
          {i === FM_PATH.length - 1 && <rect x={262} y={FM_Y[i] - 17} width={128} height={26} rx={6} fill="none" stroke={S.accent} strokeWidth="1.4" {...hair} />}
          <UiText x={270} y={FM_Y[i]} weight={i === FM_PATH.length - 1 ? 600 : 400}>
            {label}
          </UiText>
          {i < FM_PATH.length - 1 && <path d={`M282 ${FM_Y[i] + 8} V${FM_Y[i + 1] - 20} M278 ${FM_Y[i + 1] - 24} L282 ${FM_Y[i + 1] - 20} L286 ${FM_Y[i + 1] - 24}`} fill="none" stroke={S.ink2} strokeWidth="1" {...hair} />}
        </g>
      ))}

      <Marker x={36} y={219} n={1} />
      <Marker x={124} y={54} n={2} />
      <Marker x={222} y={252} n={3} />
      <Marker x={150} y={88} n={4} />
    </g>
  ),
};

/* ARIA: one toggle button traced from markup to announcement (role, name, state), beside a div that claims the role without its behaviour. */
const AR_PARTS = [
  { x1: 21, x2: 49, label: "NAME" },
  { x1: 60, x2: 156, label: "ROLE" },
  { x1: 167, x2: 200, label: "STATE" },
] as const;
const AR_ROWS = [
  { y: 186, label: "Announced", ok: true },
  { y: 218, label: "Tab reaches it", ok: false },
  { y: 250, label: "Space presses", ok: false },
] as const;

export const ariaPlate: IllustrationEntry = {
  slug: "aria",
  title: "WAI-ARIA plate",
  canvas: "sheet",
  description:
    "Left: an illustrative Mute button, drawn pressed, with a speaker icon. Below it, its markup over four lines: a button element with aria-pressed set to true, containing the text Mute. Below that, what a screen reader says: 'Mute, toggle button, pressed', with brackets marking 'Mute' as the name, 'toggle button' as the role and 'pressed' as the state. Right, in a panel headed 'A role is a promise': a div with role button containing Mute, and three rows: Announced, with a tick; Tab reaches it, with a cross; Space presses, with a cross.",
  key: [
    { n: "1", label: "Role", detail: "comes from the element (button); aria-pressed refines it into a toggle button" },
    { n: "2", label: "State", detail: "aria-pressed adds what HTML cannot express on a button: whether it is on; script must keep it current" },
    { n: "3", label: "Name", detail: "computed from the button's text content, so what users hear matches what they see" },
    { n: "4", label: "A role is a promise", detail: "role=\"button\" changes only what is announced; the focus and keys a button needs must still be scripted" },
  ],
  Art: () => (
    <g>
      <UiText x={12} y={26} tone="ink3" mono>
        RENDERED
      </UiText>
      <rect x={12} y={36} width={98} height={30} rx={6} fill={S.ink} stroke={S.ink} strokeWidth="0.9" {...hair} />
      <path d="M24 47 H29 L35 42 V60 L29 55 H24 Z" fill={S.surface} />
      <path d="M40 46 L48 56 M48 46 L40 56" stroke={S.surface} strokeWidth="1.6" {...hair} />
      <UiText x={58} y={56} tone="surface" weight={600}>
        Mute
      </UiText>

      <UiText x={12} y={94} tone="ink3" mono>
        MARKUP
      </UiText>
      <UiText x={12} y={114} mono>
        {"<button"}
      </UiText>
      <UiText x={28} y={132} mono weight={600}>
        {'aria-pressed="true">'}
      </UiText>
      <UiText x={28} y={150} mono>
        Mute
      </UiText>
      <UiText x={12} y={168} mono>
        {"</button>"}
      </UiText>

      <UiText x={12} y={196} tone="ink3" mono>
        SCREEN READER SAYS
      </UiText>
      <rect x={12} y={204} width={226} height={32} rx={6} fill={S.soft} stroke={S.rule} strokeWidth="0.8" {...hair} />
      <UiText x={22} y={225}>
        Mute, toggle button, pressed
      </UiText>
      {AR_PARTS.map((p) => (
        <g key={p.label}>
          <path d={`M${p.x1} 242 V248 H${p.x2} V242`} fill="none" stroke={S.ink2} strokeWidth="0.9" {...hair} />
          <UiText x={(p.x1 + p.x2) / 2} y={266} tone="ink2" mono anchor="middle">
            {p.label}
          </UiText>
        </g>
      ))}

      <rect x={250} y={14} width={142} height={272} rx={8} fill={S.surface} stroke={S.rule} strokeWidth="0.8" {...hair} />
      <UiText x={262} y={38} tone="ink3" mono>
        A ROLE IS
      </UiText>
      <UiText x={262} y={56} tone="ink3" mono>
        A PROMISE
      </UiText>
      <UiText x={262} y={86} mono>
        {"<div"}
      </UiText>
      <UiText x={270} y={104} mono weight={600}>
        {'role="button">'}
      </UiText>
      <UiText x={270} y={122} mono>
        Mute
      </UiText>
      <UiText x={262} y={140} mono>
        {"</div>"}
      </UiText>
      {AR_ROWS.map((r) => (
        <g key={r.label}>
          <path d={`M258 ${r.y - 22} H386`} stroke={S.rule} strokeWidth="0.8" {...hair} />
          <UiText x={262} y={r.y}>
            {r.label}
          </UiText>
          <Verdict x={376} y={r.y - 5} ok={r.ok} />
        </g>
      ))}

      <Marker x={96} y={109} n={1} />
      <Marker x={226} y={127} n={2} />
      <Marker x={76} y={145} n={3} />
      <Marker x={366} y={50} n={4} />
    </g>
  ),
};

const plates: IllustrationEntry[] = [inclusiveDesignPlate, semanticHtmlPlate, keyboardAccessibilityPlate, focusManagementPlate, ariaPlate];
export default plates;
