"use client";

import { useRef, useState, type FormEvent } from "react";
import type { BuyOption } from "./shopify";
import { openBag } from "./BagDrawer";
import { SizeGuide, hasSizeGuide, type FitView } from "./SizeGuide";

export function PurchaseOptions({ options, styleId, productName }: { options: BuyOption[]; styleId: string; productName: string }) {
  const [href, setHref] = useState("");
  const [status, setStatus] = useState<"idle" | "adding" | "added" | "error">("idle");
  const [error, setError] = useState("");
  const [guideView, setGuideView] = useState<FitView | null>(null);
  const pending = useRef(false);
  const selected = options.find(option => option.href === href);
  const guide = hasSizeGuide(styleId);
  async function addToCart(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected?.variantId || pending.current) return;
    pending.current = true;
    setStatus("adding");
    setError("");
    try {
      const response = await fetch("/cart/add.js", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ items: [{ id: selected.variantId, quantity: 1 }] }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.description || "This size couldn't be added. Please try again.");
      setStatus("added");
      window.dispatchEvent(new Event("wo1:cart-updated"));
      openBag();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Couldn't add this item. Please try again.");
      setStatus("error");
    } finally { pending.current = false; }
  }
  const guideLink = guide && <button type="button" className="size-guide-link" aria-haspopup="dialog" onClick={() => setGuideView("chart")}>Size guide</button>;
  return <>{!options.length ? <div className="launch-purchase"><p className="launch-status">Coming soon</p>{guideLink}</div> : <div className="launch-purchase">
    <div className="size-block">
      <fieldset className="size-picker" disabled={status === "adding"}>
        <legend>Size{selected && <span> {selected.size}</span>}</legend>
        <div className="size-options">
          {options.map(option => <button type="button" key={option.href} aria-pressed={option.href === href} onClick={() => { setHref(option.href); setStatus("idle"); }}>{option.size}</button>)}
        </div>
      </fieldset>
      {guideLink}
    </div>
    {guide && <button type="button" className="fit-finder-link" aria-haspopup="dialog" onClick={() => setGuideView("finder")}>Not sure? <span>Find your size</span></button>}
    {selected?.variantId ? <form action="/cart/add" method="post" onSubmit={addToCart}>
      <input type="hidden" name="id" value={selected.variantId} /><input type="hidden" name="quantity" value="1" />
      <button className="buy-link" type="submit" disabled={status === "adding"}>{status === "adding" ? "Adding…" : "Add to cart"}</button>
    </form> : selected ? <a className="buy-link" href={selected.href}>Buy now</a> : <button className="buy-link" type="button" disabled>Select a size</button>}
    <div aria-live="polite">{status === "added" && <p className="fit-sr-only">Added to cart.</p>}{status === "error" && <p role="alert">{error}</p>}</div>
  </div>}
  {guide && <SizeGuide styleId={styleId} productName={productName} availableSizes={options.map(option => option.size)} selectedSize={selected?.size}
    view={guideView} onView={setGuideView} onClose={() => setGuideView(null)} onSelect={size => {
      const option = options.find(option => option.size.toUpperCase() === size.toUpperCase());
      if (option) { setHref(option.href); setStatus("idle"); }
    }} />}</>;
}
