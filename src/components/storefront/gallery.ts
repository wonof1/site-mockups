import { useSyncExternalStore } from "react";
import type { ProductPhoto } from "./shoot-media";

// Product photos straight from Shopify, for products tagged `wo1-gallery`.
// The Shopify theme fills this in; null means no Shopify photos (local dev,
// the build's pre-render), so the built-in catalogue photos show.
export type ShopifyImage = { src: string; alt: string; width: number; height: number };
type Galleries = Readonly<Record<string, ShopifyImage[]>>;

let galleries: Galleries | null = null;
const listeners = new Set<() => void>();

export function setShopifyGalleries(next: Galleries) {
  galleries = next;
  listeners.forEach(listener => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

// Hydration uses the server snapshot, so the first client render matches the
// pre-rendered HTML before switching to Shopify's photos.
export function useShopifyGalleries() {
  return useSyncExternalStore(subscribe, () => galleries, () => null);
}

const words = (text: string) => ` ${text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;

function fileName(src: string) {
  try {
    return decodeURIComponent(new URL(src, "https://shop.invalid").pathname.split("/").pop() ?? "").replace(/\.[a-z0-9]+$/i, "");
  } catch {
    return "";
  }
}

// A photo belongs to the colour named in its alt text or file name, e.g.
// "Pink_back.png" or "Pink model 2". When two colour names match ("Gray" and
// "Light Gray"), the longer one wins.
function colourOf(image: ShopifyImage, colours: string[]) {
  const text = words(`${image.alt} ${fileName(image.src)}`);
  return colours.filter(colour => text.includes(words(colour))).sort((a, b) => b.length - a.length)[0];
}

function toPhoto(image: ShopifyImage): ProductPhoto {
  const text = words(`${image.alt} ${fileName(image.src)}`);
  const view = text.includes(" back ") ? "back" : text.includes(" front ") ? "front" : undefined;
  // Square shots on a plain background sit inset like other garment renders;
  // taller photos are treated as on-model and fill the frame.
  const garment = image.width && image.height ? image.width / image.height >= 0.9 : true;
  return { src: image.src, label: `${garment ? "Product" : "On model"}${view ? ` · ${view}` : ""}`, status: "photo", view };
}

// This colour's photos in Shopify's media order, followed by any photos that
// don't name a colour (shared shots, size charts).
export function shopifyPhotos(images: ShopifyImage[] | undefined, colours: string[], colour: string) {
  if (!images?.length) return [];
  const own: ShopifyImage[] = [], shared: ShopifyImage[] = [];
  for (const image of images) {
    const match = colourOf(image, colours);
    if (match === colour) own.push(image);
    else if (!match) shared.push(image);
  }
  return own.length ? [...own, ...shared].map(toPhoto) : [];
}

export function withShopifyPhotos<V extends { name: string; image: string; backImage?: string; photos: ProductPhoto[] }>(
  all: Galleries | null, product: { id: string; variants: { name: string }[] }, variant: V,
): V {
  const photos = shopifyPhotos(all?.[product.id], product.variants.map(v => v.name), variant.name);
  if (!photos.length) return variant;
  return { ...variant, image: photos[0].src, backImage: photos[1]?.src, photos, mediaStatus: photos[0].status };
}
