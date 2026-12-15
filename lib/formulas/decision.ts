/**
 * Decision under risk: the prospect-theory value function.
 *
 * Tversky & Kahneman (1992) used a two-part power function around a reference
 * point: v(x) = x^α for gains (x ≥ 0) and v(x) = −λ(−x)^β for losses (x < 0).
 * α, β < 1 give diminishing sensitivity (concave gains, convex losses); λ > 1
 * makes losses loom larger than gains of the same size. Their median estimates
 * were α = β = 0.88 and λ = 2.25. Later meta-analyses report other λ values
 * (Brown et al. 2024: about 1.96; Walasek et al. 2024: about 1.31), so no
 * parameter here is universal.
 */
import { FormulaInputError, assertFinite, assertPositive } from "./math";

export interface ValueParams {
  /** Curvature for gains, 0 < α ≤ 1. */
  alpha: number;
  /** Curvature for losses, 0 < β ≤ 1. */
  beta: number;
  /** Loss-aversion coefficient λ > 0 (λ > 1 means losses weigh more). */
  lambda: number;
}

/** Tversky & Kahneman (1992) median parameter estimates. */
export const TK1992: ValueParams = { alpha: 0.88, beta: 0.88, lambda: 2.25 };

function checkParams({ alpha, beta, lambda }: ValueParams) {
  assertPositive(lambda, "Loss-aversion coefficient λ");
  for (const [v, name] of [[alpha, "α"], [beta, "β"]] as const) {
    assertPositive(v, `Curvature ${name}`);
    if (v > 1) throw new FormulaInputError(`Curvature ${name} must be at most 1.`);
  }
}

/** Prospect-theory value of an outcome x relative to the reference point (x = 0). */
export function prospectValue(x: number, params: ValueParams = TK1992): number {
  assertFinite(x, "Outcome x");
  checkParams(params);
  return x >= 0 ? Math.pow(x, params.alpha) : -params.lambda * Math.pow(-x, params.beta);
}

/** Sampled points of the value function on [−range, range], for drawing. */
export function prospectCurve(range: number, steps: number, params: ValueParams = TK1992): [number, number][] {
  assertPositive(range, "Range");
  if (!Number.isInteger(steps) || steps < 2) throw new FormulaInputError("Steps must be an integer of at least 2.");
  const pts: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const x = -range + (2 * range * i) / steps;
    pts.push([x, prospectValue(x, params)]);
  }
  return pts;
}
