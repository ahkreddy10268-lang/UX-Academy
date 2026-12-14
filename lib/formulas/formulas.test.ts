/**
 * Formula verification. Expected values come from independent references:
 * statistical tables, worked examples in the cited literature, and hand
 * calculation shown inline. Never adjust an expectation to match the code
 * without re-deriving it.
 */
import { describe, expect, it } from "vitest";
import { FormulaInputError, linearFit, normalCdf, normalInv, parseNumberList, tCdf, tInv } from "./math";
import { MACHADO_2009_SEVERITY_1, deltaE76, simulateCvd, srgbToLab } from "./colour-vision";
import { effectiveWidth, fittsId, hickInformation, hickInformationEqual, klmTotal, parseKlm, steeringId, throughput, widthAlongApproach } from "./pointing";
import { ces, csat, nasaTlxRaw, nasaTlxWeighted, nps, npsFromRatings, susScore, tlxWeightsFromPairs, umuxLite, TLX_PAIRS } from "./questionnaires";
import {
  ciMean,
  cohensD,
  correlation,
  customerRetentionRate,
  descriptive,
  errorRate,
  funnel,
  participantsForDiscovery,
  problemDiscovery,
  retention,
  sampleSizeMean,
  sampleSizeProportion,
  sampleSizeTwoProportions,
  stickiness,
  taskSuccess,
  timeOnTask,
  twoProportionTest,
} from "./stats";
import { aspectRatio, contrastRatio, gridColumns, hsvToRgb, modularScale, parseHex, relativeLuminance, rgbToHsv, toHex, wcagChecks } from "./visual";

describe("distributions", () => {
  it("normal CDF matches tables", () => {
    expect(normalCdf(0)).toBeCloseTo(0.5, 7);
    expect(normalCdf(1.96)).toBeCloseTo(0.975, 4);
    expect(normalCdf(-1.645)).toBeCloseTo(0.05, 3);
  });
  it("inverse normal matches tables", () => {
    expect(normalInv(0.975)).toBeCloseTo(1.959964, 5);
    expect(normalInv(0.8)).toBeCloseTo(0.841621, 5);
    expect(normalInv(0.995)).toBeCloseTo(2.575829, 5);
  });
  it("Student t critical values match tables", () => {
    expect(tInv(0.975, 9)).toBeCloseTo(2.262157, 4);
    expect(tInv(0.975, 4)).toBeCloseTo(2.776445, 4);
    expect(tInv(0.975, 29)).toBeCloseTo(2.04523, 4);
    expect(tInv(0.95, 1)).toBeCloseTo(6.313752, 3);
    expect(tCdf(2.262157, 9)).toBeCloseTo(0.975, 5);
  });
  it("linear regression recovers an exact line", () => {
    const fit = linearFit([1, 2, 3, 4], [3, 5, 7, 9]);
    expect(fit.slope).toBeCloseTo(2);
    expect(fit.intercept).toBeCloseTo(1);
    expect(fit.r2).toBeCloseTo(1);
  });
  it("parses number lists and rejects junk", () => {
    expect(parseNumberList("1, 2\n3;4  5")).toEqual([1, 2, 3, 4, 5]);
    expect(() => parseNumberList("1, two")).toThrow(FormulaInputError);
  });
});

describe("Fitts's law", () => {
  it("Shannon ID: log2(D/W + 1)", () => {
    expect(fittsId(300, 20)).toBeCloseTo(4, 10); // log2(16)
    expect(fittsId(400, 40)).toBeCloseTo(3.459432, 5); // log2(11)
  });
  it("original and Welford formulations", () => {
    expect(fittsId(160, 20, "original")).toBeCloseTo(4, 10); // log2(16)
    expect(fittsId(300, 20, "welford")).toBeCloseTo(Math.log2(15.5), 10);
  });
  it("measures a 2-D target's width along the approach direction (W′ model)", () => {
    expect(widthAlongApproach(40, 120, 0)).toBeCloseTo(40, 10); // horizontal approach: width
    expect(widthAlongApproach(40, 120, 90)).toBeCloseTo(120, 10); // vertical approach: height
    expect(widthAlongApproach(40, 40, 45)).toBeCloseTo(40 * Math.SQRT2, 10); // square, diagonal
    expect(widthAlongApproach(40, 120, 45)).toBeCloseTo(40 * Math.SQRT2, 10); // clipped by the narrow side
    expect(widthAlongApproach(40, 120, 180)).toBeCloseTo(40, 10); // direction-independent of sign
    expect(() => widthAlongApproach(0, 10, 0)).toThrow();
  });
  it("only the D/W ratio matters", () => expect(fittsId(150, 30)).toBeCloseTo(fittsId(300, 60), 12));
  it("effective width and throughput", () => {
    expect(effectiveWidth(10)).toBeCloseTo(41.33, 6);
    expect(throughput(4, 0.8)).toBeCloseTo(5, 10);
  });
  it("rejects invalid input", () => {
    expect(() => fittsId(0, 10)).toThrow(FormulaInputError);
    expect(() => fittsId(100, -1)).toThrow(FormulaInputError);
  });
});

