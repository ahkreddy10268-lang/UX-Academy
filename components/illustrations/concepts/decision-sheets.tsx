/**
 * Cycle 3, Batch B5 plates (D-129, D-131): decision biases. Instructional
 * sheets (D-089); explanations live in each plate's figure key (D-101), never
 * as microtext in the drawing. The setting, the price and the outcomes drawn
 * here are illustrative.
 */
import type { IllustrationEntry } from "../illustration-types";
import { Marker, S, UiChip, UiText, Verdict } from "../system/sheet";
import { Card } from "./learning-sheets";
import { prospectCurve, prospectValue } from "@/lib/formulas/decision";
import { paretoShareCurve, paretoTopShare } from "@/lib/formulas/distribution";

const hair = { vectorEffect: "non-scaling-stroke" as const, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** A right-pointing arrow between an action and its outcome. */
function Arrow({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g>
      <line x1={x1} y1={y} x2={x2} y2={y} stroke={S.ink2} strokeWidth="1.1" {...hair} />
      <path d={`M${x2 - 5} ${y - 4} L${x2 + 1} ${y} L${x2 - 5} ${y + 4}`} fill="none" stroke={S.ink2} strokeWidth="1.1" {...hair} />
    </g>
  );
}

export const defaultEffectPlate: IllustrationEntry = {
  slug: "default-effect",
  title: "Default effect plate",
  canvas: "sheet",
  description:
    "How a preselected option, doing nothing and choosing otherwise interact, for one illustrative setting. Left, 'The setting': a row labelled 'Auto-renew', '£59 each year', with its switch already on; below it, 'Preselected: on'. Right, 'What happens': 'Do nothing' leads by an arrow to 'Renews, £59', with the note 'Effort: none'; 'Switch off' leads to 'Plan ends', with the note 'Needs: find, read, change'. Bottom, 'Why the default often holds': three chips, 'Effort', 'Endorsement' and 'Reference point', and two lines of text: 'Strength varies: some defaults have no effect' and 'Keeping a default is not proof of preference'.",
  key: [
    { n: "1", label: "The preselection", detail: "the designer decides what happens if the person does nothing; there is no neutral choice, only a default someone picked" },
    { n: "2", label: "Doing nothing", detail: "inaction carries out the default: the outcome happens without the person ever deciding" },
    { n: "3", label: "Choosing otherwise", detail: "the alternative costs attention and steps; the more it costs, and the less visible the setting, the more people stay with the default" },
    { n: "4", label: "Why defaults hold", detail: "effort, a sense that the default is recommended, and the default becoming the reference point; in a meta-analysis, endorsement and endowment moderated the effect and its size varied widely (Jachimowicz et al., 2019)" },
  ],
  Art: ({ detail }) => (
    <g>
      {/* the setting as the person meets it */}
      <Card x={8} y={8} w={176} h={150} title="The setting">
        <rect x={18} y={42} width={156} height={52} rx={5} fill={S.soft} stroke={S.ruleStrong} strokeWidth="0.9" {...hair} />
        <UiText x={28} y={63} weight={700}>
          Auto-renew
        </UiText>
        <UiText x={28} y={82} tone="ink2">
          £59 each year
        </UiText>
        <rect x={134} y={57} width={30} height={17} rx={8.5} fill={S.ink} />
        <circle cx={155.5} cy={65.5} r={6} fill={S.surface} />
        <UiText x={18} y={120} tone="ink2">
          Preselected: on
        </UiText>
      </Card>

      {/* what each path leads to */}
      <Card x={192} y={8} w={200} h={150} title="What happens">
        <UiText x={204} y={62} weight={700}>
          Do nothing
        </UiText>
        <Arrow x1={278} x2={293} y={58} />
        <UiText x={299} y={62}>
          Renews, £59
        </UiText>
        <UiText x={204} y={80} tone="ink2">
          Effort: none
        </UiText>
        <UiText x={204} y={114} weight={700}>
          Switch off
        </UiText>
        <Arrow x1={278} x2={293} y={110} />
        <UiText x={299} y={114}>
          Plan ends
        </UiText>
        <UiText x={204} y={132} tone="ink2">
          Needs: find, read, change
        </UiText>
      </Card>

      {/* mechanisms and two cautions */}
      <Card x={8} y={166} w={384} h={126} title="Why the default often holds">
        <UiChip x={20} y={200} w={64} label="Effort" />
        <UiChip x={92} y={200} w={108} label="Endorsement" />
        <UiChip x={208} y={200} w={128} label="Reference point" />
        <UiText x={20} y={252} tone="ink2">
          Strength varies: some defaults have no effect
        </UiText>
        <UiText x={20} y={274} tone="ink2">
          Keeping a default is not proof of preference
        </UiText>
      </Card>

      {detail && (
        <>
          <Marker x={172} y={20} n={1} />
          <Marker x={380} y={20} n={2} />
          <Marker x={380} y={146} n={3} />
          <Marker x={380} y={178} n={4} />
        </>
      )}
    </g>
  ),
};


export const lossAversionPlate: IllustrationEntry = {
  slug: "loss-aversion",
  title: "Loss aversion plate",
  canvas: "sheet",
  description:
    "A value curve computed from the prospect-theory value function with Tversky and Kahneman's 1992 median parameters (λ 2.25, α = β 0.88), plotted for outcomes from −100 to +100 around a reference point. The gain side rises and flattens; the loss side falls more steeply and also flattens. A dotted line mirrors the gain side below the axis, so the gap between it and the loss curve shows loss aversion. Labels read 'GAINS', 'LOSSES', '··· gains, mirrored', 'reference point' and 'λ 2.25 · α = β 0.88 · one estimate'.",
  key: [
    { n: "1", label: "Reference point", detail: "the baseline separates outcomes encoded as gains from outcomes encoded as losses; moving it can change how the same final outcome is evaluated" },
    { n: "2", label: "Loss side", detail: "losses are weighted λ times a gain of the same size; the gap between the loss curve and the dotted mirror of the gain side is loss aversion" },
    { n: "3", label: "Gain side", detail: "the curve flattens as gains grow (concave); losses flatten in the same way (convex). This curvature is diminishing sensitivity, a separate property from loss aversion" },
    { n: "4", label: "One estimate, not a constant", detail: "the curve uses Tversky and Kahneman's 1992 medians; meta-analyses report about 1.96 across many designs and about 1.31 for λ fitted to individual risky choices, and estimates depend on model, task, incentives and sample" },
  ],
  Art: ({ detail }) => {
    // outcome −100…+100 → x 57…357 (1.5 px per unit); value → y (1 px per unit), origin at y 114
    const ox = 207, oy = 114;
    const px = (x: number) => ox + x * 1.5;
    const py = (v: number) => oy - v;
    const path = (pts: [number, number][]) => pts.map(([x, v], i) => `${i ? "L" : "M"}${px(x).toFixed(1)} ${py(v).toFixed(1)}`).join(" ");
    const curve = prospectCurve(100, 80);
    const gains = curve.filter(([x]) => x >= 0);
    const losses = curve.filter(([x]) => x <= 0);
    const mirror = losses.map(([x]) => [x, -prospectValue(-x)] as [number, number]);
    return (
      <g>
        <Card x={8} y={8} w={384} h={284} title="Value around a reference point">
          <line x1={42} y1={oy} x2={372} y2={oy} stroke={S.ruleStrong} strokeWidth="1.1" {...hair} />
          <line x1={ox} y1={48} x2={ox} y2={248} stroke={S.ruleStrong} strokeWidth="1.1" strokeDasharray="4 4" {...hair} />
          <path d={path(mirror)} fill="none" stroke={S.ink3} strokeWidth="1.3" strokeDasharray="2 4" {...hair} />
          <path d={path(losses)} fill="none" stroke={S.ink} strokeWidth="2.3" {...hair} />
          <path d={path(gains)} fill="none" stroke={S.ink} strokeWidth="2.3" {...hair} />
          <circle cx={ox} cy={oy} r="4.5" fill={S.ink} />
          <UiText x={372} y={98} anchor="end" weight={700}>GAINS</UiText>
          <UiText x={84} y={252} weight={700}>LOSSES</UiText>
          <UiText x={24} y={62} tone="ink2">··· gains, mirrored</UiText>
          <UiText x={ox + 8} y={60} tone="ink2">value</UiText>
          <UiText x={ox} y={264} anchor="middle" tone="ink2">reference point</UiText>
          <UiText x={20} y={284} tone="ink2">λ 2.25 · α = β 0.88 · one estimate</UiText>
        </Card>
        {detail && (
          <>
            <Marker x={250} y={150} n={1} to={[ox, oy]} />
            <Marker x={170} y={236} n={2} to={[px(-60), py(prospectValue(-60))]} />
            <Marker x={318} y={130} n={3} to={[px(70), py(prospectValue(70))]} />
            <Marker x={372} y={270} n={4} />
          </>
        )}
      </g>
    );
  },
};

export const framingEffectPlate: IllustrationEntry = {
  slug: "framing-effect",
  title: "Framing effect plate",
  canvas: "sheet",
  description: "Two cards show equivalent life-outcome options described as gains and as losses. A lower band separates risky-choice, attribute and goal framing so the three research paradigms are not mistaken for one effect.",
  key: [
    { n: "1", label: "Gain description", detail: "The certain outcome is 200 people saved; the alternative is a one-third chance to save all 600 and a two-thirds chance to save none." },
    { n: "2", label: "Loss description", detail: "The logically equivalent outcomes are 400 certain deaths, or a one-third chance that nobody dies and a two-thirds chance that 600 die." },
    { n: "3", label: "Equivalent outcomes", detail: "Only the description changes. Options, numbers and probabilities must remain the same in a strict risky-choice framing test." },
    { n: "4", label: "Three paradigms", detail: "Risky-choice, attribute and goal framing have different tasks and outcomes; do not generalise one paradigm's effect size to all three." }
  ],
  Art: ({ detail }) => (
    <g>
      <Card x={8} y={8} w={186} h={164} title="Gain frame">
        <UiText x={20} y={54} weight={700}>Sure option</UiText>
        <UiText x={20} y={75} tone="ink2">200 people saved</UiText>
        <line x1={20} y1={88} x2={180} y2={88} stroke={S.rule} strokeWidth="1" />
        <UiText x={20} y={111} weight={700}>Gamble</UiText>
        <UiText x={20} y={132} tone="ink2">1/3 save 600</UiText>
        <UiText x={20} y={150} tone="ink2">2/3 save none</UiText>
      </Card>
      <Card x={206} y={8} w={186} h={164} title="Loss frame">
        <UiText x={218} y={54} weight={700}>Sure option</UiText>
        <UiText x={218} y={75} tone="ink2">400 people die</UiText>
        <line x1={218} y1={88} x2={378} y2={88} stroke={S.rule} strokeWidth="1" />
        <UiText x={218} y={111} weight={700}>Gamble</UiText>
        <UiText x={218} y={132} tone="ink2">1/3 nobody dies</UiText>
        <UiText x={218} y={150} tone="ink2">2/3 all 600 die</UiText>
      </Card>
      <Card x={8} y={180} w={384} h={112} title="Framing research has different forms">
        <UiChip x={18} y={210} w={112} label="Risky choice" />
        <UiChip x={142} y={210} w={94} label="Attribute" />
        <UiChip x={248} y={210} w={104} label="Goal framing" />
        <UiText x={18} y={254} tone="ink2">Same outcomes in the top cards; different words</UiText>
        <UiText x={18} y={274} tone="ink2">Different groups saw the two original versions</UiText>
      </Card>
      {detail && <><Marker x={170} y={62} n={1} /><Marker x={368} y={62} n={2} /><Marker x={200} y={100} n={3} /><Marker x={368} y={258} n={4} /></>}
    </g>
  ),
};


export const anchoringEffectPlate: IllustrationEntry = {
  slug: "anchoring-effect",
  title: "Anchoring effect plate",
  canvas: "sheet",
  description:
    "Two groups receive different starting values before estimating the same quantity. Their group median estimates shift toward the low or high anchor; a lower strip separates three proposed mechanisms.",
  key: [
    { n: "1", label: "Low anchor", detail: "One group first considered the value 10. Its median estimate was 25 in the classic UN-country example." },
    { n: "2", label: "High anchor", detail: "Another group first considered the value 65. Its median estimate was 45 in the same study." },
    { n: "3", label: "Estimate", detail: "The medians moved in the anchor direction, but did not simply repeat the starting value. They are group medians, not individual changes." },
    { n: "4", label: "Different mechanisms", detail: "Insufficient adjustment, selective accessibility and scale distortion are distinct accounts; the diagram does not claim they explain every case." }
  ],
  Art: ({ detail }) => (
    <g>
      <Card x={8} y={8} w={384} h={176} title="Same question · different starting values">
        <UiText x={22} y={60} weight={700}>Low anchor</UiText>
        <UiChip x={22} y={76} w={70} label="10" selected />
        <line x1={102} y1={88} x2={206} y2={88} stroke={S.ink2} strokeWidth="1.2" {...hair} />
        <path d="M200 83 L208 88 L200 93" fill="none" stroke={S.ink2} strokeWidth="1.2" {...hair} />
        <UiChip x={218} y={76} w={80} label="Median 25" />
        <UiText x={316} y={92} tone="ink2">group A</UiText>
        <line x1={22} y1={105} x2={378} y2={105} stroke={S.rule} strokeWidth="0.9" {...hair} />
        <UiText x={22} y={133} weight={700}>High anchor</UiText>
        <UiChip x={22} y={145} w={70} label="65" selected />
        <line x1={102} y1={157} x2={206} y2={157} stroke={S.ink2} strokeWidth="1.2" {...hair} />
        <path d="M200 152 L208 157 L200 162" fill="none" stroke={S.ink2} strokeWidth="1.2" {...hair} />
        <UiChip x={218} y={145} w={80} label="Median 45" />
        <UiText x={316} y={161} tone="ink2">group B</UiText>
      </Card>
      <Card x={8} y={192} w={384} h={100} title="Three proposed explanations">
        <UiChip x={18} y={222} w={112} label="Adjustment" />
        <UiChip x={142} y={222} w={112} label="Accessibility" />
        <UiChip x={266} y={222} w={112} label="Scale" />
        <UiText x={18} y={268} tone="ink2">Different tasks may involve different processes.</UiText>
      </Card>
      {detail && <><Marker x={150} y={66} n={1} /><Marker x={150} y={135} n={2} /><Marker x={372} y={122} n={3} /><Marker x={372} y={262} n={4} /></>}
    </g>
  ),
};

export const socialProofPlate: IllustrationEntry = {
  slug: "social-proof",
  title: "Social proof plate",
  canvas: "sheet",
  description:
    "Four cards separate the ideas social proof is often reduced to. Top left, 'What people do': 'Descriptive norm', with the example 'Most guests here reuse their towels'. Top right, 'What people approve': 'Injunctive norm', with the example 'Most guests think reusing is right'. Middle, 'Why someone follows others': under 'Informational', a chip 'To be right'; under 'Normative', a chip 'To fit in'. Bottom, 'Popularity is not quality': three chips joined by arrows, 'Early votes', 'Shown higher', 'More votes', with a line returning from the last to the second to show the loop, and the caption 'A rating is a signal, not a measurement'.",
  key: [
    { n: "1", label: "Descriptive norm", detail: "what most people actually do; in hotel field experiments, signs reporting that most guests reused towels raised reuse over an environmental appeal (Goldstein, Cialdini and Griskevicius, 2008)" },
    { n: "2", label: "Injunctive norm", detail: "what most people approve of; the two norms can conflict, and behaviour tends to follow the one the situation makes salient (Cialdini, Reno and Kallgren, 1990)" },
    { n: "3", label: "Two motives", detail: "the same choice can come from wanting to be right (informational) or wanting to be accepted (normative) (Deutsch and Gerard, 1955)" },
    { n: "4", label: "Popularity loop", detail: "visible ratings feed later ratings: one artificial up-vote raised final scores by 25% in a randomised experiment (Muchnik, Aral and Taylor, 2013); ratings are constructed signals, not measures of quality" },
  ],
  Art: ({ detail }) => (
    <g>
      <Card x={8} y={8} w={188} h={96} title="What people do">
        <UiText x={20} y={52} tone="ink2">Descriptive norm</UiText>
        <UiText x={20} y={74}>“Most guests here</UiText>
        <UiText x={20} y={92}>reuse their towels”</UiText>
      </Card>
      <Card x={204} y={8} w={188} h={96} title="What people approve">
        <UiText x={216} y={52} tone="ink2">Injunctive norm</UiText>
        <UiText x={216} y={74}>“Most guests think</UiText>
        <UiText x={216} y={92}>reusing is right”</UiText>
      </Card>

      <Card x={8} y={112} w={384} h={86} title="Why someone follows others">
        <UiText x={20} y={158} tone="ink2">Informational</UiText>
        <UiChip x={20} y={166} w={120} label="To be right" />
        <UiText x={210} y={158} tone="ink2">Normative</UiText>
        <UiChip x={210} y={166} w={104} label="To fit in" />
      </Card>

      <Card x={8} y={206} w={384} h={86} title="Popularity is not quality">
        <UiChip x={20} y={238} w={96} label="Early votes" />
        <Arrow x1={120} x2={132} y={250} />
        <UiChip x={138} y={238} w={104} label="Shown higher" />
        <Arrow x1={246} x2={258} y={250} />
        <UiChip x={264} y={238} w={96} label="More votes" />
        <path d="M360 250 H372 V271 H190 V266" fill="none" stroke={S.ink2} strokeWidth="1.1" {...hair} />
        <path d="M186 268 L190 262 L194 268" fill="none" stroke={S.ink2} strokeWidth="1.1" {...hair} />
        <UiText x={20} y={287} tone="ink2">A rating is a signal, not a measurement</UiText>
      </Card>

      {detail && (
        <>
          <Marker x={184} y={20} n={1} />
          <Marker x={380} y={20} n={2} />
          <Marker x={380} y={124} n={3} />
          <Marker x={380} y={218} n={4} />
        </>
      )}
    </g>
  ),
};

export const goalGradientPlate: IllustrationEntry = {
  slug: "goal-gradient-effect",
  title: "Goal-gradient effect plate",
  canvas: "sheet",
  description:
    "Top, 'Effort as the goal nears (conceptual, not measured)': a chart with 'effort' on the vertical axis and 'progress' on the horizontal axis, marked 'start', 'halfway' and 'goal'. A solid line stays low and rises steeply near the goal, labelled in the legend 'Classic gradient: rises near the goal'. A dashed line starts high, dips around halfway and rises again near the goal, labelled 'Stuck in the middle: dips halfway'. Bottom left, 'Two framings' of the same position: a chip '3 of 10 done' marked 'early' and a chip '2 steps left' marked 'late'. Bottom right, 'Honest progress': three lines, 'Real steps only', 'Unit and total shown', 'Pause or exit any time'.",
  key: [
    { n: "1", label: "Classic gradient", detail: "effort rises as a valued goal nears, first proposed for animals (Hull, 1932) and found in people in reward programmes (Kivetz, Urminsky and Zheng, 2006); the curve is drawn for illustration, not from data" },
    { n: "2", label: "Stuck in the middle", detail: "motivation can be higher far from and near the goal and lower halfway, depending on whether progress is judged from the start or the end (Bonezzi, Brendl and De Angelis, 2011)" },
    { n: "3", label: "Small areas", detail: "focusing on the smaller quantity, done early and remaining late, made progress feel faster and increased adherence (Koo and Fishbach, 2012)" },
    { n: "4", label: "Honest progress", detail: "a bar is a representation; showing slow progress can raise abandonment (Conrad et al., 2010), so show real steps, the unit and total, the pace, and a way out" },
  ],
  Art: ({ detail }) => (
    <g>
      <Card x={8} y={8} w={384} h={176} title="Effort as the goal nears (conceptual)">
        <line x1={40} y1={44} x2={40} y2={118} stroke={S.ruleStrong} strokeWidth="1.1" {...hair} />
        <line x1={40} y1={118} x2={372} y2={118} stroke={S.ruleStrong} strokeWidth="1.1" {...hair} />
        <UiText x={46} y={52} tone="ink2">effort ↑</UiText>
        <path d="M52 116 C250 116 320 108 366 48" fill="none" stroke={S.ink} strokeWidth="2.2" {...hair} />
        <path d="M52 64 C140 108 270 108 366 58" fill="none" stroke={S.ink2} strokeWidth="2" strokeDasharray="6 5" {...hair} />
        <UiText x={40} y={136} tone="ink2">start</UiText>
        <UiText x={84} y={136} tone="ink2">progress →</UiText>
        <UiText x={206} y={136} anchor="middle" tone="ink2">halfway</UiText>
        <UiText x={372} y={136} anchor="end" tone="ink2">goal</UiText>
        <line x1={20} y1={150} x2={44} y2={150} stroke={S.ink} strokeWidth="2.2" {...hair} />
        <UiText x={52} y={155}>Classic gradient: rises near the goal</UiText>
        <line x1={20} y1={169} x2={44} y2={169} stroke={S.ink2} strokeWidth="2" strokeDasharray="6 5" {...hair} />
        <UiText x={52} y={174}>Stuck in the middle: dips halfway</UiText>
      </Card>

      <Card x={8} y={192} w={188} h={100} title="Two framings">
        <UiChip x={20} y={226} w={112} label="3 of 10 done" />
        <UiText x={142} y={243} tone="ink2">early</UiText>
        <UiChip x={20} y={258} w={112} label="2 steps left" />
        <UiText x={142} y={275} tone="ink2">late</UiText>
      </Card>

      <Card x={204} y={192} w={188} h={100} title="Honest progress">
        <UiText x={216} y={238}>Real steps only</UiText>
        <UiText x={216} y={258}>Unit and total shown</UiText>
        <UiText x={216} y={278}>Pause or exit any time</UiText>
      </Card>

      {detail && (
        <>
          <Marker x={380} y={20} n={1} />
          <Marker x={206} y={62} n={2} />
          <Marker x={184} y={204} n={3} />
          <Marker x={380} y={204} n={4} />
        </>
      )}
    </g>
  ),
};

export const decisionFatiguePlate: IllustrationEntry = {
  slug: "decision-fatigue",
  title: "Decision fatigue plate",
  canvas: "sheet",
  description:
    "Top, 'Decision fatigue': the definition 'a tendency toward less effortful decisions as effortful decisions pile up'. Five decision boxes run from 'first' to 'later'; the last is shaded, labelled 'simplify, default, defer?'. Below, four cards distinguish related ideas: 'Choice overload: many options, one decision'; 'Cognitive load: working-memory demand now'; 'Mental fatigue: a state that may contribute'; 'Ego depletion: a contested theory, not the effect'.",
  key: [
    { n: "1", label: "An observed tendency", detail: "later decisions are sometimes less effortful (accepting defaults, deferring, the status quo); supported in 45% of tested cases in one review of healthcare studies (Maier et al., 2025)" },
    { n: "2", label: "Easier options later", detail: "a shift that order, timing and task differences can also produce (Glöckner, 2016)" },
    { n: "3", label: "Related but different", detail: "choice overload is about one decision; cognitive load is momentary demand; mental fatigue is a state that may contribute (Pignatiello et al., 2018)" },
    { n: "4", label: "Not the mechanism", detail: "ego depletion is a proposed explanation that a 23-lab replication did not support (Hagger et al., 2016)" },
  ],
  Art: ({ detail }) => (
    <g>
      <Card x={8} y={8} w={384} h={132} title="Decision fatigue">
        <UiText x={20} y={56}>a tendency toward less effortful decisions</UiText>
        <UiText x={20} y={76}>as effortful decisions pile up</UiText>
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={20 + i * 40} y={90} width={30} height={22} rx={3} fill={i === 4 ? S.soft : "none"} stroke={S.ink} strokeWidth="1.3" {...hair} />
        ))}
        <UiText x={20} y={130} tone="ink2">first</UiText>
        <UiText x={210} y={130} anchor="end" tone="ink2">later</UiText>
        <Arrow x1={222} x2={246} y={101} />
        <UiText x={254} y={98}>simplify, default,</UiText>
        <UiText x={254} y={118}>defer?</UiText>
      </Card>
      <Card x={8} y={148} w={188} h={70} title="Choice overload">
        <UiText x={20} y={188} tone="ink2">many options,</UiText>
        <UiText x={20} y={206} tone="ink2">one decision</UiText>
      </Card>
      <Card x={204} y={148} w={188} h={70} title="Cognitive load">
        <UiText x={216} y={188} tone="ink2">working-memory</UiText>
        <UiText x={216} y={206} tone="ink2">demand now</UiText>
      </Card>
      <Card x={8} y={226} w={188} h={70} title="Mental fatigue">
        <UiText x={20} y={266} tone="ink2">a state that</UiText>
        <UiText x={20} y={284} tone="ink2">may contribute</UiText>
      </Card>
      <Card x={204} y={226} w={188} h={70} title="Ego depletion">
        <UiText x={216} y={266} tone="ink2">a contested theory,</UiText>
        <UiText x={216} y={284} tone="ink2">not the effect</UiText>
      </Card>
      {detail && (
        <>
          <Marker x={380} y={20} n={1} />
          <Marker x={232} y={124} n={2} />
          <Marker x={184} y={160} n={3} />
          <Marker x={380} y={238} n={4} />
        </>
      )}
    </g>
  ),
};

