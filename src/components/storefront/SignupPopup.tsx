"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { catalogue } from "./catalog";

// Same Kit form and offer tag as the password page's "No code yet?" signup.
const KIT_FORM = "https://app.kit.com/forms/9810222/subscriptions";
const OFFER_FIELD = { name: "fields[first_drop_offer]", value: "10_percent" };
// The popup can be published early and still start on Wednesday, December 2 (shopper's local time).
const SHOW_FROM = new Date(2026, 11, 2);
const STORAGE = "wo1-signup-popup";
const SNOOZE_DAYS = 14;
const DELAY_MS = 12_000;

type Stored = { state: "subscribed" } | { state: "dismissed"; until: number };

function readStored(): Stored | null {
  try { return JSON.parse(localStorage.getItem(STORAGE) || "null"); } catch { return null; }
}
function writeStored(value: Stored) {
  try { localStorage.setItem(STORAGE, JSON.stringify(value)); } catch { /* Storage is optional. */ }
}
function cookieBannerOpen() {
  const banner = document.getElementById("shopify-pc__banner");
  return !!banner && banner.getBoundingClientRect().height > 0 && getComputedStyle(banner).visibility !== "hidden";
}

const tee = catalogue.find(product => product.styleId === "m01");
const photo = tee?.variants.find(colour => colour.name === "Black")?.photos[0]?.src;

/** "10% off your first order" email signup, shown once per visit after a short delay. */
export function SignupPopup() {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const email = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "verify" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [verifyUrl, setVerifyUrl] = useState("");

  useEffect(() => {
    const preview = new URLSearchParams(location.search).get("signup") === "preview";
    if (!preview) {
      if (new Date() < SHOW_FROM) return;
      const stored = readStored();
      if (stored?.state === "subscribed" || (stored?.state === "dismissed" && stored.until > Date.now())) return;
      try { if (sessionStorage.getItem(STORAGE)) return; } catch { /* Show it anyway. */ }
    }
    let shown = false;
    const show = () => {
      if (shown) return;
      // Let shoppers answer the cookie banner first so the two never stack.
      if (cookieBannerOpen()) { window.setTimeout(show, 2000); return; }
      shown = true;
      try { sessionStorage.setItem(STORAGE, "shown"); } catch { /* Fine without it. */ }
      setOpen(true);
      cleanup();
    };
    const onScroll = () => {
      const depth = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight;
      if (depth > .5) show();
    };
    const timer = window.setTimeout(show, preview ? 400 : DELAY_MS);
    window.addEventListener("scroll", onScroll, { passive: true });
    const cleanup = () => { window.clearTimeout(timer); window.removeEventListener("scroll", onScroll); };
    return cleanup;
  }, []);

  useEffect(() => {
    const el = dialog.current;
    if (!el || !open) return;
    el.showModal();
    email.current?.focus({ preventScroll: true });
    return () => el.close();
  }, [open]);

  const close = () => {
    if (status !== "done") writeStored({ state: "dismissed", until: Date.now() + SNOOZE_DAYS * 86_400_000 });
    setOpen(false);
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending"); setError("");
    try {
      const response = await fetch(KIT_FORM, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(event.currentTarget) });
      const result = await response.json().catch(() => ({}));
      // Kit's spam guard sometimes asks the person to confirm on its own page before they're added.
      if (result.status === "quarantined" && typeof result.url === "string" && result.url.startsWith("https://app.kit.com/")) {
        setVerifyUrl(result.url);
        setStatus("verify");
        window.open(result.url, "_blank", "noopener");
        return;
      }
      if (!response.ok || result.status !== "success") throw new Error(result.errors?.messages?.[0] || "That email didn't go through. Check it and try again.");
      writeStored({ state: "subscribed" });
      setStatus("done");
    } catch (reason) {
      setError(reason instanceof Error && reason.message !== "Failed to fetch" ? reason.message : "Couldn't join right now. Please try again in a moment.");
      setStatus("error");
    }
  }

  if (!open) return null;
  return <dialog ref={dialog} className="signup-popup" aria-labelledby={`${id}-title`} onCancel={event => { event.preventDefault(); close(); }} onClick={event => {
    if (event.target !== event.currentTarget) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
  }}>
    {photo && <div className="signup-photo"><img src={photo} alt="" /></div>}
    <div className="signup-body">
      <button type="button" className="signup-close" aria-label="Close" onClick={close}><X size={18} strokeWidth={1.6} /></button>
      {status === "verify" ? <div className="signup-done" aria-live="polite">
        <p className="signup-kicker">One more step</p>
        <h2 id={`${id}-title`}>Confirm it&rsquo;s you.</h2>
        <p className="signup-text">Our email provider needs a quick check before adding you. Finish it in the new tab and your 10% code will follow.</p>
        <a className="signup-submit signup-link" href={verifyUrl} target="_blank" rel="noopener" onClick={() => { writeStored({ state: "subscribed" }); }}>Finish signing up</a>
      </div> : status === "done" ? <div className="signup-done" aria-live="polite">
        <p className="signup-kicker">You&rsquo;re on the list</p>
        <h2 id={`${id}-title`}>Check your inbox.</h2>
        <p className="signup-text">Your 10% code is on its way. It works on your first order.</p>
        <button type="button" className="signup-submit" onClick={() => setOpen(false)}>Keep shopping</button>
      </div> : <form action={KIT_FORM} method="post" onSubmit={submit}>
        <input type="hidden" name={OFFER_FIELD.name} value={OFFER_FIELD.value} />
        <p className="signup-kicker">Won of One</p>
        <h2 id={`${id}-title`}>10% off your first order</h2>
        <p className="signup-text">Join the list for new drops, restocks and early access. We&rsquo;ll email your code.</p>
        <label className="signup-sr" htmlFor={`${id}-email`}>Email address</label>
        <div className="signup-field">
          <input ref={email} id={`${id}-email`} type="email" name="email_address" autoComplete="email" maxLength={320} placeholder="Email address" required aria-describedby={`${id}-consent`} />
          <button type="submit" className="signup-submit" disabled={status === "sending"}>{status === "sending" ? "Joining…" : "Join"}</button>
        </div>
        <label id={`${id}-consent`} className="signup-consent"><input type="checkbox" required /><span>I agree to receive marketing emails from WON OF ONE. I can unsubscribe at any time.</span></label>
        {status === "error" && <p className="signup-error" role="alert">{error}</p>}
        <button type="button" className="signup-skip" onClick={close}>No thanks</button>
      </form>}
    </div>
  </dialog>;
}
