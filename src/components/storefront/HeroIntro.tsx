"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "./motion";

const SEEN_KEY = "wo1-studio-hero-v1";
const VIDEO = "/storefront/hero/studio-intro.mp4";
const FIRST_FRAME = "/storefront/hero/studio-intro-start.webp";
const FINAL_FRAME = "/storefront/hero/studio-intro-end.webp";

export function HeroIntro() {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [ended, setEnded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [wantsPlay, setWantsPlay] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [arrivalReady, setArrivalReady] = useState(false);

  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    try { seen = sessionStorage.getItem(SEEN_KEY) === "seen"; } catch { /* Storage can be unavailable. */ }
    if (new URLSearchParams(location.search).get("intro") === "replay") seen = false;
    setEnded(seen);
    setShowVideo(!seen);
    const updateMotion = () => setAllowed(!prefersReducedMotion());
    const updateVisibility = () => setPageVisible(!document.hidden);
    const updateArrival = () => setArrivalReady(!document.documentElement.hasAttribute("data-arrival"));
    updateMotion(); updateVisibility(); updateArrival();
    const finalFrame = new Image();
    finalFrame.src = FINAL_FRAME;
    query.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    const arrival = new MutationObserver(updateArrival);
    arrival.observe(document.documentElement, { attributes: true, attributeFilter: ["data-arrival"] });
    const intersection = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .15 });
    if (root.current) intersection.observe(root.current);
    return () => {
      query.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
      arrival.disconnect(); intersection.disconnect();
    };
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!element || !ready) return;
    if (allowed && wantsPlay && visible && pageVisible && arrivalReady) {
      let cancelled = false;
      void element.play().catch(() => { if (!cancelled) setWantsPlay(false); });
      return () => { cancelled = true; element.pause(); };
    }
    element.pause();
  }, [allowed, wantsPlay, visible, pageVisible, arrivalReady, ready]);

  function replay() {
    setEnded(false); setFailed(false); setReady(false);
    setShowVideo(true); setWantsPlay(true);
  }

  return <div className="hero-intro" ref={root}>
    <img className="hero-intro-still" src={ended ? FINAL_FRAME : FIRST_FRAME} alt="" aria-hidden="true" fetchPriority="high" />
    {showVideo && allowed && !failed && <video ref={video} className="hero-intro-video" src={VIDEO}
      muted playsInline preload="auto" poster={FIRST_FRAME} aria-hidden="true" tabIndex={-1}
      onCanPlay={() => setReady(true)} onPlaying={() => {
        setPlaying(true);
        try { sessionStorage.setItem(SEEN_KEY, "seen"); } catch { /* Keep playback working without storage. */ }
      }} onPause={() => setPlaying(false)} onEnded={() => {
        setPlaying(false); setWantsPlay(false); setEnded(true); setShowVideo(false); setReady(false);
      }} onError={() => { setFailed(true); setShowVideo(false); setPlaying(false); }} />}
    {allowed && !failed && arrivalReady && <button className="hero-intro-control" disabled={!ready && !ended}
      onClick={() => ended ? replay() : setWantsPlay(value => !value)}
      aria-label={ended ? "Replay studio introduction" : playing ? "Pause studio introduction" : "Play studio introduction"}>
      {ended ? "Replay intro" : playing ? "Pause intro" : ready ? "Play intro" : "Intro loading"}
    </button>}
  </div>;
}
