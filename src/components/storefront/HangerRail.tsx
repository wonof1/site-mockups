"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { catalogue } from "./catalog";
import { useStorePreferences } from "./StorePreferences";
import { scrollBehavior } from "./motion";
import { GarmentRotation } from "./GarmentRotation";
import { hangerClips } from "./hanger-clips";

const tee = catalogue.find(product => product.styleId === "m01")!;

// Shape and timber finish follow the wooden hangers in the DSF6488 shoot.
function Hanger() {
  return <svg className="shoot-hanger" viewBox="0 0 280 74" fill="none" aria-hidden="true">
    <path d="M140 28V17c0-5 10-5 10-11 0-7-13-7-13 0" stroke="currentColor" strokeWidth="1.8" />
    <path d="m140 25-68 30c-5 3-3 7 2 7h132c5 0 7-4 2-7L140 25Z" fill="#ab8c66" stroke="#806748" strokeWidth="1.4" />
    <path d="m86 54 54-24 54 24" stroke="#d4bb99" strokeWidth="2" />
  </svg>;
}

export function HangerRail() {
  const [preferences, setPreferences] = useStorePreferences();
  const active = preferences.homeHangerRail ?? 0;
  const [back, setBack] = useState(false);
  const [moving, setMoving] = useState(true);
  const viewport = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const variant = tee.variants[active];
  const initialSelection = useRef(active);

  useLayoutEffect(() => {
    const button = buttons.current[initialSelection.current];
    const container = viewport.current;
    if (!button || !container) return;
    const bounds = button.getBoundingClientRect();
    const frame = container.getBoundingClientRect();
    container.scrollLeft += bounds.left - frame.left - (frame.width - bounds.width) / 2;
  }, []);

  function select(index: number, focus = false, centre = true) {
    const next = (index + tee.variants.length) % tee.variants.length;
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

  return <section className="clothing-rail shoot-rail" aria-labelledby="hanger-rail-title" data-moving={moving}>
    <div className="rail-heading">
      <div><h2 id="hanger-rail-title">On the rail</h2><p className="rail-summary">The athletic tee. Four colours, front to back.</p></div>
      <nav aria-label="Shop collections"><Link href="/men">Men</Link><Link href="/women">Women</Link></nav>
    </div>
    <div className="rail-viewport" ref={viewport}>
      <div className="shoot-rail-track">
        <div className="clothes-bar" aria-hidden="true" />
        {tee.variants.map((colour, index) => {
          const chosen = active === index;
          const clip = hangerClips[colour.sku];
          const productViews = colour.photos.filter(photo => photo.label.startsWith("Product ·"));
          return <button key={colour.sku} ref={element => { buttons.current[index] = element; }}
            className="shoot-rail-item" data-video={Boolean(clip)} aria-label={`${tee.name}, ${colour.name}`} aria-pressed={chosen}
            tabIndex={chosen ? 0 : -1} onClick={() => select(index)}
            onPointerEnter={event => { if (event.pointerType === "mouse" && !chosen) select(index, false, false); }}
            onKeyDown={event => {
              if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
              event.preventDefault();
              select(event.key === "Home" ? 0 : event.key === "End" ? tee.variants.length - 1 : index + (event.key === "ArrowRight" ? 1 : -1), true);
            }}
            style={{ "--hanger-angle": `${chosen ? back ? 180 : 0 : 38}deg`, "--sway-delay": `${index * -.9}s` } as CSSProperties}>
            {clip ? <GarmentRotation clip={clip} view={chosen ? back ? "back" : "front" : "side"} moving={moving} /> : <span className="shoot-rail-sway"><span className="shoot-rail-turn">
              <Hanger />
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
        <p aria-live="polite">{tee.name}<span>{variant.name} · {back ? "Back" : "Front"}</span></p>
        <div className="rail-actions">
          <button onClick={() => setBack(value => !value)} aria-pressed={back}>{back ? "Show front" : "Show back"}</button>
          <Link href={`/product/men/${tee.id}`} onClick={() => setPreferences(state => ({ ...state, [tee.id]: active }))}>View product</Link>
        </div>
        <small className="rail-preview-note">Animated product preview</small>
      </div>
      <button className="rail-text-control" aria-label="Next hanger" onClick={() => select(active + 1)}>Next</button>
    </div>
    <button className="rail-motion" aria-label={moving ? "Pause hanger movement" : "Resume hanger movement"} aria-pressed={!moving} onClick={() => setMoving(value => !value)}>{moving ? "Ⅱ" : "▷"}</button>
  </section>;
}