describe("Hick-Hyman law", () => {
  it("equal probabilities: log2 n", () => {
    expect(hickInformationEqual(8)).toBeCloseTo(3, 10);
    expect(hickInformationEqual(1)).toBe(0);
    expect(hickInformationEqual(7, "hick")).toBeCloseTo(3, 10); // log2(7+1)
  });
  it("unequal probabilities give less information than equal", () => {
    expect(hickInformation([0.5, 0.25, 0.125, 0.125]).H).toBeCloseTo(1.75, 10);
    expect(hickInformation([1, 1, 1, 1]).H).toBeCloseTo(2, 10);
    expect(hickInformation([2, 1, 1]).normalised).toEqual([0.5, 0.25, 0.25]);
  });
});

describe("Steering law & KLM", () => {
  it("steering ID sums L/W over segments", () => {
    expect(steeringId([{ length: 200, width: 20 }, { length: 100, width: 25 }])).toBeCloseTo(14, 10);
  });
  it("parses KLM sequences with repeats and response time", () => {
    const steps = parseKlm("M P BB H 4K R(0.5)", 0.2);
    const { total, byOperator } = klmTotal(steps);
    // 1.35 + 1.1 + 0.2 + 0.4 + 0.8 + 0.5
    expect(total).toBeCloseTo(4.35, 10);
    expect(byOperator.K).toBeCloseTo(0.8, 10);
  });
  it("rejects unknown operators", () => expect(() => parseKlm("M X")).toThrow(FormulaInputError));
});

describe("questionnaires", () => {
  it("SUS: neutral responses give 50, best 100, worst 0", () => {
    expect(susScore(Array(10).fill(3)).score).toBe(50);
    expect(susScore([5, 1, 5, 1, 5, 1, 5, 1, 5, 1]).score).toBe(100);
    expect(susScore([1, 5, 1, 5, 1, 5, 1, 5, 1, 5]).score).toBe(0);
  });
  it("SUS mixed example computed by hand", () => {
    // contributions: 3,3,2,3,3,2,3,4,2,3 = 28 → 70
    expect(susScore([4, 2, 3, 2, 4, 3, 4, 1, 3, 2]).score).toBe(70);
  });
  it("SUS rejects out-of-range and wrong length", () => {
    expect(() => susScore([1, 2, 3])).toThrow(FormulaInputError);
    expect(() => susScore([6, 1, 1, 1, 1, 1, 1, 1, 1, 1])).toThrow(FormulaInputError);
  });
  it("UMUX-LITE raw and adjusted", () => {
    const r = umuxLite(7, 7);
    expect(r.raw).toBe(100);
    expect(r.adjusted).toBeCloseTo(87.9, 10);
    expect(umuxLite(4, 4).raw).toBe(50);
  });
  it("NASA-TLX raw and weighted", () => {
    expect(nasaTlxRaw([60, 10, 40, 30, 50, 20])).toBeCloseTo(35, 10);
    // weights sum 15: 5,0,3,2,4,1 → (300+0+120+60+200+20)/15 = 46.666…
    expect(nasaTlxWeighted([60, 10, 40, 30, 50, 20], [5, 0, 3, 2, 4, 1])).toBeCloseTo(46.6667, 3);
    expect(() => nasaTlxWeighted([60, 10, 40, 30, 50, 20], [5, 5, 5, 5, 5, 5])).toThrow(FormulaInputError);
  });
  it("TLX has 15 pairs and pairwise weights sum to 15", () => {
    expect(TLX_PAIRS).toHaveLength(15);
    const w = tlxWeightsFromPairs(TLX_PAIRS.map(([a]) => a));
    expect(w.reduce((s, x) => s + x, 0)).toBe(15);
    expect(w).toEqual([5, 4, 3, 2, 1, 0]);
  });
  it("NPS = %promoters − %detractors", () => {
    const r = nps(50, 30, 20);
    expect(r.nps).toBeCloseTo(30, 10);
    // variance = .5 + .2 − .09 = .61; se = sqrt(.61/100) = .0781; MoE = 1.96 × 7.81 ≈ 15.31
    expect(r.marginOfError).toBeCloseTo(15.31, 1);
    expect(npsFromRatings([10, 9, 8, 7, 6, 0]).nps).toBeCloseTo(0, 10);
  });
  it("CSAT top-two-box and CES mean", () => {
    const c = csat([5, 5, 10, 40, 40]);
    expect(c.csat).toBe(80);
    expect(c.mean).toBeCloseTo((5 + 10 + 30 + 160 + 200) / 100, 10);
    const e = ces([0, 0, 0, 10, 20, 50, 20]);
    expect(e.mean).toBeCloseTo((40 + 100 + 300 + 140) / 100, 10);
    expect(e.agreeShare).toBe(90);
  });
});

