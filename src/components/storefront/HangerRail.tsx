"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { railSelection } from "./rail-selection";
import { useStorePreferences } from "./StorePreferences";
import { scrollBehavior } from "./motion";
import { GarmentRotation } from "./GarmentRotation";
import { hangerClips } from "./hanger-clips";

// Shape and timber finish follow the wooden hangers in the DSF6488 shoot.
function Hanger({ bottoms = false }: { bottoms?: boolean }) {
  return <svg className="shoot-hanger" viewBox="0 0 280 74" fill="none" aria-hidden="true">
    <path d="M140 28V17c0-5 10-5 10-11 0-7-13-7-13 0" stroke="currentColor" strokeWidth="1.8" />
    {bottoms ? <>
      <path d="M140 26v17" stroke="currentColor" strokeWidth="1.8" />
      <rect x="64" y="40" width="152" height="8" rx="3" fill="#ab8c66" stroke="#806748" />
      <path d="M76 44v18M204 44v18" stroke="#62655e" strokeWidth="9" strokeLinecap="round" />
    </> : <>
      <path d="m140 25-68 30c-5 3-3 7 2 7h132c5 0 7-4 2-7L140 25Z" fill="#ab8c66" stroke="#806748" strokeWidth="1.4" />
      <path d="m86 54 54-24 54 24" stroke="#d4bb99" strokeWidth="2" />
    </>}
  </svg>;
}

// Hangers either side of the selected one slide along the bar to make room, like pushing clothes apart on a rack.
// Values are a percentage of the hanger's own width; the push fades out with distance.
const partByDistance = [0, 22, 13, 7, 3];
function railPart(offset: number) {
  return Math.sign(offset) * (partByDistance[Math.abs(offset)] ?? 0);
}

export function HangerRail() {
  const [preferences, setPreferences] = useStorePreferences();
  const active = Math.min(Math.max(preferences.homeHangerRail ?? 0, 0), railSelection.length - 1);
  const [back, setBack] = useState(false);
  const [moving, setMoving] = useState(true);
  const viewport = useRef<HTMLDivElement>(null);
  const productLink = useRef<HTMLAnchorElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const { product, variant, variantIndex, department, back: backPhoto } = railSelection[active];
  const activeClip = hangerClips[variant.sku];
  const hasBack = activeClip ? activeClip.backAvailable !== false : Boolean(backPhoto);
  const initialSelection = useRef(active);
  // Last pointer position over the rail. Scrolling can slide a different hanger under a still mouse and fire
  // pointer events at the same coordinates, so hover only selects when the mouse itself has moved.
  const pointer = useRef<{ x: number; y: number } | null>(null);

  useLayoutEffect(() => {
    const button = buttons.current[initialSelection.current];
    const container = viewport.current;
    if (!button || !container) return;
    const bounds = button.getBoundingClientRect();
    const frame = container.getBoundingClientRect();
    container.scrollLeft += bounds.left - frame.left - (frame.width - bounds.width) / 2;
  }, []);

  function select(index: number, focus = false, centre = true) {
    const next = (index + railSelection.length) % railSelection.length;
    setPreferences(state => ({ ...state, homeHangerRail: next }));
    setBack(false);
    const button = buttons.current[next];
    const container = viewport.current;
    if (button && container) {
      const bounds = button.getBoundingClientRect();
      const frame = container.getBoundingClientRect();
      if (centre) container.scrollTo({ left: container.scrollLeft + bounds.left - frame.left - (frame.width - bounds.width) / 2, behavior: scrollBehavior() });
      if (focus) button.focus({ preventScroll: true });
    }
  }

  return <section id="on-the-rail" className="clothing-rail shoot-rail" aria-labelledby="hanger-rail-title" data-moving={moving}>
    <div className="rail-heading">
      <div><h2 id="hanger-rail-title">On the rail</h2><p className="rail-summary">Court essentials. Everyday layers.</p></div>
      <nav aria-label="Shop collections"><Link href="/men">Men</Link><Link href="/women">Women</Link></nav>
    </div>
    <div className="rail-viewport" ref={viewport} onPointerMove={event => { pointer.current = { x: event.clientX, y: event.clientY }; }} onPointerLeave={() => { pointer.current = null; }}>
      <div className="shoot-rail-track">
        <div className="clothes-bar" aria-hidden="true" />
        {railSelection.map(({ product: item, variant: colour, front, back: reverse }, index) => {
          const chosen = active === index;
          const clip = hangerClips[colour.sku];
          const productViews = [front, ...(reverse ? [reverse] : [])];
          return <button key={colour.sku} ref={element => { buttons.current[index] = element; }}
            className="shoot-rail-item" data-video={Boolean(clip)} aria-label={chosen ? `Open ${item.name}, ${colour.name}` : `${item.name}, ${colour.name}`} aria-pressed={chosen}
            tabIndex={chosen ? 0 : -1}
            // The picked hanger opens its product; any other hanger is picked first (touch has no hover).
            // Going through the product link keeps its animated transition and saved colour.
            onClick={() => { if (chosen) productLink.current?.click(); else select(index); }}
            onPointerMove={event => {
              const last = pointer.current;
              if (event.pointerType !== "mouse" || chosen || (last && last.x === event.clientX && last.y === event.clientY)) return;
              select(index, false, false);
            }}
            onKeyDown={event => {
              if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
              event.preventDefault();
              select(event.key === "Home" ? 0 : event.key === "End" ? railSelection.length - 1 : index + (event.key === "ArrowRight" ? 1 : -1), true);
            }}
            style={{ "--hanger-angle": `${chosen ? back ? 180 : 0 : 38}deg`, "--sway-delay": `${index * -.9}s`, "--rail-part": `${railPart(index - active)}%` } as CSSProperties}>
            {clip ? <GarmentRotation clip={clip} view={chosen ? back ? "back" : "front" : "side"} moving={moving} /> : <span className="shoot-rail-sway"><span className="shoot-rail-turn">
              <Hanger bottoms={item.category === "Sweatpants" || item.category === "Leggings"} />
              {productViews.map((photo, side) => <span key={photo.src} className={`shoot-rail-face${side ? " shoot-rail-back" : ""}`}>
                <img src={photo.src} alt="" loading="lazy" decoding="async" draggable={false} />
              </span>)}
            </span></span>}
          </button>;
        })}
      </div>
    </div>
    <div className="rail-caption">
      <button className="rail-text-control" aria-label="Previous hanger" onClick={() => select(active - 1)}>Previous</button>
      <div className="rail-description">
        <p aria-live="polite">{product.name}<span>{variant.name} · {product.category}{hasBack ? ` · ${back ? "Back" : "Front"}` : ""}</span></p>
        <div className="rail-actions">
          {hasBack && <button onClick={() => setBack(value => !value)} aria-pressed={back}>{back ? "Show front" : "Show back"}</button>}
          <Link ref={productLink} data-rail-product href={`/product/${department}/${product.id}`} onClick={() => setPreferences(state => ({ ...state, [product.id]: variantIndex }))}>View product</Link>
        </div>
      </div>
      <button className="rail-text-control" aria-label="Next hanger" onClick={() => select(active + 1)}>Next</button>
    </div>
    <button className="rail-motion" aria-label={moving ? "Pause hanger movement" : "Resume hanger movement"} aria-pressed={!moving} onClick={() => setMoving(value => !value)}>{moving ? "Ⅱ" : "▷"}</button>
  </section>;
}
