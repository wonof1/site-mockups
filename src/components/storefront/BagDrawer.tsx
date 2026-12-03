"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { catalogue, formatPrice, type Product } from "./catalog";
import { useListed } from "./listing";

type Line = {
  key: string; handle: string; product_title: string; variant_title: string | null; image: string | null; url: string;
  quantity: number; final_line_price: number; original_line_price: number;
  options_with_values?: { name: string; value: string }[];
};
type Cart = {
  item_count: number; total_price: number; total_discount: number; currency: string; items: Line[];
  discount_codes?: { code: string; applicable: boolean }[];
};

// Canada's standard rate is free from CAD 200 (Settings → Markets → Canada → Shipping). Keep these in step.
const FREE_SHIPPING_CAD = 20_000;

/** Opens the slide-out cart from anywhere on the storefront. */
export const openBag = () => window.dispatchEvent(new Event("wo1:bag-open"));

// What usually gets worn with each category, best match first.
const pairs: Record<string, string[]> = {
  "T-shirts": ["Shorts", "Leggings", "Quarter-zips", "Sweatpants"],
  "Boxy tees": ["Shorts", "Sweatpants", "Leggings"],
  Shorts: ["T-shirts", "Quarter-zips", "Boxy tees"],
  "Quarter-zips": ["Shorts", "T-shirts"],
  Tanks: ["Leggings", "Jackets", "Sweatpants"],
  Leggings: ["Tanks", "T-shirts", "Jackets"],
  Sweatpants: ["Jackets", "T-shirts", "Tanks"],
  Jackets: ["Sweatpants", "Leggings", "Tanks"],
};

const productFor = (handle: string) => catalogue.find(product => product.id === handle);
const productPath = (product: Product) => `/product/${product.audience.toLowerCase()}/${product.id}`;
const flatImage = (product: Product) => {
  const colour = product.variants[0];
  return colour.photos.find(photo => photo.label.startsWith("Product"))?.src ?? colour.image;
};

function suggestions(cart: Cart | null, shown: (product: Product) => boolean) {
  const anchor = cart?.items.map(item => productFor(item.handle)).find(Boolean);
  if (!cart || !anchor) return [];
  const owned = new Set(cart.items.map(item => item.handle));
  const ownedCategories = new Set(cart.items.map(item => productFor(item.handle)?.kind));
  const order = pairs[anchor.kind] ?? [];
  const rank = (product: Product) => { const index = order.indexOf(product.kind); return index < 0 ? 99 : index; };
  return catalogue
    .filter(product => shown(product) && !owned.has(product.id) && !ownedCategories.has(product.kind) && rank(product) < 99)
    .filter(product => product.audience === anchor.audience || product.audience === "Unisex" || anchor.audience === "Unisex")
    .sort((a, b) => rank(a) - rank(b))
    .filter((product, index, list) => list.findIndex(other => other.kind === product.kind) === index)
    .slice(0, 2);
}

function money(minor: number, currency: string) {
  if (currency === "CAD") return formatPrice(minor);
  return new Intl.NumberFormat("en-CA", { style: "currency", currency, currencyDisplay: "code" }).format(minor / 100);
}

function details(line: Line) {
  const options = line.options_with_values?.filter(option => option.value !== "Default Title");
  return options?.length ? options.map(option => option.value).join(" · ") : line.variant_title ?? "";
}

function thumbnail(src: string | null) {
  if (!src) return null;
  try { const url = new URL(src, location.origin); url.searchParams.set("width", "240"); return url.toString(); } catch { return src; }
}

