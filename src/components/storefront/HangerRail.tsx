"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { railSelection } from "./rail-selection";
import { useStorePreferences } from "./StorePreferences";
import { prefersReducedMotion, scrollBehavior } from "./motion";
import { GarmentRotation } from "./GarmentRotation";
import { hangerClips } from "./hanger-clips";

// The rack repeats so it can be dragged endlessly. The middle copy is the real one for keyboards and screen
// readers; the others are decorative stock either side of it. Six copies cover screens up to 3.5 copies wide.
const COPIES = 6;
const PRIMARY = 2;
const lineup = railSelection.filter(item => hangerClips[item.variant.sku]);
const hangers = Array.from({ length: COPIES }, (_, copy) => lineup.map((item, index) => ({ ...item, copy, index, key: copy * lineup.length + index }))).flat();

// Garments either side of the turned one slide along the bar to make room for its full width,
// bunching up slightly with distance like clothes pushed apart on a real rack.
function railPart(offset: number) {
  if (!offset) return 0;
  return Math.sign(offset) * Math.max(.45, 1 - (Math.abs(offset) - 1) * .1);
}

export function HangerRail() {
  const [, setPreferences] = useStorePreferences();
  const [active, setActive] = useState<number | null>(null);
  const [opening, setOpening] = useState<number | null>(null);
  const [touch, setTouch] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const productLink = useRef<HTMLAnchorElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const copyWidth = useRef(0);
  // Last mouse position over the rail. Scrolling slides a different garment under a still mouse, so hover only
  // turns a garment when the mouse itself has moved.
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const drag = useRef<{ id: number; x: number; scroll: number; moved: boolean; lastX: number; lastT: number; velocity: number } | null>(null);
  const glide = useRef(0);
  const justDragged = useRef(false);
  const shown = active == null ? null : hangers[active];

  // Start on the real copy, and keep its length measured as the rail resizes.
  useLayoutEffect(() => {
    const container = viewport.current;
    if (!container) return;
    const measure = () => {
      const first = buttons.current[0], next = buttons.current[lineup.length];
      if (!first || !next) return;
      const previous = copyWidth.current;
      copyWidth.current = next.offsetLeft - first.offsetLeft;
      if (!previous) container.scrollLeft = copyWidth.current * PRIMARY;
      else container.scrollLeft = container.scrollLeft / previous * copyWidth.current;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setTouch(matchMedia("(hover: none)").matches);
    return () => cancelAnimationFrame(glide.current);
  }, []);

  // Wrap by one copy whenever the shopper nears either end, so the rack never runs out.
  function wrap() {
    const container = viewport.current, width = copyWidth.current;
    if (!container || !width) return;
    let shift = 0;
    if (container.scrollLeft < width * (PRIMARY - .5)) shift = width;
    else if (container.scrollLeft > width * (PRIMARY + .5)) shift = -width;
    if (!shift) return;
    container.scrollLeft += shift;
    if (drag.current) drag.current.scroll += shift;
    // Keep the same garment turned when the rack jumps to the matching copy.
    setActive(current => current == null ? null : (current + Math.sign(shift) * lineup.length + hangers.length) % hangers.length);
  }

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
    const target = hangers[key].copy === PRIMARY ? key : PRIMARY * lineup.length + hangers[key].index;
    setActive(target);
    centre(target);
    if (focus) buttons.current[target]?.focus({ preventScroll: true });
  }

  return <section id="on-the-rail" className="clothing-rail shoot-rail" aria-labelledby="hanger-rail-title" data-opening={opening != null} data-turned={active != null}>
    <div className="rail-heading">
      <div><h2 id="hanger-rail-title">On the rail</h2><p className="rail-summary">Court essentials. Everyday layers.</p></div>
      <nav aria-label="Shop collections"><Link href="/men">Men</Link><Link href="/women">Women</Link></nav>
    </div>
    <div className="rail-viewport" ref={viewport}
      onScroll={wrap}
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
          const { product: item, variant: colour, key, copy } = hanger;
          const chosen = active === key;
          const primary = copy === PRIMARY;
          return <button key={key} ref={element => { buttons.current[key] = element; }}
            className="shoot-rail-item" data-video="true" aria-pressed={chosen} aria-hidden={primary ? undefined : true}
            aria-label={`${item.name}, ${colour.name}`}
            tabIndex={primary && (active == null ? hanger.index === 0 : hangers[active].index === hanger.index) ? 0 : -1}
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
            onFocus={event => { if (opening == null && !chosen && primary && event.currentTarget.matches(":focus-visible")) choose(key); }}
            onKeyDown={event => {
              if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
              event.preventDefault();
              const index = event.key === "Home" ? 0 : event.key === "End" ? lineup.length - 1 : (hanger.index + (event.key === "ArrowRight" ? 1 : -1) + lineup.length) % lineup.length;
              choose(PRIMARY * lineup.length + index, true);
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
