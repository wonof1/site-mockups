"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, Ruler, X } from "lucide-react";
import { fromCm, matchSize, sizeGuides, toCm, type Fit, type Measurement, type Measurements } from "./size-guides";

const instructions: Record<Measurement, string> = {
  Chest: "Measure straight across, just below the armholes.",
  Bust: "Measure straight across the fullest part of the top.",
  Underbust: "Measure straight across the band below the bust.",
  Waist: "Measure across the waistband, without stretching it.",
  Hip: "Measure straight across the widest part of the hips.",
  Length: "Measure from the highest shoulder point to the hem.",
  Shoulder: "Measure across the back, from one shoulder seam to the other.",
  "Sleeve length": "Measure from the sleeve’s shoulder seam to the cuff.",
};
const fitLabels = { closer: "A little closer", same: "Just like this", roomier: "A little roomier" };

function GarmentDiagram({ shape }: { shape: "top" | "bottom" | "tank" }) {
  return <svg className="fit-diagram" viewBox="0 0 240 200" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
      {shape === "bottom" ? <><path d="M67 30H173L183 175H132L120 79L108 175H57Z" /><path d="M67 42H173M120 42V79" /></>
        : shape === "tank" ? <><path d="M77 25H95Q120 75 145 25H163L158 73L173 170H67L82 73Z" /><path d="M68 154H172" /></>
        : <><path d="M87 27Q120 48 153 27L201 58L178 96L158 82V175H82V82L62 96L39 58Z" /><path d="M87 27Q120 66 153 27M84 165H156" /></>}
    </g>
    <g stroke="#8c9a88" strokeWidth="1" strokeDasharray="3 3">
      <path d={shape === "bottom" ? "M67 35H173" : "M82 86H158"} />
      <path d="M215 30V175" />
      {shape === "bottom" && <path d="M64 70H176" />}
      {shape === "tank" && <path d="M76 115H164" />}
    </g>
    <g fill="currentColor" fontSize="10" fontFamily="inherit" textAnchor="middle">
      <text x="120" y={shape === "bottom" ? 25 : 78}>A</text><text x="226" y="108">{shape === "top" ? "B" : "C"}</text>
      {shape !== "top" && <text x="120" y={shape === "bottom" ? 64 : 108}>B</text>}
    </g>
  </svg>;
}

