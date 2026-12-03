export type Measurement = "Length" | "Shoulder" | "Chest" | "Sleeve length" | "Waist" | "Hip" | "Bust" | "Underbust";
export type SizeGuide = {
  sizes: string[];
  measurements: Partial<Record<Measurement, number[]>>;
  compare: Measurement[];
  shape: "top" | "bottom" | "tank";
};

// Flat, unstretched garment measurements in cm, read from the exact supplier
// references in the merchandising brief on 2026-11-29. See docs/sizing-sources.md.
// Keep numeric supplier labels (e.g. 4/6/8) intact; these are not US/UK sizes.
export const sizeGuides: Record<string, SizeGuide> = {
  m01: { sizes: ["S", "M", "L", "XL", "2XL", "3XL", "4XL"], shape: "top", compare: ["Chest", "Length"], measurements: {
    Length: [66, 68, 70, 72, 74, 76, 78], Chest: [49.5, 51.5, 53.5, 55.5, 57.5, 59.5, 61.5], "Sleeve length": [32.5, 34, 35.5, 37, 38.5, 40, 41.5],
  } },
  m02: { sizes: ["S", "M", "L", "XL", "2XL"], shape: "bottom", compare: ["Waist", "Hip", "Length"], measurements: {
    Length: [42.5, 43.5, 44.5, 45.5, 46.5], Waist: [33, 36, 39, 42, 45], Hip: [54, 57, 60, 64, 68],
  } },
  m03: { sizes: ["M", "L", "XL", "2XL"], shape: "bottom", compare: ["Waist", "Hip", "Length"], measurements: {
    Length: [48, 49, 50, 51], Waist: [32, 34, 36, 38], Hip: [53.5, 55.5, 57.5, 59.5],
  } },
  m04: { sizes: ["M", "L", "XL", "2XL", "3XL"], shape: "bottom", compare: ["Waist", "Hip", "Length"], measurements: {
    Length: [43, 44, 45, 46, 47], Waist: [34, 36, 38, 40, 42], Hip: [37.5, 39.5, 41.5, 43.5, 45.5],
  } },
  m05: { sizes: ["S", "M", "L", "XL", "2XL", "3XL"], shape: "top", compare: ["Chest", "Length"], measurements: {
    Length: [67, 69, 71, 73, 75, 77], Shoulder: [58, 59.5, 61, 62.5, 64, 65.5], Chest: [60, 62, 64, 66, 68, 70], "Sleeve length": [55, 56, 57, 58, 59, 60],
  } },
  w01: { sizes: ["2XS", "XS", "S", "M", "L", "XL"], shape: "top", compare: ["Chest", "Length"], measurements: {
    Length: [52, 54, 56, 58, 59, 60], Shoulder: [32.5, 33.5, 34.5, 35.5, 36.5, 37.5], Chest: [36.5, 38.5, 40.5, 42.5, 44.5, 46.5], "Sleeve length": [15, 15.5, 15.5, 17, 17, 17],
  } },
  w02: { sizes: ["2XS", "XS", "S", "M", "L", "XL"], shape: "top", compare: ["Chest", "Length"], measurements: {
    Length: [43.5, 45, 46.5, 48, 49, 50], Shoulder: [31.8, 33, 34.2, 35.4, 36.6, 37.8], Chest: [33.5, 35.5, 37.5, 39.5, 41.5, 43.5], "Sleeve length": [14.7, 15.3, 15.9, 16.5, 17.1, 17.7],
  } },
  w03: { sizes: ["4", "6", "8", "10", "12"], shape: "tank", compare: ["Bust", "Underbust", "Length"], measurements: {
    Length: [37.5, 38.5, 39.5, 40.5, 41.5], Bust: [34, 36, 38, 40, 42], Underbust: [30, 32, 34, 36, 38],
  } },
  w05: { sizes: ["S", "M", "L", "XL"], shape: "bottom", compare: ["Waist", "Hip", "Length"], measurements: {
    Length: [100, 102, 104, 106], Waist: [33, 35, 37, 39], Hip: [58.5, 60.5, 62.5, 64.5],
  } },
  w06: { sizes: ["S", "M", "L", "XL"], shape: "top", compare: ["Chest", "Length"], measurements: {
    Length: [51, 53, 55, 57], Shoulder: [34.5, 35.5, 36.5, 37.5], Chest: [41, 43, 45, 47], "Sleeve length": [63.5, 64.5, 65.5, 66.5],
  } },
  w07: { sizes: ["S", "M", "L", "XL"], shape: "bottom", compare: ["Waist", "Hip", "Length"], measurements: {
    Length: [100, 102, 104, 106], Waist: [24, 26, 28, 30], Hip: [34.5, 36.5, 38.5, 40.5],
  } },
  w08: { sizes: ["S", "M", "L", "XL"], shape: "bottom", compare: ["Waist", "Hip", "Length"], measurements: {
    Length: [82, 84, 86, 88], Waist: [25, 27, 29, 31], Hip: [33, 35, 37, 39],
  } },
  u01: { sizes: ["S", "M", "L", "XL", "2XL"], shape: "top", compare: ["Chest", "Length"], measurements: {
    Length: [65, 67, 69, 71, 73], Shoulder: [57, 59, 61, 63, 65], Chest: [61, 63, 65, 67, 69], "Sleeve length": [22.5, 23, 23.5, 24, 24.5],
  } },
  u02: { sizes: ["S", "M", "L", "XL", "2XL"], shape: "top", compare: ["Chest", "Length"], measurements: {
    Length: [65, 67, 69, 71, 73], Shoulder: [56.5, 58.5, 60.5, 62.5, 64.5], Chest: [61, 63, 65, 67, 69], "Sleeve length": [22.5, 23, 23.5, 24, 24.5],
  } },
};
// The Logo tank (w04) moved to XS–XL on Tapstitch; its old 4–12 chart no
// longer matches, so it has no guide until we have the new measurements.

export type Fit = "closer" | "same" | "roomier";
export type Measurements = Partial<Record<Measurement, number>>;
export const toCm = (value: number, unit: "cm" | "in") => unit === "in" ? value * 2.54 : value;
export const fromCm = (value: number, unit: "cm" | "in") => unit === "in" ? value / 2.54 : value;

/** Compare like-for-like garments, never infer body dimensions from weight. */
export function matchSize(guide: SizeGuide, input: Measurements, fit: Fit) {
  if (guide.compare.some(key => !Number.isFinite(input[key]) || input[key]! <= 0)) return null;
  // Do not clamp an unsupported measurement to the smallest/largest size.
  if (guide.compare.some(key => {
    const values = guide.measurements[key]!;
    return input[key]! < Math.min(...values) - 3 || input[key]! > Math.max(...values) + 3;
  })) return null;
  const candidates = guide.sizes.map((size, index) => ({
    size, index,
    score: guide.compare.reduce((sum, key) => {
      const values = guide.measurements[key]!;
      const grade = (values[values.length - 1] - values[0]) / (values.length - 1) || 1;
      return sum + ((input[key]! - values[index]) / grade) ** 2;
    }, 0),
  })).sort((a, b) => a.score - b.score);
  const nearest = candidates[0];
  if (guide.compare.some(key => Math.abs(input[key]! - guide.measurements[key]![nearest.index]) > 3)) return null;
  const index = nearest.index + (fit === "closer" ? -1 : fit === "roomier" ? 1 : 0);
  if (index < 0 || index >= guide.sizes.length) return null;
  return { size: guide.sizes[index], index, baseline: nearest.size, between: Math.abs(candidates[1].score - nearest.score) < 0.01 };
}
