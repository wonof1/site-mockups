"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { prefersReducedMotion } from "./motion";

export type RotationClip = {
  src: string;
  posters: { front: string; back: string; side: string };
  times: { front: number; back: number; side: number };
  backAvailable?: boolean;
  scale?: number;
};

/** A real garment video, scrubbed between inspected front/side/back frames. */
export function GarmentRotation({ clip, view, moving }: {
  clip: RotationClip;
  view: "front" | "back" | "side";
  moving: boolean;
}) {
  const container = useRef<HTMLSpanElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [nearby, setNearby] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(prefersReducedMotion());
    update();
    query.addEventListener("change", update);
    const observer = new IntersectionObserver(([entry]) => {
      setNearby(entry.isIntersecting);
    }, { rootMargin: "250px" });
    if (container.current) observer.observe(container.current);
    return () => { query.removeEventListener("change", update); observer.disconnect(); };
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!element || !ready || failed || !nearby || reduced || !moving) return;
    const from = element.currentTime;
    // Duration is NaN until metadata arrives; the inspected time is always inside the clip.
    const target = Number.isFinite(element.duration) ? Math.min(clip.times[view], Math.max(0, element.duration - .04)) : clip.times[view];
    let frame = 0;
    let start: number | null = null;
    const duration = Math.max(350, Math.min(1100, Math.abs(target - from) * 400));
    const tick = (now: number) => {
      if (document.hidden) { element.currentTime = target; return; }
      start ??= now;
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      // All-intra encoding keeps these short seeks responsive in both directions.
      if (!element.seeking || progress === 1) element.currentTime = from + (target - from) * eased;
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [clip, view, moving, nearby, ready, failed, reduced]);

  const animate = !reduced && moving && !failed;
  const placement = { "--garment-scale": clip.scale ?? 1 } as CSSProperties;
  return <span className="garment-rotation" ref={container} style={placement} data-ready={ready && animate}>
    <img className="garment-rotation-poster" src={clip.posters[view]} alt="" loading="lazy" decoding="async" draggable={false} />
    {!failed && <video ref={video} src={(nearby && animate) || ready ? clip.src : undefined} muted playsInline preload="auto" aria-hidden="true" tabIndex={-1}
      onLoadedData={event => {
        const element = event.currentTarget;
        if (Math.abs(element.currentTime - clip.times[view]) < .01) setReady(true);
        else element.currentTime = clip.times[view];
      }} onSeeked={() => setReady(true)} onError={() => { setFailed(true); setReady(false); }} />}
  </span>;
}
