"use client";

import { useEffect, useState } from "react";
import { openBag } from "./BagDrawer";

export function CartLink() {
  const [count, setCount] = useState(0);
  const [hosted, setHosted] = useState(false);
  useEffect(() => {
    if (!(window as unknown as { Shopify?: unknown }).Shopify) return;
    setHosted(true);
    const controller = new AbortController();
    const refresh = () => fetch("/cart.js", { signal: controller.signal, headers: { Accept: "application/json" } })
      .then(response => response.ok ? response.json() : null)
      .then(cart => { if (cart) setCount(cart.item_count); }).catch(() => {});
    void refresh();
    window.addEventListener("wo1:cart-updated", refresh);
    window.addEventListener("pageshow", refresh);
    return () => { controller.abort(); window.removeEventListener("wo1:cart-updated", refresh); window.removeEventListener("pageshow", refresh); };
  }, []);
  return hosted ? <a href="/cart" onClick={event => { if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); openBag(); }} aria-haspopup="dialog" aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}>Cart{count > 0 ? ` (${count})` : ""}</a> : null;
}