describe("usability metrics", () => {
  it("adjusted-Wald interval for 4/5 (Sauro & Lewis example ≈ 36%–98%)", () => {
    const r = taskSuccess(4, 5);
    expect(r.p).toBe(0.8);
    expect(r.low).toBeCloseTo(0.3596, 3);
    expect(r.high).toBeCloseTo(0.9797, 3);
  });
  it("adjusted-Wald never leaves [0, 1]", () => {
    const r = taskSuccess(5, 5);
    expect(r.high).toBeLessThanOrEqual(1);
    expect(taskSuccess(0, 5).low).toBeGreaterThanOrEqual(0);
  });
  it("time on task: geometric mean ≤ arithmetic mean", () => {
    const r = timeOnTask([20, 30, 40, 120]);
    expect(r.geometricMean).toBeCloseTo((20 * 30 * 40 * 120) ** 0.25, 8);
    expect(r.geometricMean).toBeLessThan(r.mean);
    expect(r.low).toBeLessThan(r.geometricMean);
    expect(r.high).toBeGreaterThan(r.geometricMean);
  });
  it("error rate", () => {
    const r = errorRate(6, 60, 20, 4, 10);
    expect(r.perOpportunity).toBeCloseTo(0.1);
    expect(r.perAttempt).toBeCloseTo(0.3);
    expect(r.shareOfUsers).toBeCloseTo(0.4);
  });
  it("problem discovery: 1 − (1 − p)^n", () => {
    expect(problemDiscovery(0.31, 5)).toBeCloseTo(1 - 0.69 ** 5, 10); // ≈ 0.8436
    expect(participantsForDiscovery(0.31, 0.85)).toBe(6); // ln(.15)/ln(.69) = 5.11 → 6
  });
});

describe("product metrics", () => {
  it("funnel conversion and drop-off", () => {
    const f = funnel([1000, 400, 100]);
    expect(f.steps[1].stepConversion).toBeCloseTo(0.4);
    expect(f.steps[2].dropOff).toBeCloseTo(0.75);
    expect(f.overall).toBeCloseTo(0.1);
    expect(() => funnel([100, 200])).toThrow(FormulaInputError);
  });
  it("retention, churn, CRR and stickiness", () => {
    expect(retention(200, 150).churn).toBeCloseTo(0.25);
    expect(customerRetentionRate(1000, 1100, 200).crr).toBeCloseTo(0.9);
    expect(stickiness(2000, 10000)).toBeCloseTo(0.2);
  });
});