export const statusQuoBiasPlate: IllustrationEntry = {
  slug: "status-quo-bias",
  title: "Status quo bias plate",
  canvas: "sheet",
  description:
    "Top, 'Same options, one labelled current': two chips, 'Plan A · current' (selected) and 'Plan B', with the note 'the current option is chosen more often than when neither is current'. Below, two cards. 'Rational continuity': switching costs, learning time, risk of change. 'Possible bias': losses loom larger, regret avoidance, 'it exists, so it's good'. A caption reads 'Diagnose the reason before labelling it bias'.",
  key: [
    { n: "1", label: "A labelled status quo", detail: "describing one option as the current state shifted choices toward it in three of four replicated scenarios, but not in all (Xiao et al., 2021)" },
    { n: "2", label: "Rational continuity", detail: "real switching costs can make staying the right choice; in one information-systems study they were central to user resistance (Kim and Kankanhalli, 2009)" },
    { n: "3", label: "Possible bias", detail: "losses from changing can weigh more than gains (Kahneman, Knetsch and Thaler, 1991), keeping the status quo reliably reduced regret (Han et al., 2023), and existence and longevity can be taken as signs of goodness (Eidelman and Crandall, 2012)" },
    { n: "4", label: "Diagnose first", detail: "the bias is only the pull beyond what real costs justify, so list reasons to stay before calling resistance bias" },
  ],
  Art: ({ detail }) => (
    <g>
      <Card x={8} y={8} w={384} h={124} title="Same options, one labelled current">
        <UiChip x={20} y={50} w={150} label="Plan A · current" selected />
        <UiChip x={182} y={50} w={150} label="Plan B" />
        <UiText x={20} y={100} tone="ink2">the current option is chosen more often</UiText>
        <UiText x={20} y={120} tone="ink2">than when neither is current</UiText>
      </Card>
      <Card x={8} y={140} w={188} h={118} title="Rational continuity">
        <UiText x={20} y={186}>switching costs</UiText>
        <UiText x={20} y={208}>learning time</UiText>
        <UiText x={20} y={230}>risk of change</UiText>
      </Card>
      <Card x={204} y={140} w={188} h={118} title="Possible bias">
        <UiText x={216} y={186}>losses loom larger</UiText>
        <UiText x={216} y={208}>regret avoidance</UiText>
        <UiText x={216} y={230}>{"it exists, so it's good"}</UiText>
      </Card>
      <UiText x={200} y={282} anchor="middle">Diagnose the reason before labelling it bias</UiText>
      {detail && (
        <>
          <Marker x={380} y={20} n={1} />
          <Marker x={184} y={152} n={2} />
          <Marker x={380} y={152} n={3} />
          <Marker x={380} y={276} n={4} />
        </>
      )}
    </g>
  ),
};

