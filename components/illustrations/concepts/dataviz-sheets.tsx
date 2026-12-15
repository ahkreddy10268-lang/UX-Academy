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

const plates: IllustrationEntry[] = [graphicalPerceptionPlate];
export default plates;
