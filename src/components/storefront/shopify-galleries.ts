import "server-only";
import { catalogue } from "./catalog";
import type { ShopifyGallery } from "./gallery";

type ProductJson = { options?: { name: string; values: string[] }[]; media?: { media_type?: string; src?: string; alt?: string | null; width?: number; height?: number }[] };

// Outside Shopify (local dev, the Vercel mockup) the theme's gallery feed
// doesn't exist, so read the same photos from the store's public product JSON.
export async function shopifyGalleries(): Promise<Record<string, ShopifyGallery>> {
  const entries = await Promise.all(catalogue.map(async product => {
    try {
      const response = await fetch(`https://wonof1.com/products/${product.id}.js`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(4000) });
      if (!response.ok) return null;
      const data: ProductJson = await response.json();
      const images = (data.media ?? []).filter(m => m.media_type === "image" && m.src).map(m => {
        const src = new URL(m.src!.startsWith("//") ? `https:${m.src}` : m.src!);
        src.searchParams.set("width", "1600");
        return { src: src.toString(), alt: m.alt ?? "", width: m.width ?? 0, height: m.height ?? 0 };
      });
      const colours = data.options?.find(o => /^colou?r$/i.test(o.name))?.values ?? [];
      return images.length ? [product.id, { colours, images }] as const : null;
    } catch {
      return null;
    }
  }));
  return Object.fromEntries(entries.filter(entry => entry !== null));
}