export const confirmationBiasPlate: IllustrationEntry = {
  slug: "confirmation-bias",
  title: "Confirmation bias plate",
  canvas: "sheet",
  description:
    "Wason's rule-discovery task drawn as nested sets. An outer region is labelled 'Hidden rule: any ascending triple'; inside it, a smaller shaded region is labelled 'Your guess: rises by 2'. Inside the guess, the triples 8 10 12 and 20 22 24 each get a tick: tests that fit the guess always pass. Outside the guess but inside the rule, 1 2 3 also gets a tick, with the note 'fits the rule, breaks the guess'. Outside both, 6 4 2 gets a cross. A lower band, 'Where it shows up', has three chips: Search, Evaluate and Test.",
  key: [
    { n: "1", label: "Your guess", detail: "a hypothesis narrower than the truth; in Wason's task most people's first guess was narrower than the real rule (any ascending triple)" },
    { n: "2", label: "Tests that fit the guess", detail: "every triple chosen to fit the guess also fits the real rule, so the answer is always yes and the error never shows; this is the positive test strategy (Klayman and Ha 1987)" },
    { n: "3", label: "A test outside the guess", detail: "1 2 3 breaks the guess but still gets a yes, which proves the guess too narrow; only tests your hypothesis says should fail can reveal this" },
    { n: "4", label: "Three stages", detail: "the same tilt appears when choosing what to read (search), judging how convincing evidence is (evaluate) and choosing cases or questions (test)" },
  ],
  Art: ({ detail }) => (
    <g>
      <Card x={8} y={8} w={384} h={204} title="Testing a guess about a hidden rule">
        <rect x={20} y={40} width={360} height={132} rx={8} fill="none" stroke={S.ruleStrong} strokeWidth="1.1" strokeDasharray="5 4" {...hair} />
        <UiText x={232} y={60} tone="ink2">Hidden rule:</UiText>
        <UiText x={232} y={78} tone="ink2">any ascending triple</UiText>
        <rect x={30} y={50} width={190} height={114} rx={6} fill={S.soft} stroke={S.ink2} strokeWidth="1.1" {...hair} />
        <UiText x={42} y={72} weight={600}>Your guess: rises by 2</UiText>
        <UiChip x={42} y={88} w={86} label="8 10 12" />
        <Verdict x={146} y={100} ok />
        <UiChip x={42} y={126} w={86} label="20 22 24" />
        <Verdict x={146} y={138} ok />
        <UiChip x={232} y={96} w={66} label="1 2 3" selected />
        <Verdict x={316} y={108} ok />
        <UiText x={232} y={142} tone="ink2">fits the rule,</UiText>
        <UiText x={232} y={160} tone="ink2">breaks the guess</UiText>
        <UiChip x={30} y={180} w={66} label="6 4 2" />
        <Verdict x={114} y={192} ok={false} />
        <UiText x={132} y={197} tone="ink2">outside both</UiText>
      </Card>
      <Card x={8} y={220} w={384} h={72} title="Where it shows up">
        <UiChip x={18} y={252} w={112} label="Search" />
        <UiChip x={142} y={252} w={112} label="Evaluate" />
        <UiChip x={266} y={252} w={112} label="Test" />
      </Card>
      {detail && (
        <>
          <Marker x={30} y={160} n={1} />
          <Marker x={186} y={120} n={2} />
          <Marker x={356} y={108} n={3} />
          <Marker x={372} y={232} n={4} />
        </>
      )}
    </g>
  ),
};