describe("statistics", () => {
  it("descriptive statistics", () => {
    const d = descriptive([2, 4, 4, 4, 5, 5, 7, 9]);
    expect(d.mean).toBe(5);
    expect(d.median).toBe(4.5);
    expect(d.modes).toEqual([4]);
    expect(d.populationSd).toBeCloseTo(2, 10);
    expect(d.sampleVariance).toBeCloseTo(32 / 7, 10);
  });
  it("t confidence interval for a mean", () => {
    // mean 50, sd 10, n 10 → t(.975, 9) = 2.262157 × 3.162278 = 7.1535
    const r = ciMean(50, 10, 10);
    expect(r.margin).toBeCloseTo(7.1535, 3);
  });
  it("two-proportion z-test (200/1000 vs 250/1000)", () => {
    const r = twoProportionTest(200, 1000, 250, 1000);
    // pooled .225; se = sqrt(.225 × .775 × .002) = .018674; z = .05/.018674 = 2.6775
    expect(r.z).toBeCloseTo(2.6775, 3);
    expect(r.pValue).toBeCloseTo(0.00742, 4);
    expect(r.relativeLift).toBeCloseTo(0.25, 10);
    expect(r.significant).toBe(true);
  });
  it("Cohen's d and Hedges' g", () => {
    const r = cohensD(10, 2, 20, 8, 2, 20);
    expect(r.d).toBeCloseTo(1, 10);
    expect(r.g).toBeCloseTo(1 - 3 / (4 * 40 - 9), 10);
  });
  it("sample sizes", () => {
    expect(sampleSizeProportion(0.5, 0.05)).toBe(385); // 384.15 → 385
    expect(sampleSizeMean(15, 5)).toBe(35); // (1.96×3)^2 = 34.57 → 35
    // 10% → 12%, α .05, power .8: ≈ 3841 per group (standard tables give ≈3839–3843)
    const n = sampleSizeTwoProportions(0.1, 0.12);
    expect(n).toBeGreaterThan(3830);
    expect(n).toBeLessThan(3850);
  });
  it("correlation with t-test", () => {
    const r = correlation([1, 2, 3, 4, 5], [2, 4, 5, 4, 5]);
    expect(r.r).toBeCloseTo(0.7746, 3); // r = 6 / sqrt(10 × 6)
    expect(r.df).toBe(3);
    expect(r.pValue).toBeGreaterThan(0.1);
  });
});

describe("visual mathematics", () => {
  it("parses hex", () => {
    expect(parseHex("#fff")).toEqual({ r: 255, g: 255, b: 255 });
    expect(() => parseHex("#ggg")).toThrow(FormulaInputError);
  });
  it("relative luminance endpoints", () => {
    expect(relativeLuminance(parseHex("#000"))).toBe(0);
    expect(relativeLuminance(parseHex("#fff"))).toBeCloseTo(1, 10);
  });
  it("contrast ratios match WCAG reference values", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 10);
    expect(contrastRatio("#ffffff", "#ffffff")).toBeCloseTo(1, 10);
    expect(contrastRatio("#767676", "#ffffff")).toBeCloseTo(4.54, 2); // smallest grey passing AA on white
    expect(contrastRatio("#777777", "#ffffff")).toBeCloseTo(4.48, 2); // fails AA
    expect(contrastRatio("#777", "#fff")).toBeCloseTo(contrastRatio("#fff", "#777"), 12);
  });
  it("threshold checks use unrounded ratios", () => {
    const fails = wcagChecks(contrastRatio("#777777", "#ffffff"));
    expect(fails.find((c) => c.id === "1.4.3-normal")!.pass).toBe(false);
    expect(fails.find((c) => c.id === "1.4.3-large")!.pass).toBe(true);
  });
  it("modular scale", () => {
    const s = modularScale(16, 1.25, 1, 2);
    expect(s.map((x) => x.size)).toEqual([12.8, 16, 20, 25]);
  });
  it("grid columns", () => {
    const g = gridColumns(1200, 12, 24, 0);
    expect(g.column).toBeCloseTo(78, 10);
    expect(g.span(3)).toBeCloseTo(282, 10);
    expect(() => gridColumns(100, 12, 24, 0)).toThrow(FormulaInputError);
  });
  it("aspect ratio", () => expect(aspectRatio(1920, 1080)).toMatchObject({ w: 16, h: 9 }));
});

import { chunk, peakEnd } from "./experience";

describe("experience models", () => {
  it("peak-end average uses the most intense and the final moment", () => {
    const r = peakEnd([2, 3, 9, 4, 5]);
    expect(r.peakIndex).toBe(2);
    expect(r.peakEndAverage).toBe(7); // (9 + 5) / 2
    expect(r.mean).toBeCloseTo(4.6, 10);
  });
  it("supports pain ratings where the peak is the minimum", () => {
    expect(peakEnd([0, -8, -2], "min").peakEndAverage).toBe(-5);
  });
  it("adding a milder final period lowers remembered pain though total pain grows (cold-pressor pattern)", () => {
    const short = peakEnd([-6, -8, -8], "min");
    const long = peakEnd([-6, -8, -8, -5], "min");
    expect(long.peakEndAverage).toBeGreaterThan(short.peakEndAverage);
    expect(long.total).toBeLessThan(short.total);
  });
  it("chunks symbols", () => {
    expect(chunk("415 926 535", 3)).toEqual(["415", "926", "535"]);
    expect(chunk("12345", 2)).toEqual(["12", "34", "5"]);
    expect(() => chunk("123", 0)).toThrow();
  });
});

