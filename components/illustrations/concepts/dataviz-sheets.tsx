/**
 * Plates for Block B (D-138): Data Visualisation entries.
 * Sheet canvas; colour only through S.* tokens; text at or above T.min.
 */
import type { IllustrationEntry } from "../illustration-types";
import { Marker, S, T, UiText } from "../system/sheet";

const hair = { vectorEffect: "non-scaling-stroke" as const, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/* Graphical perception: one illustrative pair of values (B = 0.6 × A) drawn in each of Cleveland and McGill's six ranks. */
const GP_RATIO = 0.6;
const GP_ROW = 44;
const GP_TOP = 30;
const GP_RANKS = [
  "Position, common scale",
  "Position, non-aligned scales",
  "Length, direction, angle",
  "Area",
  "Volume, curvature",
  "Shading, saturation",
];

function cube(x: number, yBase: number, s: number) {
  const d = s * 0.4;
  return (
    <g>
      <rect x={x} y={yBase - s} width={s} height={s} fill={S.soft} stroke={S.ink2} strokeWidth="0.9" {...hair} />
      <path d={`M${x} ${yBase - s} L${x + d} ${yBase - s - d} L${x + s + d} ${yBase - s - d} L${x + s} ${yBase - s} Z`} fill={S.surface} stroke={S.ink2} strokeWidth="0.9" {...hair} />
      <path d={`M${x + s} ${yBase - s} L${x + s + d} ${yBase - s - d} L${x + s + d} ${yBase - d} L${x + s} ${yBase} Z`} fill={S.sunken} stroke={S.ink2} strokeWidth="0.9" {...hair} />
    </g>
  );
}

function wedge(vx: number, vy: number, deg: number) {
  const r = 30;
  const a = (deg * Math.PI) / 180;
  return (
    <path d={`M${vx + r} ${vy} L${vx} ${vy} L${vx + r * Math.cos(a)} ${vy - r * Math.sin(a)}`} fill="none" stroke={S.ink} strokeWidth="1.6" {...hair} />
  );
}

export const graphicalPerceptionPlate: IllustrationEntry = {
  slug: "graphical-perception",
  title: "Graphical perception plate",
  canvas: "sheet",
  description:
    "Cleveland and McGill's six ranks of elementary perceptual tasks, listed from most accurate at the top to least accurate at the bottom: position on a common scale; position on non-aligned scales; length, direction and angle; area; volume and curvature; shading and saturation. Beside each rank the same pair of illustrative values is drawn in that encoding, the second value 0.6 of the first: two dots on one shared axis; two framed bars whose frames start at different places; two angles; two circles whose areas differ; two cubes whose volumes differ; and two squares of different shade. Reading the ratio gets harder from the top row to the bottom.",
  key: [
    { n: "1", label: "Rank 1, common scale", detail: "both dots are read against one axis, the most accurate judgment (Cleveland and McGill 1984)" },
    { n: "2", label: "Framed rectangles", detail: "position on non-aligned scales: the unfilled part of each frame adds a cue, which Weber's law makes easier to compare than bare length" },
    { n: "3", label: "A tied rank", detail: "length, direction and angle share rank 3; a later replication did not find angle worse than length (Heer and Bostock 2010)" },
    { n: "4", label: "Lowest rank", detail: "shading and colour saturation; colour hue is not ranked, because it has no small-to-large order" },
  ],
  Art: ({ detail }) => (
    <g>
      <UiText x={10} y={18} mono tone="ink3">Most to least accurate</UiText>
      <UiText x={252} y={18} mono tone="ink3">Same two values</UiText>
      {GP_RANKS.map((label, i) => {
        const top = GP_TOP + i * GP_ROW;
        const cy = top + GP_ROW / 2;
        return (
          <g key={label}>
            <line x1={8} y1={top} x2={392} y2={top} stroke={S.rule} strokeWidth="0.8" {...hair} />
            <UiText x={18} y={cy + 6} size={T.strong} weight={600} anchor="middle">{i + 1}</UiText>
            <UiText x={40} y={cy + 5} tone={i === 0 ? "ink" : "ink2"} weight={i === 0 ? 600 : 400}>{label}</UiText>
          </g>
        );
      })}
      <line x1={8} y1={GP_TOP + 6 * GP_ROW} x2={392} y2={GP_TOP + 6 * GP_ROW} stroke={S.rule} strokeWidth="0.8" {...hair} />

      {/* 1 · position on a common scale */}
      {(() => {
        const cy = GP_TOP + GP_ROW / 2;
        const x0 = 256, L = 110;
        return (
          <g>
            <line x1={x0} y1={cy - 15} x2={x0} y2={cy + 15} stroke={S.ink2} strokeWidth="1.1" {...hair} />
            {[cy - 8, cy + 8].map((y) => <line key={y} x1={x0} y1={y} x2={x0 + L + 6} y2={y} stroke={S.rule} strokeWidth="0.8" {...hair} />)}
            <circle cx={x0 + L} cy={cy - 8} r={4.5} fill={S.ink} />
            <circle cx={x0 + L * GP_RATIO} cy={cy + 8} r={4.5} fill={S.ink} />
          </g>
        );
      })()}

      {/* 2 · framed rectangles on non-aligned scales */}
      {(() => {
        const cy = GP_TOP + GP_ROW * 1.5;
        const w = 90, fill = 80;
        return (
          <g>
            {[{ x: 256, y: cy - 14, f: fill }, { x: 284, y: cy + 3, f: fill * GP_RATIO }].map((b) => (
              <g key={b.x}>
                <rect x={b.x} y={b.y} width={w} height={11} fill={S.surface} stroke={S.ink3} strokeWidth="0.9" {...hair} />
                <rect x={b.x} y={b.y} width={b.f} height={11} fill={S.ink2} />
              </g>
            ))}
          </g>
        );
      })()}

      {/* 3 · angle */}
      {(() => {
        const vy = GP_TOP + GP_ROW * 2.5 + 13;
        return (
          <g>
            {wedge(262, vy, 75)}
            {wedge(326, vy, 75 * GP_RATIO)}
          </g>
        );
      })()}

      {/* 4 · area */}
      {(() => {
        const cy = GP_TOP + GP_ROW * 3.5;
        const r = 16;
        return (
          <g>
            <circle cx={282} cy={cy} r={r} fill={S.soft} stroke={S.ink2} strokeWidth="0.9" {...hair} />
            <circle cx={340} cy={cy} r={r * Math.sqrt(GP_RATIO)} fill={S.soft} stroke={S.ink2} strokeWidth="0.9" {...hair} />
          </g>
        );
      })()}

      {/* 5 · volume */}
      {(() => {
        const base = GP_TOP + GP_ROW * 5 - 8;
        const s = 22;
        return (
          <g>
            {cube(266, base, s)}
            {cube(326, base, s * Math.cbrt(GP_RATIO))}
          </g>
        );
      })()}

      {/* 6 · shading */}
      {(() => {
        const cy = GP_TOP + GP_ROW * 5.5;
        return (
          <g>
            <rect x={268} y={cy - 12} width={24} height={24} rx={2} fill={S.ink} fillOpacity={0.85} stroke={S.ink2} strokeWidth="0.8" {...hair} />
            <rect x={328} y={cy - 12} width={24} height={24} rx={2} fill={S.ink} fillOpacity={0.85 * GP_RATIO} stroke={S.ink2} strokeWidth="0.8" {...hair} />
          </g>
        );
      })()}

      {detail && (
        <>
          <Marker x={390} y={GP_TOP + GP_ROW * 0.5} n={1} />
          <Marker x={390} y={GP_TOP + GP_ROW * 1.5} n={2} />
          <Marker x={390} y={GP_TOP + GP_ROW * 2.5} n={3} />
          <Marker x={390} y={GP_TOP + GP_ROW * 5.5} n={4} />
        </>
      )}
    </g>
  ),
};

/* Chart selection: six reader questions, each with the form that answers it. Illustrative data. */
const CS_W = 124;
const CS_H = 138;
const CS_POS = [
  { x: 8, y: 12 }, { x: 138, y: 12 }, { x: 268, y: 12 },
  { x: 8, y: 160 }, { x: 138, y: 160 }, { x: 268, y: 160 },
];
const CS_CARDS: { q: string; form: string }[] = [
  { q: "Which is largest?", form: "Sorted bars" },
  { q: "Trend over time?", form: "Line" },
  { q: "Are they related?", form: "Scatterplot" },
  { q: "How is it spread?", form: "Histogram" },
  { q: "Above or below?", form: "Diverging bars" },
  { q: "Exact values?", form: "Table" },
];
const CS_BARS = [96, 74, 52, 30];
const CS_LINE = [22, 30, 27, 40, 47, 56];
const CS_DOTS: [number, number][] = [[8, 12], [16, 20], [24, 16], [30, 30], [40, 28], [48, 40], [56, 36], [66, 50], [76, 48], [88, 58], [96, 64]];
const CS_HIST = [8, 20, 34, 44, 32, 18, 6];
const CS_DIV = [26, 14, -10, 20, -22];
const CS_ROWS: [string, string][] = [["North", "412"], ["South", "388"], ["East", "295"]];

function csChart(i: number, x: number, y: number) {
  const top = y + 54;
  const bottom = y + 126;
  switch (i) {
    case 0:
      return (
        <g>
          <line x1={x + 12} y1={top} x2={x + 12} y2={bottom - 4} stroke={S.ink3} strokeWidth="0.9" {...hair} />
          {CS_BARS.map((v, k) => <rect key={k} x={x + 12} y={top + 4 + k * 16} width={v} height={11} rx={1.5} fill={k === 0 ? S.ink : S.ink3} />)}
        </g>
      );
    case 1:
      return (
        <g>
          <line x1={x + 12} y1={bottom - 4} x2={x + 114} y2={bottom - 4} stroke={S.ink3} strokeWidth="0.9" {...hair} />
          <path d={CS_LINE.map((v, k) => `${k ? "L" : "M"}${x + 16 + k * 19} ${bottom - 8 - v}`).join(" ")} fill="none" stroke={S.ink} strokeWidth="1.6" {...hair} />
          {CS_LINE.map((v, k) => <circle key={k} cx={x + 16 + k * 19} cy={bottom - 8 - v} r={2.4} fill={S.ink} />)}
        </g>
      );
    case 2:
      return (
        <g>
          <path d={`M${x + 12} ${top} V${bottom - 4} H${x + 114}`} fill="none" stroke={S.ink3} strokeWidth="0.9" {...hair} />
          {CS_DOTS.map(([dx, dy], k) => <circle key={k} cx={x + 16 + dx} cy={bottom - 10 - dy} r={2.6} fill={S.ink} />)}
        </g>
      );
    case 3:
      return (
        <g>
          <line x1={x + 12} y1={bottom - 4} x2={x + 114} y2={bottom - 4} stroke={S.ink3} strokeWidth="0.9" {...hair} />
          {CS_HIST.map((v, k) => <rect key={k} x={x + 16 + k * 14} y={bottom - 4 - v * 1.3} width={13} height={v * 1.3} fill={S.ink2} />)}
        </g>
      );
    case 4: {
      const zero = x + 62;
      return (
        <g>
          {CS_DIV.map((v, k) => <rect key={k} x={v >= 0 ? zero : zero + v * 1.6} y={top + 2 + k * 13} width={Math.abs(v) * 1.6} height={9} rx={1.5} fill={v >= 0 ? S.ink : S.ink3} />)}
          <line x1={zero} y1={top - 2} x2={zero} y2={bottom - 4} stroke={S.ink} strokeWidth="1.1" {...hair} />
        </g>
      );
    }
    default:
      return (
        <g>
          {CS_ROWS.map(([k, v], r) => (
            <g key={k}>
              <line x1={x + 10} y1={top + r * 22} x2={x + 114} y2={top + r * 22} stroke={S.rule} strokeWidth="0.8" {...hair} />
              <UiText x={x + 12} y={top + 16 + r * 22} tone="ink2">{k}</UiText>
              <UiText x={x + 112} y={top + 16 + r * 22} mono weight={600} anchor="end">{v}</UiText>
            </g>
          ))}
        </g>
      );
  }
}

export const chartSelectionPlate: IllustrationEntry = {
  slug: "chart-selection",
  title: "Chart selection plate",
  canvas: "sheet",
  description:
    "Six cards, each pairing a reader's question with a chart form that answers it, drawn with illustrative data. 'Which is largest?': sorted horizontal bars with the top bar darkest. 'Trend over time?': a line with a marker at each point. 'Are they related?': a scatterplot rising from lower left to upper right. 'How is it spread?': a histogram with a single peak. 'Above or below?': bars running left and right of a reference line. 'Exact values?': a small table of three regions with their numbers.",
  key: [
    { n: "1", label: "Question first", detail: "each card starts from what the reader needs to know; the form follows (Nielsen Norman Group 2022; Financial Times Visual Vocabulary)" },
    { n: "2", label: "Lines for trends", detail: "people read lines as trends and bars as discrete comparisons (Zacks and Tversky 1999), so lines belong on ordered axes such as time" },
    { n: "3", label: "Relationships and spread", detail: "line charts and scatterplots were more accurate for correlation and distribution tasks than tables or pies (Saket et al. 2019)" },
    { n: "4", label: "Exact values", detail: "when the point is the numbers themselves, a table can serve better than a chart (Cleveland and McGill 1984)" },
  ],
  Art: ({ detail }) => (
    <g>
      {CS_CARDS.map((c, i) => {
        const { x, y } = CS_POS[i];
        return (
          <g key={c.q}>
            <rect x={x} y={y} width={CS_W} height={CS_H} rx={8} fill={S.surface} stroke={S.ruleStrong} strokeWidth="0.8" {...hair} />
            <UiText x={x + 10} y={y + 22} weight={600}>{c.q}</UiText>
            <UiText x={x + 10} y={y + 40} mono tone="ink3">{c.form}</UiText>
            {csChart(i, x, y)}
          </g>
        );
      })}
      {detail && (
        <>
          <Marker x={CS_POS[0].x + CS_W - 4} y={CS_POS[0].y + 2} n={1} />
          <Marker x={CS_POS[1].x + CS_W - 4} y={CS_POS[1].y + 2} n={2} />
          <Marker x={CS_POS[2].x + CS_W - 4} y={CS_POS[2].y + 2} n={3} />
          <Marker x={CS_POS[5].x + CS_W - 4} y={CS_POS[5].y + 2} n={4} />
        </>
      )}
    </g>
  ),
};

const plates: IllustrationEntry[] = [graphicalPerceptionPlate, chartSelectionPlate];
export default plates;