/** A short list line standing in for one recalled example; dashed when retrieval is struggling. */
function RecallLine({ x, y, w, struggling = false }: { x: number; y: number; w: number; struggling?: boolean }) {
  return struggling ? (
    <rect x={x} y={y} width={w} height={8} rx={3} fill="none" stroke={S.ink3} strokeWidth="0.9" strokeDasharray="3 3" {...hair} />
  ) : (
    <rect x={x} y={y} width={w} height={8} rx={3} fill={S.ink2} />
  );
}

export const availabilityHeuristicPlate: IllustrationEntry = {
  slug: "availability-heuristic",
  title: "Availability heuristic plate",
  canvas: "sheet",
  description:
    "Two cards compare the classic ease-of-retrieval task. Left, 'Recall 6 examples': six solid list lines, then 'Retrieval felt easy' and '→ “this must be common”'. Right, 'Recall 12 examples': twelve list lines in two columns, the last five dashed to show struggling recall, then 'Retrieval felt hard' and '→ “this must be rare”'. A lower band, 'What makes examples easy to recall', has three chips: Exposure, Memorability and Imaginability.",
  key: [
    { n: "1", label: "Few examples, easy recall", detail: "recalling 6 examples of one kind of behaviour felt easy and shifted people's self-ratings toward that behaviour (Schwarz et al. 1991)" },
    { n: "2", label: "Many examples, hard recall", detail: "recalling 12 felt difficult and reversed the effect, although more examples were retrieved: the feeling of difficulty was read as 'rare'. When the difficulty could be blamed on something else, the effect disappeared" },
    { n: "3", label: "What makes recall easy", detail: "in judgements of causes of death, biases were traced to exposure, memorability and imaginability, none of which is the same as frequency (Lichtenstein et al. 1978)" },
  ],
  Art: ({ detail }) => (
    <g>
      <Card x={8} y={8} w={186} h={196} title="Recall 6 examples">
        {[0, 1, 2, 3, 4, 5].map((i) => <RecallLine key={i} x={22} y={44 + i * 16} w={118 - (i % 3) * 18} />)}
        <UiText x={22} y={160} weight={600}>Retrieval felt easy</UiText>
        <UiText x={22} y={182} tone="ink2">→ “this must be common”</UiText>
      </Card>
      <Card x={206} y={8} w={186} h={196} title="Recall 12 examples">
        {[0, 1, 2, 3, 4, 5].map((i) => <RecallLine key={`a${i}`} x={220} y={44 + i * 16} w={70 - (i % 3) * 10} />)}
        {[0, 1, 2, 3, 4, 5].map((i) => <RecallLine key={`b${i}`} x={302} y={44 + i * 16} w={70 - (i % 3) * 10} struggling={i > 0} />)}
        <UiText x={220} y={160} weight={600}>Retrieval felt hard</UiText>
        <UiText x={220} y={182} tone="ink2">→ “this must be rare”</UiText>
      </Card>
      <Card x={8} y={212} w={384} h={80} title="What makes examples easy to recall">
        <UiChip x={18} y={248} w={112} label="Exposure" />
        <UiChip x={142} y={248} w={112} label="Memorability" />
        <UiChip x={266} y={248} w={112} label="Imaginability" />
      </Card>
      {detail && (
        <>
          <Marker x={170} y={60} n={1} />
          <Marker x={372} y={155} n={2} />
          <Marker x={372} y={224} n={3} />
        </>
      )}
    </g>
  ),
};

