/**
 * Sources for Block C (D-138): WAI-ARIA. Each note says what was read. The
 * W3C note "Using ARIA" is a Discontinued Draft and W3C asks that it be cited
 * only as abandoned work, so it is not registered; its native-first advice is
 * taken from the ARIA 1.2 Recommendation and ARIA in HTML instead. Peer-reviewed
 * user studies of ARIA itself are scarce; the research here is one tool paper
 * with a pilot study (Aydin et al. 2020), read at abstract level.
 */
import { defineSources } from "../../lib/content/define";

export default defineSources([
  {
    id: "w3c-wai-aria-overview",
    title: "WAI-ARIA Overview",
    authors: [],
    organisation: "World Wide Web Consortium (W3C), Web Accessibility Initiative",
    url: "https://www.w3.org/WAI/standards-guidelines/aria/",
    type: "official-documentation",
    tier: 1,
    topics: ["ARIA", "standards", "accessibility API mappings"],
    access: "open",
    verification: "url-checked",
    lastVerifiedAt: "2026-12-15",
    notes:
      "Read 2026-12-15. WAI-ARIA, the Accessible Rich Internet Applications suite, defines ways to make dynamic content and advanced controls accessible, especially for people who rely on screen readers and people who cannot use a mouse. Provides roles for widgets (menu, treeitem, slider, progressbar) and page structure (headings, regions), properties for widget states (checked, readonly) and live regions. ARIA 1.2 was published as a completed W3C Recommendation on 6 June 2023; ARIA 1.3 is under development (proposed: roles suggestion, comment and mark; aria-description, aria-braillelabel, aria-brailleroledescription; multiple IDrefs on aria-details). The suite: the ARIA specification (primarily for browser, assistive-technology and tool developers), Core-AAM 1.2, Accessible Name and Description Computation 1.2, HTML-AAM, SVG-AAM, DPUB-ARIA, and the Authoring Practices Guide, which explains considerations not evident from the specification.",
  },
  {
    id: "w3c-wai-aria-13-wd",
    title: "Accessible Rich Internet Applications (WAI-ARIA) 1.3",
    authors: [],
    organisation: "World Wide Web Consortium (W3C)",
    url: "https://www.w3.org/TR/wai-aria-1.3/",
    year: 2026,
    type: "standard",
    tier: 1,
    topics: ["ARIA", "standards"],
    access: "open",
    verification: "url-checked",
    lastVerifiedAt: "2026-12-15",
    notes:
      "Status read 2026-12-15: W3C Working Draft, 4 June 2026 — not a Recommendation. The latest published ARIA Recommendation (the /TR/wai-aria/ link) is still 1.2 of 6 June 2023. Cited only for its status.",
  },
  {
    id: "w3c-accname-12",
    title: "Accessible Name and Description Computation 1.2",
    authors: [],
    organisation: "World Wide Web Consortium (W3C)",
    url: "https://www.w3.org/TR/accname-1.2/",
    year: 2026,
    type: "standard",
    tier: 1,
    topics: ["accessible name", "accessibility tree", "ARIA"],
    access: "open",
    verification: "url-checked",
    lastVerifiedAt: "2026-12-15",
    notes:
      "Read 2026-12-15: W3C Working Draft, 4 November 2026. User agents build an accessibility tree of accessible objects with role, states and properties; the name is a short label giving the object's purpose and the description a further explanation; both are flat strings. Computation order (section 4.3.2): hidden content not referenced is skipped (display:none, visibility:hidden and aria-hidden=true count as hidden; opacity:0 and off-screen content do not); then aria-labelledby; then an embedded control's value; then aria-label; then the host language's label (HTML label, alt) unless presentational; then name from content for roles that allow it; and the tooltip attribute (title) only if nothing else gave a result. HTML-specific rules are in HTML-AAM.",
  },
  {
    id: "w3c-apg-read-me-first",
    title: "Read Me First",
    authors: [],
    organisation: "World Wide Web Consortium (W3C), WAI-ARIA Authoring Practices Guide",
    url: "https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/",
    type: "official-documentation",
    tier: 1,
    topics: ["ARIA", "authoring", "assistive technology support"],
    access: "open",
    verification: "url-checked",
    lastVerifiedAt: "2026-12-15",
    notes:
      "Read 2026-12-15 (informative). 'No ARIA is better than bad ARIA.' ARIA roles, states and properties act like CSS for assistive technologies; incorrect ARIA misrepresents the visual experience to screen-reader users. Principle 1, a role is a promise: div role=button promises scripted keyboard behaviour, because ARIA roles do not make browsers provide keyboard behaviour or styling. Principle 2, ARIA can both cloak and enhance: some ARIA overrides semantics or content (an a with role=menuitem is no longer perceived as a link; aria-label hides the link text from assistive technologies), some adds meaning (button with aria-pressed). Overriding semantics by accident can, for example, turn a table into a log or a list into a navigation region. Testing with each relevant browser and assistive-technology combination is essential; some ARIA features are not supported in any mobile browser, and there is no standardised approach yet for touch interactions.",
  },
  {
    id: "w3c-understanding-label-in-name",
    title: "Understanding Success Criterion 2.5.3: Label in Name",
    authors: [],
    organisation: "World Wide Web Consortium (W3C)",
    url: "https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html",
    type: "website",
    tier: 1,
    topics: ["WCAG", "accessible name", "speech input", "labels"],
    access: "open",
    verification: "url-checked",
    lastVerifiedAt: "2026-12-15",
    notes:
      "Read 2026-12-15 (informative). Level A. For components with labels that include text, the accessible name contains the text presented visually; a best practice is to put the label text at the start of the name. Speech-input users navigate by speaking visible labels ('move to Password'), which fails when the name does not contain them, and a differing name can act as a hidden command activated by accident. Mismatches add cognitive load for speech-input and text-to-speech users. The label is interpreted conservatively as the adjacent text (left of fields, right of checkboxes and radios, inside buttons and tabs).",
  },
  {
    id: "aydin-et-al-2020",
    title: "SaIL: saliency-driven injection of ARIA landmarks",
    authors: ["Aydin, A. S.", "Feiz, S.", "Ashok, V.", "Ramakrishnan, I. V."],
    container: "Proceedings of the 25th International Conference on Intelligent User Interfaces (IUI '20)",
    publisher: "ACM",
    year: 2020,
    pages: "111-115",
    doi: "10.1145/3377325.3377540",
    type: "conference-paper",
    tier: 1,
    topics: ["ARIA landmarks", "screen readers", "navigation"],
    access: "paywalled",
    verification: "bibliographic",
    lastVerifiedAt: "2026-12-15",
    notes:
      "Abstract read (OpenAlex; Crossref metadata). ARIA landmarks let screen-reader users skip blocks of irrelevant or redundant content, but developers use them sporadically and inconsistently, and many pages lack them. SaIL detects important sections with a visual-saliency model trained on sighted users' gaze data and injects landmarks; a pilot study showed potential to reduce screen-reader users' navigation time and effort. No figures are cited from it.",
  },
]);
