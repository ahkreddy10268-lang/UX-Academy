/**
 * Plates for Block B (D-138): Design Practice entries.
 * Sheet canvas; colour only through S.* tokens; text at or above T.min.
 */
import type { IllustrationEntry } from "../illustration-types";
import { Marker, S, T, UiButton, UiField, UiFrame, UiText, Verdict } from "../system/sheet";

const hair = { vectorEffect: "non-scaling-stroke" as const, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/* Design critique: one illustrative sign-up screen, an opinion and a critique of the same detail. */
const DC_CARD_X = 196;
const DC_CARD_W = 196;
const DC_TEXT_X = 216;

export const designCritiquePlate: IllustrationEntry = {
  slug: "design-critique",
  title: "Design critique plate",
  canvas: "sheet",
  description:
    "An illustrative sign-up screen titled 'Create account', with Email and Password fields, a filled 'Create account' button and, directly beneath it, three links: 'Sign in', 'Google' and 'Help', outlined to show they are the detail under discussion. Beside the screen are two comments on that detail. The first, marked with a cross and labelled Opinion, says 'Too busy. Move the button up.' The second, marked with a tick and labelled Critique, says 'Goal: sign up quickly. Three links sit right under the button, so the button is harder to pick out. Could they move lower?', with numbered markers on its goal, observation, effect and question.",
  key: [
    { n: "1", label: "Goal", detail: "start from the objective the work is meant to meet, so the comment can be judged against it" },
    { n: "2", label: "Observation", detail: "say what you see in the design, specifically enough that others can find it" },
    { n: "3", label: "Effect", detail: "say how that detail helps or hinders the goal, which turns a preference into a reason" },
    { n: "4", label: "Question", detail: "leave the solution open; the designer decides what to change" },
  ],
  Art: () => (
    <g>
      <UiFrame x={8} y={20} w={176} h={250}>
        <UiText x={16} y={30} size={T.strong} weight={600}>
          Create account
        </UiText>
        <UiField x={16} y={56} w={144} label="Email" />
        <UiField x={16} y={106} w={144} label="Password" />
        <UiButton x={16} y={152} w={144} label="Create account" />
        <rect x={12} y={186} width={152} height={26} rx={5} fill="none" stroke={S.accent} strokeWidth="1.2" strokeDasharray="3 2" {...hair} />
        <UiText x={20} y={204} tone="accent">
          Sign in
        </UiText>
        <UiText x={74} y={204} tone="accent">
          Google
        </UiText>
        <UiText x={126} y={204} tone="accent">
          Help
        </UiText>
      </UiFrame>

      <rect x={DC_CARD_X} y={20} width={DC_CARD_W} height={66} rx={8} fill={S.surface} stroke={S.ruleStrong} strokeWidth="0.8" {...hair} />
      <UiText x={208} y={40} tone="ink3" mono>
        OPINION
      </UiText>
      <Verdict x={376} y={35} ok={false} />
      <UiText x={208} y={60}>
        Too busy. Move the
      </UiText>
      <UiText x={208} y={76}>
        button up.
      </UiText>

      <rect x={DC_CARD_X} y={100} width={DC_CARD_W} height={170} rx={8} fill={S.surface} stroke={S.ink} strokeWidth="1.1" {...hair} />
      <UiText x={208} y={120} tone="ink3" mono>
        CRITIQUE
      </UiText>
      <Verdict x={376} y={115} ok />
      <UiText x={DC_TEXT_X} y={146} weight={600}>
        Goal: sign up quickly.
      </UiText>
      <UiText x={DC_TEXT_X} y={176}>
        Three links sit right
      </UiText>
      <UiText x={DC_TEXT_X} y={192}>
        under the button,
      </UiText>
      <UiText x={DC_TEXT_X} y={220}>
        so the button is
      </UiText>
      <UiText x={DC_TEXT_X} y={236}>
        harder to pick out.
      </UiText>
      <UiText x={DC_TEXT_X} y={260} weight={600}>
        Could they move lower?
      </UiText>
      <Marker x={DC_CARD_X} y={141} n={1} />
      <Marker x={DC_CARD_X} y={180} n={2} />
      <Marker x={DC_CARD_X} y={224} n={3} />
      <Marker x={DC_CARD_X} y={255} n={4} />
    </g>
  ),
};

/* Prototyping: Houde and Hill's three classes of design question, with illustrative prototypes placed by what they explore. */
const PR_R: [number, number] = [200, 62];
const PR_I: [number, number] = [70, 232];
const PR_L: [number, number] = [330, 232];

export const prototypingPlate: IllustrationEntry = {
  slug: "prototyping",
  title: "Prototyping plate",
  canvas: "sheet",
  description:
    "A triangle after Houde and Hill's model of what prototypes prototype. Its top corner is labelled Role, 'What is it for?'; its bottom-left corner Implementation, 'How will it work?'; its bottom-right corner Look and feel, 'What is it like?'. Four numbered markers place illustrative prototypes for a meal-planning app by the question each explores: 1 near Role, 2 near Look and feel, 3 near Implementation, and 4 in the centre, where all three are combined.",
  key: [
    { n: "1", label: "Role", detail: "a paper storyboard of a family planning the week's meals: is the app useful in their routine at all?" },
    { n: "2", label: "Look and feel", detail: "a clickable mock-up of the weekly plan screen: can people read and change it?" },
    { n: "3", label: "Implementation", detail: "a rough code test of a recipe search: is it fast enough on a phone?" },
    { n: "4", label: "Integration", detail: "a working prototype that combines all three; the most realistic and the slowest to build" },
  ],
  Art: () => (
    <g>
      <path d={`M${PR_R[0]} ${PR_R[1]} L${PR_L[0]} ${PR_L[1]} L${PR_I[0]} ${PR_I[1]} Z`} fill={S.soft} stroke={S.ruleStrong} strokeWidth="1" {...hair} />
      <UiText x={200} y={30} size={T.strong} weight={600} anchor="middle">
        Role
      </UiText>
      <UiText x={200} y={48} tone="ink2" anchor="middle">
        What is it for?
      </UiText>
      <UiText x={70} y={256} size={T.strong} weight={600} anchor="middle">
        Implementation
      </UiText>
      <UiText x={70} y={276} tone="ink2" anchor="middle">
        How will it work?
      </UiText>
      <UiText x={330} y={256} size={T.strong} weight={600} anchor="middle">
        Look and feel
      </UiText>
      <UiText x={330} y={276} tone="ink2" anchor="middle">
        What is it like?
      </UiText>
      <Marker x={200} y={100} n={1} />
      <Marker x={286} y={212} n={2} />
      <Marker x={114} y={212} n={3} />
      <Marker x={200} y={175} n={4} />
    </g>
  ),
};

const plates: IllustrationEntry[] = [designCritiquePlate, prototypingPlate];
export default plates;
