"use client";

import { useEffect } from "react";
import { setShopifyGalleries, type ShopifyGallery } from "./gallery";

export function ShopifyGalleries({ galleries }: { galleries: Record<string, ShopifyGallery> }) {
  useEffect(() => {
    if (Object.keys(galleries).length) setShopifyGalleries(galleries);
  }, [galleries]);
  return null;
}