export const endowmentEffectPlate: IllustrationEntry = {
  slug: "endowment-effect",
  title: "Endowment effect plate",
  canvas: "sheet",
  description:
    "One value scale for the same mug seen from two roles. A buyer chip points to a lower tick labelled 'WTP, most a buyer would pay'; an owner chip points to a higher tick labelled 'WTA, least an owner would accept'. A bracket between them is labelled 'gap'; the positions are marked 'illustrative'. A lower band, 'What the gap depends on', has three chips: Felt ownership, Procedure and Type of good, and the line 'Disputed: careful procedures removed it for mugs'.",
  key: [
    { n: "1", label: "Buyer's price (WTP)", detail: "the most a non-owner would pay to acquire the good" },
    { n: "2", label: "Owner's price (WTA)", detail: "the least an owner would accept to give it up; in the classic mug markets WTA greatly exceeded WTP and fewer mugs traded than predicted (Kahneman, Knetsch and Thaler 1990)" },
    { n: "3", label: "The gap", detail: "loss aversion is the leading explanation: giving the good up is coded as a loss. The positions are illustrative; there is no fixed ratio" },
    { n: "4", label: "What it depends on", detail: "feelings of ownership from possession or touch raise it; incentive-compatible procedures and ordinary private goods shrink it; under careful procedures it vanished for mugs but not for lotteries" },
  ],
  Art: ({ detail }) => (
    <g>
      <Card x={8} y={8} w={384} h={176} title="Same mug, two roles">
        <UiChip x={60} y={44} w={80} label="Buyer" />
        <UiChip x={240} y={44} w={80} label="Owner" selected />
        <line x1={100} y1={70} x2={100} y2={110} stroke={S.ink2} strokeWidth="1.1" {...hair} />
        <line x1={280} y1={70} x2={280} y2={110} stroke={S.ink2} strokeWidth="1.1" {...hair} />
        <line x1={30} y1={116} x2={370} y2={116} stroke={S.ruleStrong} strokeWidth="1.2" {...hair} />
        <path d="M364 111 L371 116 L364 121" fill="none" stroke={S.ruleStrong} strokeWidth="1.2" {...hair} />
        <circle cx={100} cy={116} r={5} fill={S.ink2} />
        <circle cx={280} cy={116} r={5} fill={S.ink} />
        <UiText x={30} y={102} weight={600}>WTP</UiText>
        <UiText x={292} y={102} weight={600}>WTA</UiText>
        <path d="M100 130 L100 138 L280 138 L280 130" fill="none" stroke={S.ink} strokeWidth="1.1" {...hair} />
        <UiText x={190} y={156} anchor="middle" weight={600}>gap</UiText>
        <UiText x={30} y={174} tone="ink2">value →</UiText>
        <UiText x={380} y={174} anchor="end" tone="ink2">illustrative</UiText>
      </Card>
      <Card x={8} y={192} w={384} h={100} title="What the gap depends on">
        <UiChip x={18} y={222} w={112} label="Felt ownership" />
        <UiChip x={142} y={222} w={112} label="Procedure" />
        <UiChip x={266} y={222} w={112} label="Type of good" />
        <UiText x={18} y={272} tone="ink2">Disputed: careful procedures removed it for mugs</UiText>
      </Card>
      {detail && (
        <>
          <Marker x={150} y={84} n={1} />
          <Marker x={326} y={142} n={2} />
          <Marker x={228} y={156} n={3} />
          <Marker x={372} y={204} n={4} />
        </>
      )}
    </g>
  ),
};