describe("colour-vision-deficiency simulation (Machado et al. 2009)", () => {
  it("leaves neutrals unchanged, because every matrix row sums to 1", () => {
    for (const t of ["protanopia", "deuteranopia", "tritanopia"] as const) {
      for (const row of MACHADO_2009_SEVERITY_1[t]) expect(row[0] + row[1] + row[2]).toBeCloseTo(1, 5);
      expect(simulateCvd("#ffffff", t)).toBe("#ffffff");
      expect(simulateCvd("#000000", t)).toBe("#000000");
      expect(simulateCvd("#808080", t)).toBe("#808080");
    }
  });
  it("maps pure red as the protanopia matrix's first column predicts", () => {
    // linear (1,0,0) → (0.152286, 0.114503, −0.003882 → 0) → sRGB-encoded
    const enc = (l: number) => Math.round(255 * (1.055 * l ** (1 / 2.4) - 0.055));
    expect(simulateCvd("#ff0000", "protanopia")).toBe(`#${[enc(0.152286), enc(0.114503), 0].map((v) => v.toString(16).padStart(2, "0")).join("")}`);
  });
  it("collapses a red/green pair towards similar colours for red-green dichromats but not tritanopes", () => {
    const dist = (a: string, b: string) => {
      const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
      const [x, y] = [p(a), p(b)];
      return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]);
    };
    const red = "#d0312d";
    const green = "#3b8e3a";
    const normal = dist(red, green);
    expect(dist(simulateCvd(red, "deuteranopia"), simulateCvd(green, "deuteranopia"))).toBeLessThan(normal * 0.5);
    expect(dist(simulateCvd(red, "tritanopia"), simulateCvd(green, "tritanopia"))).toBeGreaterThan(normal * 0.5);
  });
});

describe("CIE L*a*b* and ΔE*ab", () => {
  it("matches published sRGB → Lab reference values (D65)", () => {
    const white = srgbToLab("#ffffff");
    expect(white.L).toBeCloseTo(100, 2);
    expect(white.a).toBeCloseTo(0, 2);
    expect(white.b).toBeCloseTo(0, 2);
    const red = srgbToLab("#ff0000"); // widely tabulated: L 53.24, a 80.09, b 67.20
    expect(red.L).toBeCloseTo(53.24, 1);
    expect(red.a).toBeCloseTo(80.09, 1);
    expect(red.b).toBeCloseTo(67.2, 1);
    expect(srgbToLab("#000000").L).toBeCloseTo(0, 6);
  });
  it("is a distance: zero for identical colours, symmetric, 100 between black and white", () => {
    expect(deltaE76("#336699", "#336699")).toBe(0);
    expect(deltaE76("#123456", "#abcdef")).toBeCloseTo(deltaE76("#abcdef", "#123456"), 10);
    expect(deltaE76("#000000", "#ffffff")).toBeCloseTo(100, 2);
  });
});

describe("HSV conversion", () => {
  it("maps primary and secondary hues at full saturation and value", () => {
    expect(toHex(hsvToRgb(0, 1, 1))).toBe("#ff0000");
    expect(toHex(hsvToRgb(60, 1, 1))).toBe("#ffff00");
    expect(toHex(hsvToRgb(120, 1, 1))).toBe("#00ff00");
    expect(toHex(hsvToRgb(180, 1, 1))).toBe("#00ffff");
    expect(toHex(hsvToRgb(240, 1, 1))).toBe("#0000ff");
    expect(toHex(hsvToRgb(300, 1, 1))).toBe("#ff00ff");
    expect(toHex(hsvToRgb(360, 1, 1))).toBe("#ff0000"); // hue wraps
  });
  it("gives greys at zero saturation and black at zero value", () => {
    expect(toHex(hsvToRgb(200, 0, 0.5))).toBe("#808080");
    expect(toHex(hsvToRgb(200, 0.7, 0))).toBe("#000000");
  });
  it("round-trips through rgbToHsv", () => {
    for (const hex of ["#4c5ead", "#d39526", "#2f9a86", "#1f2532", "#ffffff"]) expect(toHex(hsvToRgb(...(Object.values(rgbToHsv(parseHex(hex))) as [number, number, number])))).toBe(hex);
  });
  it("shows that value is not lightness: equal V, very different luminance", () => {
    expect(relativeLuminance(hsvToRgb(60, 1, 1))).toBeCloseTo(0.9278, 3); // yellow
    expect(relativeLuminance(hsvToRgb(240, 1, 1))).toBeCloseTo(0.0722, 3); // blue
  });
  it("rejects out-of-range input", () => {
    expect(() => hsvToRgb(0, 1.2, 1)).toThrow();
    expect(() => hsvToRgb(Number.NaN, 1, 1)).toThrow();
  });
});


