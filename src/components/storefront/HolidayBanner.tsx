"use client";

import { useEffect, useState } from "react";

// Standard shipping takes about two weeks, so the last safe order day is two weeks before Christmas.
const SHIPPING_DAYS = 14;
const DISMISSED = "wo1-holiday-banner-dismissed";

function cutoffFor(year: number) {
  const day = new Date(year, 11, 25 - SHIPPING_DAYS);
  day.setHours(23, 59, 59, 999);
  return day;
}

/** "Order by … to get it before Christmas", shown from November until the cutoff passes. */
export function HolidayBanner() {
  // Pages are pre-rendered, so the date is only known in the browser.
  const [state, setState] = useState<{ cutoff: Date; daysLeft: number } | null>(null);

  useEffect(() => {
    const now = new Date();
    const cutoff = cutoffFor(now.getFullYear());
    let dismissed = false;
    try { dismissed = localStorage.getItem(DISMISSED) === String(now.getFullYear()); } catch { /* Storage can be unavailable. */ }
    if (dismissed || now.getMonth() < 10 || now > cutoff) return;
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const daysLeft = Math.round((new Date(cutoff.getFullYear(), cutoff.getMonth(), cutoff.getDate()).getTime() - startOfToday.getTime()) / 86_400_000);
    setState({ cutoff, daysLeft });
  }, []);

  if (!state) return null;
  const date = state.cutoff.toLocaleDateString("en-CA", { weekday: "short", month: "short", day: "numeric" });
  const left = state.daysLeft === 0 ? "Last day" : state.daysLeft === 1 ? "1 day left" : `${state.daysLeft} days left`;
  const dismiss = () => {
    try { localStorage.setItem(DISMISSED, String(state.cutoff.getFullYear())); } catch { /* Hiding still works for this visit. */ }
    setState(null);
  };
  return <aside className="holiday-banner" aria-label="Holiday shipping">
    <p>Order by <strong>{date}</strong> to get it before Christmas<span className="holiday-banner-left"><span aria-hidden="true"> · </span>{left}</span></p>
    <button type="button" aria-label="Dismiss holiday shipping notice" onClick={dismiss}>×</button>
  </aside>;
}