/** Slide-out cart: opens after "Add to cart" and from the header's Cart link. Only runs on the live Shopify store. */
export function BagDrawer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [cart, setCart] = useState<Cart | null>(null);
  const shown = useListed();
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState("");

  const load = useCallback(async () => {
    try {
      const response = await fetch("/cart.js", { headers: { Accept: "application/json" } });
      if (response.ok) setCart(await response.json());
    } catch { /* Keep what we had. */ }
  }, []);

  useEffect(() => {
    if (!(window as unknown as { Shopify?: unknown }).Shopify) return;
    const show = () => { setError(""); setOpen(true); void load(); };
    const refresh = () => { void load(); };
    window.addEventListener("wo1:bag-open", show);
    window.addEventListener("wo1:cart-updated", refresh);
    return () => { window.removeEventListener("wo1:bag-open", show); window.removeEventListener("wo1:cart-updated", refresh); };
  }, [load]);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const el = dialog.current;
    if (!el || !open) return;
    el.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = overflow; el.close(); };
  }, [open]);

  async function post(path: string, body: object) {
    const response = await fetch(path, {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.description || "That didn't update. Please try again.");
    return result as Cart;
  }

  const codes = cart?.discount_codes ?? [];
  async function setCodes(next: string[], tried?: string) {
    if (busy) return;
    setBusy("discount"); setError(""); setCodeError("");
    try {
      let result = await post("/cart/update.js", { discount: next.join(",") });
      const entry = !tried ? undefined : result.discount_codes?.find(code => code.code.toLowerCase() === tried.toLowerCase());
      if (tried && !entry?.applicable) {
        // Shopify keeps codes that don't apply; take it back off so it isn't carried into checkout.
        result = await post("/cart/update.js", { discount: next.filter(code => code.toLowerCase() !== tried.toLowerCase()).join(",") });
        setCodeError(`“${tried}” can't be used on this order.`);
      } else if (tried) setCode("");
      setCart(result);
    } catch (reason) {
      setCodeError(reason instanceof Error ? reason.message : "That code didn't go through. Please try again.");
    } finally { setBusy(null); }
  }
  function applyCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = code.trim();
    if (!value) return;
    if (codes.some(existing => existing.code.toLowerCase() === value.toLowerCase())) { setCode(""); return; }
    void setCodes([...codes.filter(existing => existing.applicable).map(existing => existing.code), value], value);
  }

  async function change(line: Line, quantity: number) {
    if (busy) return;
    setBusy(line.key); setError("");
    try {
      setCart(await post("/cart/change.js", { id: line.key, quantity }));
      window.dispatchEvent(new Event("wo1:cart-updated"));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "That didn't update. Please try again.");
    } finally { setBusy(null); }
  }

  if (!open) return null;
  const items = cart?.items ?? [];
  const extras = suggestions(cart, shown);
  const count = cart?.item_count ?? 0;
  const remaining = cart ? FREE_SHIPPING_CAD - cart.total_price : 0;
  const showShipping = cart?.currency === "CAD" && items.length > 0;
  return <dialog ref={dialog} className="mobile-drawer bag-drawer" aria-labelledby="bag-title" onCancel={event => { event.preventDefault(); close(); }} onClick={event => {
    if (event.target !== event.currentTarget) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
  }}>
    <div className="drawer-top"><h2 id="bag-title">Your cart{count > 0 && <span> ({count})</span>}</h2><button type="button" onClick={close} aria-label="Close cart" autoFocus><X size={20} strokeWidth={1.5} /></button></div>
    {!cart ? <p className="bag-loading">Loading…</p> : !items.length ? <div className="bag-empty">
      <p>Your cart is empty.</p>
      <div><Link className="buy-link" href="/men" onClick={close}>Shop men</Link><Link className="buy-link" href="/women" onClick={close}>Shop women</Link></div>
    </div> : <>
      {showShipping && <div className="bag-shipping">
        <p aria-live="polite">{remaining > 0 ? <>You&rsquo;re <strong>{money(remaining, cart.currency)}</strong> away from free shipping</> : <>You&rsquo;ve got <strong>free shipping</strong></>}</p>
        <div className="bag-shipping-track" aria-hidden="true"><span style={{ transform: `scaleX(${Math.min(1, Math.max(0, cart.total_price / FREE_SHIPPING_CAD))})` }} /></div>
      </div>}
      <div className="bag-scroll">
        <ul className="bag-items">
          {items.map(line => {
            const product = productFor(line.handle);
            const itemLink = (className: string, children: ReactNode, hidden?: boolean) => product
              ? <Link href={productPath(product)} onClick={close} className={className} tabIndex={hidden ? -1 : undefined} aria-hidden={hidden || undefined}>{children}</Link>
              : <a href={line.url} className={className} tabIndex={hidden ? -1 : undefined} aria-hidden={hidden || undefined}>{children}</a>;
            return <li key={line.key} className="bag-item" aria-busy={busy === line.key}>
              {itemLink("bag-image", line.image && <img src={thumbnail(line.image)!} alt="" loading="lazy" />, true)}
              <div className="bag-info">
                {itemLink("bag-name", line.product_title)}
                <p className="bag-variant">{details(line)}</p>
                <div className="bag-actions">
                  <div className="bag-quantity" role="group" aria-label={`Quantity, ${line.product_title}`}>
                    <button type="button" aria-label="One fewer" disabled={!!busy} onClick={() => change(line, line.quantity - 1)}>−</button>
                    <span aria-live="polite">{line.quantity}</span>
                    <button type="button" aria-label="One more" disabled={!!busy} onClick={() => change(line, line.quantity + 1)}>+</button>
                  </div>
                  <button type="button" className="bag-remove" disabled={!!busy} onClick={() => change(line, 0)}>Remove</button>
                </div>
              </div>
              <p className="bag-price">{line.original_line_price > line.final_line_price && <s>{money(line.original_line_price, cart.currency)}</s>}{money(line.final_line_price, cart.currency)}</p>
            </li>;
          })}
        </ul>
        {error && <p className="bag-error" role="alert">{error}</p>}
        {extras.length > 0 && <section className="bag-extras" aria-labelledby="bag-extras-title">
          <h3 id="bag-extras-title">Complete the set</h3>
          <div>{extras.map(product => <Link key={product.id} href={productPath(product)} onClick={close} className="bag-extra">
            <span className="bag-extra-image"><img src={flatImage(product)} alt="" loading="lazy" /></span>
            <span className="bag-extra-name">{product.name}</span>
            <span className="bag-extra-price">{formatPrice(product.price)}</span>
          </Link>)}</div>
        </section>}
      </div>
      <div className="bag-footer">
        <form className="bag-code" onSubmit={applyCode}>
          <label className="fit-sr-only" htmlFor="bag-code">Discount code</label>
          <input id="bag-code" value={code} onChange={event => { setCode(event.target.value); setCodeError(""); }} placeholder="Discount code" autoComplete="off" autoCapitalize="characters" spellCheck={false} aria-describedby={codeError ? "bag-code-error" : undefined} />
          <button type="submit" disabled={!code.trim() || !!busy}>{busy === "discount" ? "…" : "Apply"}</button>
        </form>
        {codeError && <p id="bag-code-error" className="bag-code-error" role="alert">{codeError}</p>}
        {codes.length > 0 && <ul className="bag-codes" aria-label="Discount codes">
          {codes.map(entry => <li key={entry.code} data-applies={entry.applicable}>
            <span>{entry.code.toUpperCase()}{!entry.applicable && <small> · not applied to these items</small>}</span>
            <button type="button" aria-label={`Remove code ${entry.code}`} disabled={!!busy} onClick={() => setCodes(codes.filter(other => other.code !== entry.code).map(other => other.code))}><X size={13} strokeWidth={1.6} /></button>
          </li>)}
        </ul>}
        {cart.total_discount > 0 && <p className="bag-row"><span>Discounts</span><span>−{money(cart.total_discount, cart.currency)}</span></p>}
        <p className="bag-row bag-subtotal"><span>Subtotal</span><strong>{money(cart.total_price, cart.currency)}</strong></p>
        <p className="bag-note">Shipping and taxes calculated at checkout.</p>
        <a className="buy-link bag-checkout" href="/checkout">Checkout</a>
        <a className="bag-view" href="/cart">View full cart</a>
      </div>
    </>}
  </dialog>;
}