import { meanCurve, practiceCurve, practiceDelayedExponential, practiceExponential, practicePower } from "./experience";

describe("power law of practice", () => {
  const ex = { A: 2, B: 12, alpha: 0.5 };
  it("reproduces the worked example T(N) = 2 + 12·N^-0.5", () => {
    expect(practicePower(1, ex)).toBeCloseTo(14, 10);
    expect(practicePower(4, ex)).toBeCloseTo(8, 10);
    expect(practicePower(9, ex)).toBeCloseTo(6, 10);
    expect(practicePower(36, ex)).toBeCloseTo(4, 10);
  });
  it("approaches the asymptote A, never zero", () => {
    expect(practicePower(1e8, ex)).toBeGreaterThan(2);
    expect(practicePower(1e8, ex)).toBeLessThan(2.01);
  });
  it("is a straight line of slope -alpha in log(T - A) vs log(N + E)", () => {
    const p = { A: 1, B: 10, alpha: 0.4, E: 5 };
    const pt = (n: number) => [Math.log(n + 5), Math.log(practicePower(n, p) - 1)];
    const [x1, y1] = pt(3);
    const [x2, y2] = pt(300);
    expect((y2 - y1) / (x2 - x1)).toBeCloseTo(-0.4, 10);
  });
  it("delayed exponential reduces to the exponential when tau = 0", () => {
    for (const n of [0, 1, 5, 20]) expect(practiceDelayedExponential(n, { A: 1, B: 3, r: 0.2, tau: 0 })).toBeCloseTo(practiceExponential(n, { A: 1, B: 3, r: 0.2 }), 10);
  });
  it("averages curves point by point", () => {
    const a = practiceCurve((n) => practiceExponential(n, { A: 2, B: 10, r: 0.5 }), 1, 3);
    const b = practiceCurve((n) => practiceExponential(n, { A: 2, B: 10, r: 0.05 }), 1, 3);
    const m = meanCurve([a, b]);
    expect(m[1].t).toBeCloseTo((a[1].t + b[1].t) / 2, 10);
  });
  it("rejects invalid parameters", () => {
    expect(() => practicePower(1, { A: 0, B: 1, alpha: 0 })).toThrow();
    expect(() => practicePower(0, { A: 0, B: 1, alpha: 1 })).toThrow();
    expect(() => practiceDelayedExponential(1, { A: 0, B: 1, r: 0.1, tau: -1 })).toThrow();
  });
});

import { differenceThreshold, generalisedWeberThreshold, intensityAtCriterion, psychometricNormal, weberFraction, weberThreshold } from "./psychophysics";