export const sunkCostEffectPlate: IllustrationEntry = {
  slug: "sunk-cost-effect",
  title: "Sunk cost effect plate",
  canvas: "sheet",
  description:
    "A timeline split by a vertical line labelled 'Now'. Left of it, a dashed block labelled 'Spent', with 'can't be recovered' beneath. Right of it, two chips, 'Future cost' and 'Future benefit', with 'still to come' beneath. A lower band, 'Same pull, two decisions', has two rows: 'Use what you paid for' with 'weaker as time passes', and 'Keep funding a project' with 'stronger after long gaps'.",
  key: [
    { n: "1", label: "Spent", detail: "money, time or effort already invested that cannot be recovered; the sunk cost effect is a greater tendency to continue once it has been invested (Arkes and Blumer, as reported by Roth, Robbert and Straus 2015)" },
    { n: "2", label: "Now", detail: "the decision point; standard theory compares options only from here forward" },
    { n: "3", label: "Still to come", detail: "future costs and benefits; reputation, new information and budget limits are future consequences too, which is why attending to past costs is sometimes reasonable (McAfee, Mialon and Mialon 2010)" },
    { n: "4", label: "Two decisions", detail: "in a meta-analysis the effect was moderate on average and highly variable; for things already paid for it weakened as time passed, for project funding it was stronger after long gaps between decisions (Roth, Robbert and Straus 2015)" },
  ],
  Art: ({ detail }) => (
    <g>
      <Card x={8} y={8} w={384} h={168} title="Decide from now on">
        <line x1={196} y1={50} x2={196} y2={132} stroke={S.ink} strokeWidth="1.3" {...hair} />
        <UiText x={204} y={60} weight={600}>Now</UiText>
        <rect x={30} y={78} width={150} height={28} rx={5} fill={S.sunken} stroke={S.ruleStrong} strokeWidth="1" strokeDasharray="3 2.5" {...hair} />
        <UiText x={105} y={97} anchor="middle" tone="ink2" weight={600}>Spent</UiText>
        <UiChip x={206} y={80} w={80} label="Future cost" />
        <UiChip x={292} y={80} w={96} label="Future benefit" />
        <line x1={24} y1={120} x2={376} y2={120} stroke={S.ruleStrong} strokeWidth="1.2" {...hair} />
        <path d="M370 115 L377 120 L370 125" fill="none" stroke={S.ruleStrong} strokeWidth="1.2" {...hair} />
        <UiText x={105} y={148} anchor="middle" tone="ink2">{"can't be recovered"}</UiText>
        <UiText x={297} y={148} anchor="middle">still to come</UiText>
        <UiText x={376} y={166} anchor="end" tone="ink2">time →</UiText>
      </Card>
      <Card x={8} y={184} w={384} h={108} title="Same pull, two decisions">
        <UiChip x={18} y={212} w={172} label="Use what you paid for" />
        <UiText x={202} y={229}>weaker as time passes</UiText>
        <UiChip x={18} y={250} w={172} label="Keep funding a project" />
        <UiText x={202} y={267}>stronger after long gaps</UiText>
      </Card>
      {detail && (
        <>
          <Marker x={30} y={68} n={1} />
          <Marker x={256} y={56} n={2} />
          <Marker x={372} y={60} n={3} />
          <Marker x={372} y={196} n={4} />
        </>
      )}
    </g>
  ),
};

