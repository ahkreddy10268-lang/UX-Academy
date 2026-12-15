/**
 * Concentration under a power-law (Pareto) distribution.
 *
 * Newman (2005, Eq. 28): if a quantity x ≥ x_min has density p(x) ∝ x^−α with
 * α > 2, the fraction W of the total held by the largest fraction P of
 * samples is W = P^((α − 2)/(α − 1)). With α = 2.1, the top 20% hold about
 * 86%; the "80/20" split corresponds to α ≈ 2.16. For α ≤ 2 the mean
 * diverges and the share depends on the largest sample, so no closed form is
 * returned. The two numbers need not add up to 100.
 */
import { FormulaInputError, assertFinite } from "./math";

function checkAlpha(alpha: number) {
  assertFinite(alpha, "Exponent α");
  if (alpha <= 2) throw new FormulaInputError("Exponent α must be greater than 2 for a finite share.");
}

function checkFraction(v: number, name: string) {
  assertFinite(v, name);
  if (v <= 0 || v > 1) throw new FormulaInputError(`${name} must be greater than 0 and at most 1.`);
}

/** Share W of the total held by the top fraction P, for power-law exponent α > 2. */
export function paretoTopShare(topFraction: number, alpha: number): number {
  checkFraction(topFraction, "Top fraction P");
  checkAlpha(alpha);
  return Math.pow(topFraction, (alpha - 2) / (alpha - 1));
}

/** Exponent α at which the top fraction P holds share W (0 < P < W < 1). */
export function paretoAlphaFor(topFraction: number, share: number): number {
  checkFraction(topFraction, "Top fraction P");
  checkFraction(share, "Share W");
  if (topFraction >= 1 || share >= 1 || share <= topFraction)
    throw new FormulaInputError("Share W must be larger than the top fraction P, and both below 1.");
  const k = Math.log(share) / Math.log(topFraction); // k = (α − 2)/(α − 1)
  return (2 - k) / (1 - k);
}

/** Points (P, W) of the concentration (Lorenz-type) curve from the top, for drawing. */
export function paretoShareCurve(alpha: number, steps: number): [number, number][] {
  checkAlpha(alpha);
  if (!Number.isInteger(steps) || steps < 2) throw new FormulaInputError("Steps must be an integer of at least 2.");
  const pts: [number, number][] = [[0, 0]];
  for (let i = 1; i <= steps; i++) {
    const p = i / steps;
    pts.push([p, paretoTopShare(p, alpha)]);
  }
  return pts;
}
