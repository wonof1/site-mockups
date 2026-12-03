import { useCallback, useSyncExternalStore } from "react";

// Handles of the products Shopify currently lists on the online store. The
// Shopify theme fills this in from its "all products" collection, which leaves
// out unlisted, draft, archived and deleted products. Null means we don't know
// (local dev, the build's pre-render), so every product shows.
let listed: ReadonlySet<string> | null = null;
const listeners = new Set<() => void>();

export function setListedProducts(handles: Iterable<string>) {
  listed = new Set(handles);
  listeners.forEach(listener => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

// Hydration uses the server snapshot, so the first client render matches the
// pre-rendered HTML; React then re-renders with Shopify's list.
export function useListed() {
  const snapshot = useSyncExternalStore(subscribe, () => listed, () => null);
  return useCallback((product: { id: string }) => !snapshot || snapshot.has(product.id), [snapshot]);
}