export const ikeaEffectPlate: IllustrationEntry = {
  slug: "ikea-effect",
  title: "IKEA effect plate",
  canvas: "sheet",
  description:
    "A flow in two rows. Top row: 'Build it' leads by an arrow to 'Finished', which leads to a highlighted 'Valued more'. A branch from 'Build it' leads down to 'Failed or undone', which leads to 'Effect fades'. A lower band, 'Proposed reasons (debated)', has three chips: Competence, Ownership and Self-concept, and the line 'Builders expect others to share their view'.",
  key: [
    { n: "1", label: "Build it", detail: "assembling, folding, building or designing something oneself; people value self-made products more than identical ones made by others (Norton, Mochon and Ariely 2012)" },
    { n: "2", label: "Finished, valued more", detail: "builders rated amateur creations close to experts' and expected others to agree; self-designed products raise willingness to pay (Franke, Schreier and Kaiser 2010)" },
    { n: "3", label: "Failed or undone", detail: "when creations were not completed, or built and then destroyed, the extra value disappeared" },
    { n: "4", label: "Why", detail: "feelings of competence (Mochon, Norton and Ariely 2012), psychological ownership (Sarstedt, Neubert and Barth 2017) and a link to the self-concept (Marsh, Kanngiesser and Hood 2018) are proposed; none is settled" },
  ],
  Art: ({ detail }) => (
    <g>
      <Card x={8} y={8} w={384} h={142} title="Labour leads to love when it succeeds">
        <UiChip x={18} y={50} w={96} label="Build it" />
        <Arrow x1={118} x2={146} y={62} />
        <UiChip x={150} y={50} w={100} label="Finished" />
        <Arrow x1={254} x2={284} y={62} />
        <UiChip x={290} y={50} w={96} label="Valued more" selected />
        <line x1={66} y1={74} x2={66} y2={114} stroke={S.ink2} strokeWidth="1.1" {...hair} />
        <Arrow x1={66} x2={146} y={114} />
        <UiChip x={150} y={102} w={122} label="Failed or undone" />
        <Arrow x1={276} x2={284} y={114} />
        <UiChip x={290} y={102} w={96} label="Effect fades" />
      </Card>
      <Card x={8} y={158} w={384} h={98} title="Proposed reasons (debated)">
        <UiChip x={18} y={188} w={112} label="Competence" />
        <UiChip x={142} y={188} w={112} label="Ownership" />
        <UiChip x={266} y={188} w={112} label="Self-concept" />
        <UiText x={18} y={238} tone="ink2">Builders expect others to share their view</UiText>
      </Card>
      {detail && (
        <>
          <Marker x={30} y={92} n={1} />
          <Marker x={372} y={36} n={2} />
          <Marker x={122} y={132} n={3} />
          <Marker x={372} y={172} n={4} />
        </>
      )}
    </g>
  ),
};

/* Pareto plate: concentration curves computed from Newman (2005), Eq. 28. */
const PX = (p: number) => 72 + 150 * p;
const PY = (w: number) => 172 - 120 * w;
const paretoPath = (alpha: number) =>
  paretoShareCurve(alpha, 80).map(([p, w], i) => `${i ? "L" : "M"}${PX(p).toFixed(1)} ${PY(w).toFixed(1)}`).join(" ");
const TOP_21 = paretoTopShare(0.2, 2.1);
const TOP_3 = paretoTopShare(0.2, 3);
const pct = (v: number) => `${Math.round(v * 100)}%`;

export const paretoPrinciplePlate: IllustrationEntry = {
  slug: "pareto-principle",
  title: "Pareto principle plate",
  canvas: "sheet",
  description: `A chart of share of effects against share of causes, ranked from largest. Three lines: a solid curve for a power law with exponent 2.1, a dashed curve for exponent 3 and a dotted diagonal for an even spread. A vertical guide at 20% of causes meets them at ${pct(TOP_21)}, ${pct(TOP_3)} and 20%, as the legend states: 'α 2.1 · ${pct(TOP_21)}', 'α 3 · ${pct(TOP_3)}', 'even · 20%', under the heading 'top 20% of causes'. A lower band, 'Use it to rank, then check', has three chips: Sort and chart, Weight severity, Check the tail.`,
  key: [
    { n: "1", label: "Top 20% of causes", detail: "the vertical guide; the share of effects it meets depends on how skewed the distribution is" },
    { n: "2", label: "Computed shares", detail: `under a power law with exponent α > 2, the top fraction P holds P^((α−2)/(α−1)) of the total (Newman 2005): ${pct(TOP_21)} for α = 2.1, ${pct(TOP_3)} for α = 3; an exact 80/20 needs α ≈ 2.16` },
    { n: "3", label: "Even spread", detail: "the diagonal, where 20% of causes give 20% of effects; real charts can be close to it, and then the Pareto chart gives little guidance" },
    { n: "4", label: "How to use it", detail: "sort causes and chart the cumulative share, weight by severity, and check the tail before cutting it: rare items can be critical, and low use can reflect poor findability" },
  ],
  Art: ({ detail }) => (
    <g>
      <Card x={8} y={8} w={384} h={204} title="How much do the top 20% hold?">
        <line x1={72} y1={52} x2={72} y2={172} stroke={S.ruleStrong} strokeWidth="1.1" {...hair} />
        <line x1={72} y1={172} x2={222} y2={172} stroke={S.ruleStrong} strokeWidth="1.1" {...hair} />
        <line x1={PX(0.2)} y1={52} x2={PX(0.2)} y2={172} stroke={S.ink3} strokeWidth="1" strokeDasharray="2 3" {...hair} />
        <line x1={PX(0)} y1={PY(0)} x2={PX(1)} y2={PY(1)} stroke={S.ink2} strokeWidth="1.1" strokeDasharray="1.5 3" {...hair} />
        <path d={paretoPath(3)} fill="none" stroke={S.ink2} strokeWidth="1.4" strokeDasharray="5 3" {...hair} />
        <path d={paretoPath(2.1)} fill="none" stroke={S.ink} strokeWidth="1.8" {...hair} />
        <circle cx={PX(0.2)} cy={PY(TOP_21)} r={3.5} fill={S.ink} />
        <circle cx={PX(0.2)} cy={PY(TOP_3)} r={3.5} fill={S.ink2} />
        <circle cx={PX(0.2)} cy={PY(0.2)} r={3.5} fill={S.surface} stroke={S.ink2} strokeWidth="1" {...hair} />
        <UiText x={64} y={57} anchor="end" tone="ink2">100%</UiText>
        <UiText x={64} y={73} anchor="end" tone="ink2">effects</UiText>
        <UiText x={PX(0.2)} y={188} anchor="middle" tone="ink2">20%</UiText>
        <UiText x={222} y={188} anchor="middle" tone="ink2">100%</UiText>
        <UiText x={222} y={204} anchor="end" tone="ink2">causes →</UiText>
        <UiText x={236} y={62} tone="ink2">top 20% of causes</UiText>
        <line x1={236} y1={86} x2={258} y2={86} stroke={S.ink} strokeWidth="1.8" {...hair} />
        <UiText x={266} y={91} weight={600}>{`α 2.1 · ${pct(TOP_21)}`}</UiText>
        <line x1={236} y1={116} x2={258} y2={116} stroke={S.ink2} strokeWidth="1.4" strokeDasharray="5 3" {...hair} />
        <UiText x={266} y={121} weight={600}>{`α 3 · ${pct(TOP_3)}`}</UiText>
        <line x1={236} y1={146} x2={258} y2={146} stroke={S.ink2} strokeWidth="1.1" strokeDasharray="1.5 3" {...hair} />
        <UiText x={266} y={151}>even · 20%</UiText>
      </Card>
      <Card x={8} y={220} w={384} h={72} title="Use it to rank, then check">
        <UiChip x={18} y={250} w={112} label="Sort and chart" />
        <UiChip x={140} y={250} w={120} label="Weight severity" />
        <UiChip x={270} y={250} w={112} label="Check the tail" />
      </Card>
      {detail && (
        <>
          <Marker x={PX(0.2) + 14} y={160} n={1} />
          <Marker x={372} y={76} n={2} />
          <Marker x={200} y={104} n={3} />
          <Marker x={372} y={234} n={4} />
        </>
      )}
    </g>
  ),
};