describe("Weber's law", () => {
  it("reproduces the worked example with k = 0.02", () => {
    expect(weberThreshold(100, 0.02)).toBeCloseTo(2, 10);
    expect(weberThreshold(500, 0.02)).toBeCloseTo(10, 10);
    expect(weberFraction(2, 100)).toBeCloseTo(weberFraction(10, 500), 10);
  });
  it("keeps the Weber fraction constant in the ideal form", () => {
    for (const i of [1, 10, 250, 4000]) expect(weberFraction(weberThreshold(i, 0.08), i)).toBeCloseTo(0.08, 10);
  });
  it("lets the fraction rise at low intensity in the generalised form", () => {
    const f = (i: number) => weberFraction(generalisedWeberThreshold(i, 0.02, 1), i);
    expect(f(10)).toBeCloseTo(0.12, 10);
    expect(f(500)).toBeCloseTo(0.022, 10);
    expect(f(10)).toBeGreaterThan(f(100));
    expect(generalisedWeberThreshold(100, 0.02, 0)).toBeCloseTo(weberThreshold(100, 0.02), 10);
  });
  it("reads a threshold from a psychometric function", () => {
    const p = { mu: 100, sigma: 3 };
    expect(psychometricNormal(100, p)).toBeCloseTo(0.5, 6);
    expect(psychometricNormal(intensityAtCriterion(p, 0.75), p)).toBeCloseTo(0.75, 5);
    expect(differenceThreshold(p)).toBeCloseTo(3 * 0.6744897, 4);
    expect(differenceThreshold(p, 0.84)).toBeGreaterThan(differenceThreshold(p, 0.75));
  });
  it("rejects invalid input", () => {
    expect(() => weberThreshold(0, 0.02)).toThrow();
    expect(() => weberThreshold(100, -0.1)).toThrow();
    expect(() => generalisedWeberThreshold(100, 0.02, -1)).toThrow();
    expect(() => differenceThreshold({ mu: 0, sigma: 1 }, 0.5)).toThrow();
    expect(() => psychometricNormal(1, { mu: 0, sigma: 0 })).toThrow();
  });
});

import { TK1992, prospectCurve, prospectValue } from "./decision";

describe("prospect-theory value function (Tversky & Kahneman 1992)", () => {
  it("is zero at the reference point and concave for gains, convex for losses", () => {
    expect(prospectValue(0)).toBe(0);
    expect(prospectValue(100)).toBeCloseTo(Math.pow(100, 0.88), 10);
    // diminishing sensitivity: the second 50 adds less than the first
    expect(prospectValue(100) - prospectValue(50)).toBeLessThan(prospectValue(50));
    expect(prospectValue(-50) - prospectValue(-100)).toBeLessThan(-prospectValue(-50));
  });
  it("weights a loss λ times a gain of the same size when α = β", () => {
    expect(-prospectValue(-100) / prospectValue(100)).toBeCloseTo(TK1992.lambda, 10);
    expect(-prospectValue(-10, { alpha: 0.88, beta: 0.88, lambda: 1.31 }) / prospectValue(10)).toBeCloseTo(1.31, 10);
  });
  it("samples a symmetric range including the reference point", () => {
    const pts = prospectCurve(100, 4);
    expect(pts.map(([x]) => x)).toEqual([-100, -50, 0, 50, 100]);
    expect(pts[2][1]).toBe(0);
  });
  it("rejects invalid parameters", () => {
    expect(() => prospectValue(1, { alpha: 1.2, beta: 0.88, lambda: 2 })).toThrow();
    expect(() => prospectValue(1, { alpha: 0.88, beta: 0.88, lambda: 0 })).toThrow();
    expect(() => prospectCurve(100, 1)).toThrow();
  });
});

import { paretoAlphaFor, paretoShareCurve, paretoTopShare } from "./distribution";

describe("power-law concentration (Newman 2005, Eq. 28)", () => {
  it("reproduces Newman's example: α = 2.1 puts about 86% with the top 20%", () => {
    expect(paretoTopShare(0.2, 2.1)).toBeCloseTo(0.864, 3);
  });
  it("finds the exponent behind an 80/20 split and inverts exactly", () => {
    const a = paretoAlphaFor(0.2, 0.8);
    expect(a).toBeCloseTo(2.161, 3);
    expect(paretoTopShare(0.2, a)).toBeCloseTo(0.8, 10);
  });
  it("gives a concave curve from (0,0) to (1,1) that is more top-heavy as α falls toward 2", () => {
    const pts = paretoShareCurve(2.5, 10);
    expect(pts[0]).toEqual([0, 0]);
    expect(pts[10][1]).toBeCloseTo(1, 10);
    for (let i = 1; i < pts.length; i++) expect(pts[i][1]).toBeGreaterThanOrEqual(pts[i][0]);
    expect(paretoTopShare(0.2, 2.1)).toBeGreaterThan(paretoTopShare(0.2, 3));
  });
  it("rejects exponents at or below 2 and impossible splits", () => {
    expect(() => paretoTopShare(0.2, 2)).toThrow();
    expect(() => paretoTopShare(0, 2.5)).toThrow();
    expect(() => paretoAlphaFor(0.5, 0.4)).toThrow();
  });
});
