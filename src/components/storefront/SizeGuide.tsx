"use client";

import { useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";
import { fromCm, matchSize, sizeGuides, toCm, type Fit, type Measurement, type Measurements, type SizeGuide as Guide } from "./size-guides";

export type FitView = "chart" | "finder";
export const hasSizeGuide = (styleId: string) => Boolean(sizeGuides[styleId]);

const instructions: Record<Measurement, string> = {
  Chest: "Straight across, just below the armholes.",
  Bust: "Straight across the fullest part of the top.",
  Underbust: "Straight across the band below the bust.",
  Waist: "Across the waistband, without stretching it.",
  Hip: "Straight across the widest part of the hips.",
  Length: "From the highest shoulder point to the hem.",
  Shoulder: "Across the back, seam to seam.",
  "Sleeve length": "From the shoulder seam to the cuff.",
};
const fitOptions: { value: Fit; label: string }[] = [
  { value: "closer", label: "Closer" }, { value: "same", label: "As is" }, { value: "roomier", label: "Roomier" },
];

// Garment outlines and where each measurement is taken on them, in the outline's own coordinates.
type Line = { from: [number, number]; to: [number, number]; label: [number, number]; rotate?: number };
const outlines: Record<Guide["shape"], { garment: string; seams: string; lines: Partial<Record<Measurement, Line>> }> = {
  top: {
    garment: "M87 27Q120 48 153 27L201 58L178 96L158 82V175H82V82L62 96L39 58Z",
    seams: "M87 27Q120 66 153 27M84 165H156",
    lines: {
      Shoulder: { from: [87, 13], to: [153, 13], label: [120, 8] },
      Chest: { from: [82, 100], to: [158, 100], label: [120, 95] },
      Length: { from: [218, 27], to: [218, 175], label: [228, 101], rotate: 90 },
      "Sleeve length": { from: [158, 20], to: [206, 51], label: [188, 28], rotate: 33 },
    },
  },
  bottom: {
    garment: "M67 30H173L183 175H132L120 79L108 175H57Z",
    seams: "M67 42H173M120 42V79",
    lines: {
      Waist: { from: [67, 18], to: [173, 18], label: [120, 13] },
      Hip: { from: [64, 66], to: [176, 66], label: [120, 61] },
      Length: { from: [200, 30], to: [200, 175], label: [210, 102], rotate: 90 },
    },
  },
  tank: {
    garment: "M77 25H95Q120 75 145 25H163L158 73L173 170H67L82 73Z",
    seams: "M68 154H172",
    lines: {
      Bust: { from: [80, 88], to: [160, 88], label: [120, 83] },
      Underbust: { from: [75, 124], to: [165, 124], label: [120, 119] },
      Length: { from: [188, 25], to: [188, 170], label: [198, 97], rotate: 90 },
    },
  },
};

function FitDiagram({ shape, values, keys, active }: {
  shape: Guide["shape"]; values: Partial<Record<Measurement, string>>; keys: Measurement[]; active?: Measurement;
}) {
  const outline = outlines[shape];
  return <svg className="fit-diagram" viewBox="44 18 226 190" aria-hidden="true">
    <g transform="translate(30 24)">
      <path className="garment" d={outline.garment} />
      <path className="seam" d={outline.seams} />
      {keys.map(key => {
        const line = outline.lines[key];
        if (!line) return null;
        const [x, y] = line.label;
        return <g key={key} className={`fit-line${active === key ? " is-active" : ""}`}>
          <line x1={line.from[0]} y1={line.from[1]} x2={line.to[0]} y2={line.to[1]} />
          <circle cx={line.from[0]} cy={line.from[1]} r="2" /><circle cx={line.to[0]} cy={line.to[1]} r="2" />
          <text x={x} y={y} textAnchor="middle" transform={line.rotate ? `rotate(${line.rotate} ${x} ${y})` : undefined}>
            {key === "Sleeve length" ? "Sleeve" : key} <tspan className="val">{values[key] || "–"}</tspan>
          </text>
        </g>;
      })}
    </g>
  </svg>;
}

export function SizeGuide({ styleId, productName, availableSizes, selectedSize, view, onView, onClose, onSelect }: {
  styleId: string; productName: string; availableSizes: string[]; selectedSize?: string;
  view: FitView | null; onView: (view: FitView) => void; onClose: () => void; onSelect: (size: string) => void;
}) {
  const guide = sizeGuides[styleId];
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const open = view !== null;
  const [unit, setUnit] = useState<"cm" | "in">("cm");
  const [measurements, setMeasurements] = useState<Measurements>({});
  const [drafts, setDrafts] = useState<Partial<Record<Measurement, string>>>({});
  const [fit, setFit] = useState<Fit>("same");
  const [remember, setRemember] = useState(false);
  const [focused, setFocused] = useState<Measurement>();
  const [chartSize, setChartSize] = useState<string>();
  const storageKey = `wo1-fit-v1-${styleId}`;

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
      if (saved && typeof saved.measurements === "object" && saved.measurements !== null &&
          Object.values(saved.measurements).every(value => typeof value === "number" && Number.isFinite(value) && value > 0 && value < 300) &&
          ["closer", "same", "roomier"].includes(saved.fit)) {
        setMeasurements(saved.measurements);
        setDrafts(Object.fromEntries(Object.entries(saved.measurements).map(([key, value]) => [key, String(value)])));
        setFit(saved.fit); setRemember(true);
      }
    } catch { /* The guide also works when storage is unavailable. */ }
  }, [storageKey]);

  useEffect(() => {
    const el = dialog.current;
    if (!el || !open) return;
    el.showModal();
    heading.current?.focus({ preventScroll: true });
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = overflow; el.close(); };
  }, [open]);

  const result = guide ? matchSize(guide, measurements, fit) : null;
  const complete = guide ? guide.compare.every(key => Number.isFinite(measurements[key])) : false;

  // Show the shopper's chosen size first, then their match, then M or the middle of the range.
  useEffect(() => {
    if (!open || !guide) return;
    setChartSize(current => current && guide.sizes.includes(current) ? current
      : selectedSize && guide.sizes.includes(selectedSize) ? selectedSize
      : result?.size ?? (guide.sizes.includes("M") ? "M" : guide.sizes[Math.floor((guide.sizes.length - 1) / 2)]));
  // Runs only when the drawer opens; later picks inside the drawer are the shopper's own.
  }, [open]);

  useEffect(() => {
    if (!remember) return;
    try { localStorage.setItem(storageKey, JSON.stringify({ measurements, fit })); } catch { /* Remembering is optional. */ }
  }, [remember, measurements, fit, storageKey]);

  if (!guide) return null;
  const shownSize = chartSize && guide.sizes.includes(chartSize) ? chartSize : guide.sizes[0];
  const sizeIndex = guide.sizes.indexOf(shownSize);
  const keys = Object.keys(guide.measurements) as Measurement[];
  const display = (value: number) => String(Number(fromCm(value, unit).toFixed(1)));
  const inStock = (size: string) => availableSizes.some(option => option.toUpperCase() === size.toUpperCase());
  const unitName = unit === "cm" ? "centimetres" : "inches";
  const shape = guide.shape === "bottom" ? "pair of shorts or trousers" : "top";
  const instruction = (key: Measurement) => key === "Length" && guide.shape === "bottom"
    ? "From the top of the waistband to the hem, not the inseam." : instructions[key];
  const changeUnit = (next: "cm" | "in") => {
    if (next === unit) return;
    setDrafts(Object.fromEntries(Object.entries(measurements).map(([key, value]) =>
      [key, value === undefined ? "" : String(Number(fromCm(value, next).toFixed(1)))])));
    setUnit(next);
  };
  const forget = () => { try { localStorage.removeItem(storageKey); } catch { /* Nothing to forget. */ } };
  const ctaSize = view === "chart" ? shownSize : result?.size;
  const cta = !availableSizes.length ? { label: "Done", action: onClose }
    : !ctaSize ? { label: complete ? "No close match" : "Enter your measurements" }
    : inStock(ctaSize) ? { label: `Select size ${ctaSize}`, action: () => { onSelect(ctaSize); onClose(); } }
    : { label: `${ctaSize} isn’t available in this colour` };

  return <dialog ref={dialog} className="fit-drawer" aria-labelledby={`${id}-title`} onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => {
    if (event.target !== event.currentTarget) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose();
  }}>
    <header className="fit-head">
      <div><p className="fit-kicker">The fit guide</p><h2 id={`${id}-title`} ref={heading} tabIndex={-1}>{productName.replace(/^won of one\s+/i, "")}</h2></div>
      <button type="button" className="fit-close" aria-label="Close fit guide" onClick={onClose}><X size={18} strokeWidth={1.6} /></button>
    </header>
    <div className="fit-bar">
      <div className="fit-tabs" role="tablist" aria-label="Fit guide">
        {(["chart", "finder"] as const).map(value => <button type="button" role="tab" key={value} id={`${id}-${value}`} aria-selected={view === value} aria-controls={`${id}-panel`} onClick={() => onView(value)}>{value === "chart" ? "Size chart" : "Find my size"}</button>)}
      </div>
      <div className="fit-units" role="group" aria-label="Units">{(["cm", "in"] as const).map(value => <button type="button" key={value} aria-pressed={unit === value} onClick={() => changeUnit(value)}>{value}</button>)}</div>
    </div>

    <div className="fit-scroll" id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${view ?? "chart"}`}>
      {view === "finder" ? <>
        <p className="fit-intro">Measure a {shape} you already love wearing. Lay it flat and keep the tape straight, without stretching.</p>
        <figure className="fit-figure">
          <FitDiagram shape={guide.shape} keys={guide.compare} active={focused} values={Object.fromEntries(guide.compare.map(key => [key, drafts[key] ?? ""]))} />
          <figcaption><span>Your garment, laid flat</span><span>{unit}</span></figcaption>
        </figure>
        <div className="fit-fields">{guide.compare.map(key => <label key={key} className="fit-field" htmlFor={`${id}-${key}`}>
          <span>{key}</span>
          <span className="fit-input"><input id={`${id}-${key}`} type="number" inputMode="decimal" min="0.1" max={unit === "cm" ? 300 : 118} step="any" placeholder="0" aria-describedby={`${id}-${key}-help`} value={drafts[key] ?? ""}
            onFocus={() => setFocused(key)} onBlur={() => setFocused(undefined)}
            onChange={event => {
              const value = event.target.value;
              const number = Number(value);
              setDrafts(current => ({ ...current, [key]: value }));
              setMeasurements(current => ({ ...current, [key]: value === "" || !(number > 0) ? undefined : toCm(number, unit) }));
            }} /><span>{unit}</span></span>
          <small id={`${id}-${key}-help`}>{instruction(key)}</small>
        </label>)}</div>
        <fieldset className="fit-pref">
          <legend>How do you want it to fit, compared with yours?</legend>
          <div className="fit-segment">{fitOptions.map(option => <button type="button" key={option.value} aria-pressed={fit === option.value} onClick={() => setFit(option.value)}>{option.label}</button>)}</div>
        </fieldset>
        <div className="fit-result" aria-live="polite">
          {!complete ? <p className="fit-empty">Add {guide.compare.length === 2 ? "both" : `all ${guide.compare.length}`} measurements and your size appears here.</p>
            : result ? <>
              <div className="fit-result-head">
                <span className="fit-result-size">{result.size}</span>
                <p>{result.between ? "You’re between sizes." : "Your best match."}<small>{result.between ? `Compare ${result.size} with the size next to it in the chart.` : fit === "same" ? "Closest to the garment you measured." : `${result.baseline} is closest; we went one size ${fit === "closer" ? "down" : "up"}.`}</small></p>
              </div>
              <dl className="fit-compare">{guide.compare.map(key => {
                // Say how this size differs from their garment in words; under half a centimetre reads as the same.
                const difference = guide.measurements[key]![result.index] - measurements[key]!;
                const lengthwise = key === "Length" || key === "Sleeve length";
                const word = difference > 0 ? lengthwise ? "longer" : "wider" : lengthwise ? "shorter" : "narrower";
                const amount = display(Math.abs(difference));
                const unitWord = unit === "cm" ? "cm" : amount === "1" ? "inch" : "inches";
                return <div key={key}><dt>{key}</dt><dd>{Math.abs(difference) < .5 ? "Same" : `${amount} ${unitWord} ${word}`}</dd></div>;
              })}</dl>
            </> : <p className="fit-empty">Those measurements don’t sit close to any size in this style. Check them against the <button type="button" className="fit-inline" onClick={() => onView("chart")}>size chart</button>.</p>}
        </div>
        <label className="fit-remember"><input type="checkbox" checked={remember} onChange={event => { setRemember(event.target.checked); if (!event.target.checked) forget(); }} />
          <span>Remember these measurements on this device</span></label>
      </> : <>
        <div className="fit-sizes" role="group" aria-label="Show measurements for size">
          {guide.sizes.map(size => <button type="button" key={size} aria-pressed={size === shownSize} data-match={size === result?.size} onClick={() => setChartSize(size)}>
            {size}{size === result?.size && <span className="fit-sr-only"> (your match)</span>}
          </button>)}
        </div>
        <figure className="fit-figure">
          <FitDiagram shape={guide.shape} keys={keys} values={Object.fromEntries(keys.map(key => [key, display(guide.measurements[key]![sizeIndex])]))} />
          <figcaption><span>Size {shownSize}, measured flat</span><span>{unit}</span></figcaption>
        </figure>
        <div className="fit-table-wrap" tabIndex={0} role="region" aria-label="All sizes. Scroll sideways for every measurement.">
          <table className="fit-table">
            <caption className="fit-sr-only">{productName} garment measurements in {unitName}</caption>
            <thead><tr><th scope="col">Size</th>{keys.map(key => <th scope="col" key={key}>{key}</th>)}</tr></thead>
            <tbody>{guide.sizes.map((size, index) => <tr key={size} className={size === shownSize ? "is-chosen" : undefined} onClick={() => setChartSize(size)}>
              <th scope="row">{size}{size === result?.size && <i className="fit-match-dot" title="Your match" />}</th>
              {keys.map(key => <td key={key}>{display(guide.measurements[key]![index])}</td>)}
            </tr>)}</tbody>
          </table>
        </div>
        <p className="fit-note">Garment measurements, taken flat in {unitName}. Each piece can vary by 1–3 cm. Size labels are specific to this style.</p>
        <details className="fit-howto">
          <summary>How we measure</summary>
          <dl>{keys.map(key => <div key={key}><dt>{key}</dt><dd>{instruction(key)}</dd></div>)}</dl>
        </details>
        <button type="button" className="fit-finder-cta" onClick={() => onView("finder")}>
          <span>Not sure which size?</span><span>Compare with a {shape} you own →</span>
        </button>
      </>}
    </div>

    <footer className="fit-foot">
      <button type="button" className="fit-cta" disabled={!cta.action} onClick={cta.action}>{cta.label}</button>
    </footer>
  </dialog>;
}