export const parkinsonsLawPlate: IllustrationEntry = {
  slug: "parkinsons-law",
  title: "Parkinson's law plate",
  canvas: "sheet",
  description:
    "Two bands. Top, 'Excess time carries over': two rows, 'Ample' and 'Minimum'. Under the heading 'Time allowed', each row has a bar filling its allotted window, long for Ample and short for Minimum; an arrow leads to 'Next task, self-paced', where the Ample row's bar is longer than the Minimum row's. A note reads 'Lengths illustrative, not measured'. Bottom, 'Pressure has limits': 'More load' leads to 'Faster'; 'Sustained overload' leads to 'Slower, quality falls'.",
  key: [
    { n: "1", label: "Time allowed", detail: "in a laboratory experiment some participants were allowed too much time for a task and others the minimum; the time allowed can act as a goal that sets the pace (Bryan and Locke 1967)" },
    { n: "2", label: "Next task, self-paced", detail: "those who had had excess time took longer on a later, similar task: once work has expanded it continues to require more time (Aronson and Gerard 1966)" },
    { n: "3", label: "More load, faster", detail: "in hospital data, workers sped up as load increased (KC and Terwiesch 2009)" },
    { n: "4", label: "Sustained overload", detail: "long periods of overwork slowed service and were associated with lower quality of care, so tighter deadlines are not a cure (KC and Terwiesch 2009)" },
  ],
  Art: ({ detail }) => (
    <g>
      <Card x={8} y={8} w={384} h={160} title="Excess time carries over">
        <UiText x={104} y={58} tone="ink2">Time allowed</UiText>
        <UiText x={252} y={58} tone="ink2">Next task, self-paced</UiText>
        <UiText x={18} y={86} weight={600}>Ample</UiText>
        <rect x={104} y={72} width={112} height={20} rx={4} fill="none" stroke={S.ruleStrong} strokeWidth="1" strokeDasharray="3 2.5" {...hair} />
        <rect x={106} y={74} width={108} height={16} rx={3} fill={S.ink2} />
        <Arrow x1={222} x2={244} y={82} />
        <rect x={252} y={74} width={124} height={16} rx={3} fill={S.ink2} />
        <UiText x={18} y={126} weight={600}>Minimum</UiText>
        <rect x={104} y={112} width={56} height={20} rx={4} fill="none" stroke={S.ruleStrong} strokeWidth="1" strokeDasharray="3 2.5" {...hair} />
        <rect x={106} y={114} width={52} height={16} rx={3} fill={S.ink2} />
        <Arrow x1={222} x2={244} y={122} />
        <rect x={252} y={114} width={62} height={16} rx={3} fill={S.ink2} />
        <UiText x={18} y={156} tone="ink3">Lengths illustrative, not measured</UiText>
      </Card>
      <Card x={8} y={176} w={384} h={116} title="Pressure has limits">
        <UiChip x={18} y={206} w={150} label="More load" />
        <Arrow x1={174} x2={204} y={218} />
        <UiChip x={210} y={206} w={166} label="Faster" />
        <UiChip x={18} y={248} w={150} label="Sustained overload" />
        <Arrow x1={174} x2={204} y={260} />
        <UiChip x={210} y={248} w={166} label="Slower, quality falls" selected />
      </Card>
      {detail && (
        <>
          <Marker x={204} y={44} n={1} />
          <Marker x={372} y={102} n={2} />
          <Marker x={372} y={190} n={3} />
          <Marker x={190} y={238} n={4} />
        </>
      )}
    </g>
  ),
};

export const occamsRazorPlate: IllustrationEntry = {
  slug: "occams-razor",
  title: "Occam's razor plate",
  canvas: "sheet",
  description:
    "Two bands. Top, 'Equal fit, fewer assumptions': two rows under the headings 'Assumptions' and 'Fit'. Row A has two highlighted chips, 'Cause 1' and 'Cause 2'; row B has four chips, 'Cause 1' to 'Cause 4'. Both rows have a tick for fit. A line reads 'Prefer A, unless evidence favours B'. Bottom, 'Two readings': 'Simpler is easier to understand' with a tick, and 'Simpler is always more accurate' with a cross.",
  key: [
    { n: "1", label: "Fewer assumptions", detail: "among explanations that predict equally well, prefer the one with fewer assumptions (Laws of UX); parsimony counts entities, elegance counts rules, and the two can conflict (Baker, Stanford Encyclopedia of Philosophy)" },
    { n: "2", label: "Equal fit first", detail: "the razor is a tie-breaker; it applies only when options fit equally well, which is rare (Baker)" },
    { n: "3", label: "Evidence can override", detail: "people prefer simpler explanations and judge them more probable, but clear probability information can overcome the preference (Lombrozo 2007)" },
    { n: "4", label: "Two readings", detail: "simplicity for comprehensibility is defended; simplicity as a guarantee of accuracy is not a universal principle (Domingos 1999)" },
  ],
  Art: ({ detail }) => (
    <g>
      <Card x={8} y={8} w={384} h={160} title="Equal fit, fewer assumptions">
        <UiText x={60} y={58} tone="ink2">Assumptions</UiText>
        <UiText x={356} y={58} anchor="middle" tone="ink2">Fit</UiText>
        <UiText x={18} y={84} weight={600}>A</UiText>
        <UiChip x={60} y={68} w={62} label="Cause 1" selected />
        <UiChip x={128} y={68} w={62} label="Cause 2" selected />
        <Verdict x={356} y={80} ok />
        <UiText x={18} y={120} weight={600}>B</UiText>
        <UiChip x={60} y={104} w={62} label="Cause 1" />
        <UiChip x={128} y={104} w={62} label="Cause 2" />
        <UiChip x={196} y={104} w={62} label="Cause 3" />
        <UiChip x={264} y={104} w={62} label="Cause 4" />
        <Verdict x={356} y={116} ok />
        <UiText x={18} y={156} tone="ink2">Prefer A, unless evidence favours B</UiText>
      </Card>
      <Card x={8} y={176} w={384} h={116} title="Two readings">
        <UiChip x={18} y={206} w={250} label="Simpler is easier to understand" />
        <Verdict x={300} y={218} ok />
        <UiChip x={18} y={248} w={250} label="Simpler is always more accurate" />
        <Verdict x={300} y={260} ok={false} />
      </Card>
      {detail && (
        <>
          <Marker x={210} y={80} n={1} />
          <Marker x={380} y={44} n={2} />
          <Marker x={330} y={152} n={3} />
          <Marker x={372} y={190} n={4} />
        </>
      )}
    </g>
  ),
};

const plates: IllustrationEntry[] = [defaultEffectPlate, lossAversionPlate, framingEffectPlate, anchoringEffectPlate, socialProofPlate, goalGradientPlate, decisionFatiguePlate, statusQuoBiasPlate, confirmationBiasPlate, availabilityHeuristicPlate, endowmentEffectPlate, sunkCostEffectPlate, ikeaEffectPlate, paretoPrinciplePlate, parkinsonsLawPlate, occamsRazorPlate];
export default plates;
