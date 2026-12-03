"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { railSelection } from "./rail-selection";
import { useStorePreferences } from "./StorePreferences";
import { prefersReducedMotion, scrollBehavior } from "./motion";
import { GarmentRotation } from "./GarmentRotation";
import { hangerClips } from "./hanger-clips";
import { useListed } from "./listing";

// Each garment hangs once. When the rack is wider than the screen it can be dragged or swiped along.
const railHangers = railSelection.filter(item => hangerClips[item.variant.sku]);

// Garments either side of the turned one slide along the bar to make room for its full width,
// bunching up slightly with distance like clothes pushed apart on a real rack.
function railPart(offset: number) {
  if (!offset) return 0;
  return Math.sign(offset) * Math.max(.45, 1 - (Math.abs(offset) - 1) * .1);
}

export function HangerRail() {
  const [, setPreferences] = useStorePreferences();
  const listed = useListed();
  const hangers = useMemo(() => railHangers.filter(item => listed(item.product)).map((item, key) => ({ ...item, key })), [listed]);
  const [active, setActive] = useState<number | null>(null);
  const [opening, setOpening] = useState<number | null>(null);
  const [touch, setTouch] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const productLink = useRef<HTMLAnchorElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  // Last mouse position over the rail. Scrolling slides a different garment under a still mouse, so hover only
  // turns a garment when the mouse itself has moved.
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const drag = useRef<{ id: number; x: number; scroll: number; moved: boolean; lastX: number; lastT: number; velocity: number } | null>(null);
  const glide = useRef(0);
  const justDragged = useRef(false);
  const shown = active == null ? null : hangers[active];

  // Start with the middle of the rack in view when it is wider than the screen.
  useLayoutEffect(() => {
    const container = viewport.current;
    if (container) container.scrollLeft = (container.scrollWidth - container.clientWidth) / 2;
  }, []);

  useEffect(() => {
    setTouch(matchMedia("(hover: none)").matches);
    return () => cancelAnimationFrame(glide.current);
  }, []);

  function centre(key: number, behavior: ScrollBehavior = scrollBehavior()) {
    const button = buttons.current[key], container = viewport.current;
    if (!button || !container) return;
    const bounds = button.getBoundingClientRect(), frame = container.getBoundingClientRect();
    container.scrollTo({ left: container.scrollLeft + bounds.left - frame.left - (frame.width - bounds.width) / 2, behavior });
  }

  function open(key: number) {
    const hanger = hangers[key];
    setActive(key);
    setOpening(key);
    centre(key);
    setPreferences(state => ({ ...state, [hanger.product.id]: hanger.variantIndex }));
    // Let the garment finish turning to face the shopper before the product page takes over.
    window.setTimeout(() => productLink.current?.click(), prefersReducedMotion() ? 0 : 650);
  }

  function choose(key: number, focus = false) {
    setActive(key);
    centre(key);
    if (focus) buttons.current[key]?.focus({ preventScroll: true });
  }

  return <section id="on-the-rail" className="clothing-rail shoot-rail" aria-labelledby="hanger-rail-title" data-opening={opening != null} data-turned={active != null}>
    <div className="rail-heading">
      <div><h2 id="hanger-rail-title">On the rail</h2><p className="rail-summary">Court essentials. Everyday layers.</p></div>
      <nav aria-label="Shop collections"><Link href="/men">Men</Link><Link href="/women">Women</Link></nav>
    </div>
    <div className="rail-viewport" ref={viewport}
      onPointerDown={event => {
        if (event.pointerType === "touch" || event.button !== 0) return;
        cancelAnimationFrame(glide.current);
        drag.current = { id: event.pointerId, x: event.clientX, scroll: event.currentTarget.scrollLeft, moved: false, lastX: event.clientX, lastT: event.timeStamp, velocity: 0 };
      }}
      onPointerMove={event => {
        const moved = !pointer.current || pointer.current.x !== event.clientX || pointer.current.y !== event.clientY;
        pointer.current = { x: event.clientX, y: event.clientY };
        const state = drag.current;
        if (!state || state.id !== event.pointerId || !moved) return;
        const distance = event.clientX - state.x;
        if (!state.moved && Math.abs(distance) < 6) return;
        if (!state.moved) {
          state.moved = true;
          event.currentTarget.setPointerCapture(event.pointerId);
          event.currentTarget.dataset.dragging = "true";
          setActive(null);
        }
        const elapsed = Math.max(1, event.timeStamp - state.lastT);
        state.velocity = state.velocity * .6 + (event.clientX - state.lastX) / elapsed * .4;
        state.lastX = event.clientX; state.lastT = event.timeStamp;
        event.currentTarget.scrollLeft = state.scroll - distance;
      }}
      onPointerUp={event => {
        const state = drag.current, container = event.currentTarget;
        drag.current = null;
        container.dataset.dragging = "false";
        if (!state?.moved) return;
        justDragged.current = true;
        window.setTimeout(() => { justDragged.current = false; }, 0);
        if (prefersReducedMotion()) return;
        // Let the rack coast to a stop after a flick.
        let velocity = state.velocity * 16;
        const coast = () => {
          if (Math.abs(velocity) < .4) return;
          container.scrollLeft -= velocity;
          velocity *= .94;
          glide.current = requestAnimationFrame(coast);
        };
        glide.current = requestAnimationFrame(coast);
      }}
      onPointerCancel={event => { drag.current = null; event.currentTarget.dataset.dragging = "false"; }}
      onPointerLeave={() => { pointer.current = null; if (opening == null && !drag.current) setActive(null); }}>
      <div className="shoot-rail-track">
        <div className="clothes-bar" aria-hidden="true" />
        {hangers.map(hanger => {
          const { product: item, variant: colour, key } = hanger;
          const chosen = active === key;
          return <button key={item.id + colour.sku} data-product={item.id} ref={element => { buttons.current[key] = element; }}
            className="shoot-rail-item" data-video="true" aria-pressed={chosen}
            aria-label={`${item.name}, ${colour.name}`}
            tabIndex={(active ?? 0) === key ? 0 : -1}
            onClick={() => {
              if (justDragged.current || opening != null) return;
              // Touch has no hover: the first tap turns a garment, the second opens it.
              if (touch && !chosen) { setActive(key); return; }
              open(key);
            }}
            onPointerMove={event => {
              const last = pointer.current;
              if (event.pointerType !== "mouse" || chosen || drag.current?.moved || opening != null || (last && last.x === event.clientX && last.y === event.clientY)) return;
              setActive(key);
            }}
            onFocus={event => { if (opening == null && !chosen && event.currentTarget.matches(":focus-visible")) choose(key); }}
            onKeyDown={event => {
              if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
              event.preventDefault();
              const count = hangers.length;
              choose(event.key === "Home" ? 0 : event.key === "End" ? count - 1 : (key + (event.key === "ArrowRight" ? 1 : -1) + count) % count, true);
            }}
            style={{ "--rail-part": active == null ? 0 : railPart(key - active) } as CSSProperties}>
            <GarmentRotation clip={hangerClips[colour.sku]} view={chosen ? "front" : "side"} moving />
          </button>;
        })}
      </div>
    </div>
    <div className="rail-caption" aria-live="polite">
      {shown ? <p>{shown.product.name}<span>{shown.variant.name} · {touch ? "Tap again to explore" : "Click to explore"}</span></p>
        : <p className="rail-hint">{touch ? "Swipe the rail · Tap to turn" : "Drag the rail · Hover to turn · Click to explore"}</p>}
      {shown && <Link ref={productLink} data-rail-product className="rail-open" href={`/product/${shown.department}/${shown.product.id}`}
        onClick={() => setPreferences(state => ({ ...state, [shown.product.id]: shown.variantIndex }))}>View product</Link>}
    </div>
  </section>;
}