export function SizeGuide({ styleId, productName, availableSizes, onSelect }: {
  styleId: string; productName: string; availableSizes: string[]; onSelect: (size: string) => void;
}) {
  const guide = sizeGuides[styleId];
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"finder" | "chart">("finder");
  const [step, setStep] = useState(0);
  const [unit, setUnit] = useState<"cm" | "in">("cm");
  const [measurements, setMeasurements] = useState<Measurements>({});
  const [drafts, setDrafts] = useState<Partial<Record<Measurement, string>>>({});
  const [fit, setFit] = useState<Fit>("same");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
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
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = overflow; el.close(); };
  }, [open]);

  useEffect(() => {
    if (open) { heading.current?.focus({ preventScroll: true }); dialog.current?.scrollTo(0, 0); }
  }, [open, step, view]);

  if (!guide) return null;
  const result = matchSize(guide, measurements, fit);
  const resultReady = step === 2;
  const activeSize = resultReady ? result?.size : undefined;
  const available = !!activeSize && availableSizes.some(size => size.toUpperCase() === activeSize.toUpperCase());
  const display = (value: number) => Number(fromCm(value, unit).toFixed(1));
  const changeUnit = (next: "cm" | "in") => {
    if (next === unit) return;
    setDrafts(Object.fromEntries(Object.entries(measurements).map(([key, value]) =>
      [key, value === undefined ? "" : String(Number(fromCm(value, next).toFixed(2)))])));
    setUnit(next);
  };
  const instruction = (key: Measurement) => key === "Length" && guide.shape === "bottom"
    ? "Measure from the top of the waistband to the hem. This is the full length, not the inseam."
    : instructions[key];
  const show = (nextView: "finder" | "chart") => { setView(nextView); setOpen(true); };
  const save = () => {
    try {
      if (remember) localStorage.setItem(storageKey, JSON.stringify({ measurements, fit }));
      else localStorage.removeItem(storageKey);
    } catch { /* Optional remembering must never block the fit result. */ }
  };

  return <>
    <div className="fit-entry">
      <button type="button" className="fit-launch" onClick={() => show("finder")} aria-haspopup="dialog">
        <Ruler size={19} strokeWidth={1.4} /><span>Find your fit<small>A few measurements. A closer match.</small></span>
      </button>
      <button type="button" className="fit-chart-link" onClick={() => show("chart")} aria-haspopup="dialog">Size chart</button>
    </div>
    <dialog ref={dialog} className="fit-drawer" aria-labelledby={`${id}-title`} onCancel={() => setOpen(false)} onClick={event => {
      if (event.target !== event.currentTarget) return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) setOpen(false);
    }}>
      <header className="fit-header"><span>WON OF ONE <i>/</i> THE FIT GUIDE</span><button type="button" aria-label="Close size guide" onClick={() => setOpen(false)}><X size={21} strokeWidth={1.4} /></button></header>
      <div className="fit-product"><span>Made for your kind of movement.</span><p>{productName}</p></div>
      <div className="fit-nav" role="group" aria-label="Size guide view">
        <button type="button" aria-pressed={view === "finder"} onClick={() => setView("finder")}>Find your fit</button>
        <button type="button" aria-pressed={view === "chart"} onClick={() => setView("chart")}>Size chart</button>
      </div>
      <div className="fit-body">
        <div className="fit-toolbar"><span>{view === "chart" ? "GARMENT MEASUREMENTS" : `0${step + 1} / 03`}</span><div className="fit-units" role="group" aria-label="Measurement units">{(["cm", "in"] as const).map(value => <button type="button" key={value} aria-pressed={unit === value} onClick={() => changeUnit(value)}>{value}</button>)}</div></div>
        {view === "chart" ? <>
          <h2 id={`${id}-title`} ref={heading} tabIndex={-1}>The details of a good fit.</h2>
          <p className="fit-intro">Measured flat, in {unit === "cm" ? "centimetres" : "inches"}. These are garment dimensions, not body measurements.</p>
          <div className="fit-table-wrap" tabIndex={0} role="region" aria-label="Garment size chart, scroll horizontally for all measurements">
            <table className="fit-table"><caption className="fit-sr-only">{productName} — garment measurements in {unit === "cm" ? "centimetres" : "inches"}</caption><thead><tr><th scope="col">Size</th>{Object.keys(guide.measurements).map(key => <th scope="col" key={key}>{key}<small>{unit}</small></th>)}</tr></thead>
              <tbody>{guide.sizes.map((size, index) => <tr key={size} className={size === activeSize ? "is-match" : undefined}><th scope="row">{size}{size === activeSize && <span className="fit-sr-only"> — your closest match</span>}</th>{Object.entries(guide.measurements).map(([key, values]) => <td key={key}>{display(values[index])}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <p className="fit-note">Measurements may vary by 1–3 cm (0.4–1.2 in). Size labels are specific to this style; the chart does not indicate stock availability.</p>
          <details className="fit-measuring" open><summary>How to measure</summary><GarmentDiagram shape={guide.shape} /><p className="fit-note">Lay a similar garment flat, smooth it gently and measure without stretching. Widths are edge to edge, not around the body.</p><ol>{guide.compare.map((key, index) => <li key={key}><span>{String.fromCharCode(65 + index)}</span><div><strong>{key}</strong><p>{instruction(key)}</p></div></li>)}</ol></details>
          <button type="button" className="fit-primary" onClick={() => { setStep(0); setView("finder"); }}>Find my closest size </button>
        </> : step === 0 ? <form onSubmit={event => {
          event.preventDefault();
          if (guide.compare.some(key => !Number.isFinite(measurements[key]) || measurements[key]! <= 0 || measurements[key]! > 300)) { setError("Enter each measurement to continue."); return; }
          setError(""); setStep(1);
        }}>
          <h2 id={`${id}-title`} ref={heading} tabIndex={-1}>Start with a favourite.</h2>
          <p className="fit-intro">Take a {guide.shape === "bottom" ? "pair with a similar cut and stretch" : "top with a similar cut and stretch"} that fits you well. Lay it flat and measure without stretching.</p>
          <div className="fit-measure-visual"><GarmentDiagram shape={guide.shape} /><span>Measure the garment.<br />Keep the tape flat.</span></div>
          <div className="fit-fields">{guide.compare.map((key, index) => <label key={key} htmlFor={`${id}-${key}`}><span><b>{String.fromCharCode(65 + index)}</b>{key}</span><div className="fit-input"><input id={`${id}-${key}`} type="number" inputMode="decimal" min="0.1" max={unit === "cm" ? 300 : 118.1} step="any" required aria-describedby={`${id}-${key}-help`} value={drafts[key] ?? ""} onChange={event => {
            const value = event.target.value;
            setDrafts(current => ({ ...current, [key]: value }));
            setMeasurements(current => ({ ...current, [key]: value === "" ? undefined : toCm(Number(value), unit) }));
          }} /><span>{unit}</span></div><small id={`${id}-${key}-help`}>{instruction(key)}</small></label>)}</div>
          {error && <p className="fit-error" role="alert">{error}</p>}
          <button className="fit-primary" type="submit">Next: your fit </button>
          <p className="fit-note fit-private">Your measurements stay in this browser.</p>
        </form> : step === 1 ? <>
          <h2 id={`${id}-title`} ref={heading} tabIndex={-1}>How do you like it?</h2>
          <p className="fit-intro">Compared with the garment you just measured.</p>
          <div className="fit-choices" role="group" aria-label="Preferred fit">{(["closer", "same", "roomier"] as const).map(value => <button type="button" key={value} aria-pressed={fit === value} onClick={() => setFit(value)}><span className={`fit-outline fit-outline-${value}`} aria-hidden="true" /><span><strong>{fitLabels[value]}</strong><small>{value === "same" ? "The nearest measurements to your favourite." : value === "closer" ? "One size below the closest match." : "One size above the closest match."}</small></span><span className="fit-radio">{fit === value && <Check size={12} />}</span></button>)}</div>
          <label className="fit-remember"><input type="checkbox" checked={remember} onChange={event => { setRemember(event.target.checked); if (!event.target.checked) { try { localStorage.removeItem(storageKey); } catch {} } }} /><span>Remember my measurements for this style<small>Saved only on this device. Uncheck to forget.</small></span></label>
          <button type="button" className="fit-primary" onClick={() => { save(); setStep(2); }}>Show my match </button>
          <button type="button" className="fit-back" onClick={() => setStep(0)}> Edit measurements</button>
        </> : <>
          <h2 id={`${id}-title`} ref={heading} tabIndex={-1}>{result ? "Your closest match." : "Let’s check the chart."}</h2>
          {result ? <>
            <div className="fit-result"><span>SIZE</span><strong>{result.size}</strong><p>{fitLabels[fit]}</p></div>
            <p className="fit-intro">{result.between ? "Your measurements sit between two sizes. Compare the neighbouring row before choosing." : fit === "same" ? "This is the closest match to the garment you measured." : `Your closest measurement match is ${result.baseline}. We’ve moved one size ${fit === "closer" ? "down" : "up"} for your preferred fit.`}</p>
            <dl className="fit-comparison"><div><dt>Measurement</dt><dd>Your garment / Size {result.size}</dd></div>{guide.compare.map(key => <div key={key}><dt>{key}</dt><dd>{display(measurements[key]!)} / {display(guide.measurements[key]![result.index])} {unit}</dd></div>)}</dl>
            <p className="fit-note">A garment comparison, not a guarantee of fit. Fabric, stretch and cut can change how it feels. Allow for the 1–3 cm manufacturing variation.</p>
            {available ? <button type="button" className="fit-primary" onClick={() => { onSelect(result.size); setOpen(false); }}>Select size {result.size} <Check size={17} /></button> : <p className="fit-stock">Size {result.size} isn’t currently available to buy in this colour.</p>}
          </> : <div className="fit-no-match"><Ruler size={32} strokeWidth={1} /><p>Your measurements or preferred fit fall outside a close match for this style. Check the chart and compare a garment with a similar cut and stretch.</p></div>}
          <button type="button" className="fit-secondary" onClick={() => setView("chart")}>Compare the full size chart </button>
          <button type="button" className="fit-back" onClick={() => setStep(0)}> Start again</button>
        </>}
      </div>
    </dialog>
  </>;
}
