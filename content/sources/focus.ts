/**
 * Sources for Block C (D-138): Focus Management. Each note says what was read.
 * Brown, Jay & Harper (2012), "Tailored presentation of dynamic web content for
 * audio browsers" (IJHCS, doi 10.1016/j.ijhcs.2011.11.001), was located, but its
 * abstract is withheld from OpenAlex and Semantic Scholar and the author's open
 * copy timed out on 2026-12-15, so it is not registered. Peer-reviewed studies of
 * focus placement itself were not found; the user-testing evidence here is one
 * small practitioner study (Sutton 2019), which the entry labels as such.
 */
import { defineSources } from "../../lib/content/define";

export default defineSources([
  {
    id: "w3c-understanding-on-focus",
    title: "Understanding Success Criterion 3.2.1: On Focus",
    authors: [],
    organisation: "World Wide Web Consortium (W3C)",
    url: "https://www.w3.org/WAI/WCAG22/Understanding/on-focus.html",
    type: "website",
    tier: 1,
    topics: ["WCAG", "focus", "change of context", "predictability"],
    access: "open",
    verification: "url-checked",
    lastVerifiedAt: "2026-12-15",
    notes:
      "Read 2026-12-15 (informative). Level A. When any user interface component receives focus, it does not initiate a change of context. Examples of failures: a form submitted automatically on focus, a new window launched on focus, focus moved to another component when a component receives focus; a help dialog that opens when a field receives focus and pulls focus away every time the user tabs past it. Helps people with visual disabilities, cognitive limitations and motor impairments. Sufficient technique G107: use activation, not focus, as the trigger. Failure F55: using script to remove focus when focus is received. Glossary (change of context): major changes that, if made without user awareness, can disorient users who cannot view the whole page at once; includes changes of user agent, viewport, focus and content that changes the meaning of the page. Moving focus to a different component and opening a new window are examples; an expanding outline, dynamic menu or tab control is a change of content, not necessarily a change of context.",
  },
  {
    id: "w3c-understanding-on-input",
    title: "Understanding Success Criterion 3.2.2: On Input",
    authors: [],
    organisation: "World Wide Web Consortium (W3C)",
    url: "https://www.w3.org/WAI/WCAG22/Understanding/on-input.html",
    type: "website",
    tier: 1,
    topics: ["WCAG", "change of context", "forms", "predictability"],
    access: "open",
    verification: "url-checked",
    lastVerifiedAt: "2026-12-15",
    notes:
      "Read 2026-12-15 (informative). Level A. Changing the setting of a component does not automatically cause a change of context unless the user was advised beforehand. Changing a setting (checking a box, typing in a field, choosing an option) differs from activating a link or button; a button that moves focus to a newly opened modal dialog or slide-out navigation panel is activation, not a change of setting. Unexpected changes of context can disorient people with visual or cognitive disabilities to the point of being unable to use the content. Example: phone-number fields that auto-advance focus pass when the behaviour is described before the fields. Techniques include G80 (a submit button triggers the change) and G13 (describe the change beforehand); failures F36 (auto-submitting a form when the last field gets a value) and F37 (opening a new window without warning when a radio, checkbox or select changes).",
  },
  {
    id: "w3c-apg-dialog-modal",
    title: "Dialog (Modal) Pattern",
    authors: [],
    organisation: "World Wide Web Consortium (W3C), WAI-ARIA Authoring Practices Guide",
    url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/",
    type: "official-documentation",
    tier: 1,
    topics: ["dialogs", "focus management", "ARIA", "keyboard"],
    access: "open",
    verification: "url-checked",
    lastVerifiedAt: "2026-12-15",
    notes:
      "Read 2026-12-15 (informative guidance, not a normative standard). Windows under a modal dialog are inert; modal dialogs contain their tab sequence (Tab and Shift+Tab wrap inside), and Escape closes the dialog. Initial focus: generally the first focusable element, but it depends on content — for long or structured content, focus a static element at the start (with tabindex=-1) so the start does not scroll out of view; for an irreversible final step, consider the least destructive action. On close, focus returns to the invoking element unless it no longer exists or the work flow makes another element more logical (example: after an Add Rows dialog, focus the first cell of the first new row). Strongly recommends a visible close or cancel button in the tab sequence. Roles: role=dialog, aria-modal=true, aria-labelledby a visible title, optional aria-describedby. Mark a dialog modal only if code prevents all interaction outside it and styling obscures the outside, because aria-modal can stop some assistive-technology users perceiving outside content.",
  },
  {
    id: "whatwg-html-dialog",
    title: "HTML Living Standard: 4.11.4 The dialog element",
    authors: [],
    organisation: "WHATWG",
    url: "https://html.spec.whatwg.org/multipage/interactive-elements.html#the-dialog-element",
    type: "standard",
    tier: 1,
    topics: ["HTML", "dialogs", "focus", "inert"],
    access: "open",
    verification: "url-checked",
    lastVerifiedAt: "2026-12-15",
    notes:
      "Read 2026-12-15. showModal() makes the dialog the top-most modal dialog and blocks the document, which makes content outside it inert. Before running the dialog focusing steps it records the previously focused element; on close of a modal dialog the user agent runs the focusing steps for that element (without scrolling). The dialog focusing steps pick an initial focus candidate, but the authoring note says they might not substitute for careful thought, so authors should put autofocus on the descendant users are expected to interact with first, or on the dialog itself if there is none. A modal dialog shown with showModal() responds to close requests (closedby Auto behaves as Close Request). Close requests are defined in the interaction section: examples include the Esc key on desktop platforms and the back button or gesture on some mobile platforms such as Android.",
  },
  {
    id: "whatwg-html-inert",
    title: "HTML Living Standard: 6.3.2 The inert attribute",
    authors: [],
    organisation: "WHATWG",
    url: "https://html.spec.whatwg.org/multipage/interaction.html#the-inert-attribute",
    type: "standard",
    tier: 1,
    topics: ["HTML", "inert", "focus", "assistive technologies"],
    access: "open",
    verification: "url-checked",
    lastVerifiedAt: "2026-12-15",
    notes:
      "Read 2026-12-15. inert makes an element and its descendants (except those that escape inertness, such as modal dialogs) inert: not perceivable by all users and not interactive. Authors should not mark content inert unless it is also visually obscured, should not put critical content in an inert subtree, and should usually use disabled rather than inert on individual form controls. There is no default visual indication of inertness; authors are strongly encouraged to show which parts are active, because screen-reader, small-screen and magnifier users may not see the active part of the page.",
  },
  {
    id: "sutton-2019-client-routing",
    title: "What we learned from user testing of accessible client-side routing techniques with Fable Tech Labs",
    authors: ["Sutton, M."],
    organisation: "Gatsby",
    year: 2019,
    url: "https://www.gatsbyjs.com/blog/2019-07-11-user-testing-accessible-client-routing/",
    type: "professional-article",
    tier: 3,
    topics: ["single-page applications", "routing", "focus management", "user testing"],
    access: "open",
    verification: "url-checked",
    lastVerifiedAt: "2026-12-15",
    notes:
      "Read 2026-12-15. Practitioner report of five 30-minute remote user-testing sessions run in June 2019 with Fable Tech Labs participants using screen readers, screen magnification, voice control (Dragon), keyboard only and a switch device, on prototypes of client-side route changes: no focus change plus a live-region announcement; focus reset to the app wrapper plus announcement; focus to a heading; focus to a content wrapper. Screen-reader testers found focusing a heading the best experience, a wrapper acceptable, and resetting to the top overwhelming; one said 'no one is doing this well'. Announcement-only prototypes did nothing for the magnification user, and focusing wide elements when zoomed cut off text; the voice-control user found a visible outline on a small focused element helpful; the switch user said focus management drew the eye to new content best. Recommendation: on route change, focus a small, visible, labelled control such as a skip link (later revised: label it for its action, e.g. 'skip to main navigation', and announce the page change with a live region). Small, qualitative and not peer-reviewed.",
  },
  {
    id: "carvalho-ferreira-freire-2016",
    title: "Accessibility evaluation of rich internet applications interface components for mobile screen readers",
    authors: ["Carvalho, L. P.", "Ferreira, L. P.", "Freire, A. P."],
    container: "Proceedings of the 31st Annual ACM Symposium on Applied Computing (SAC '16)",
    publisher: "ACM",
    year: 2016,
    pages: "181-186",
    doi: "10.1145/2851613.2851680",
    type: "conference-paper",
    tier: 1,
    topics: ["ARIA", "mobile screen readers", "components", "evaluation"],
    access: "paywalled",
    verification: "bibliographic",
    lastVerifiedAt: "2026-12-15",
    notes:
      "Abstract read (OpenAlex; Crossref metadata). Evaluated 25 Bootstrap interface components for conformance with ARIA 1.0 and by expert manual evaluation with TalkBack and VoiceOver. The components conformed to ARIA's techniques, yet 10 of 25 in TalkBack and 4 of 25 in VoiceOver showed problems that could cause serious issues for visually impaired users; developers need to know screen-reader limitations even when components are compliant. The abstract does not say which problems involved focus, so the entry cites it only for the gap between conformance and behaviour.",
  },
]);
