"use client";

import { useState } from "react";
import type { BuyOption } from "./shopify";
import { SizeGuide } from "./SizeGuide";

export function PurchaseOptions({ options, styleId, productName }: { options: BuyOption[]; styleId: string; productName: string }) {
  const [href, setHref] = useState("");
  const selected = options.find(option => option.href === href);
  return <><SizeGuide styleId={styleId} productName={productName} availableSizes={options.map(option => option.size)} onSelect={size => {
    const option = options.find(option => option.size.toUpperCase() === size.toUpperCase());
    if (option) setHref(option.href);
  }} />{!options.length ? <p className="launch-status">Coming soon</p> : <div className="launch-purchase">
    <label>Size
      <select value={selected?.href ?? ""} onChange={event => setHref(event.target.value)}>
        <option value="">Select a size</option>
        {options.map(option => <option key={option.href} value={option.href}>{option.size}</option>)}
      </select>
    </label>
    {selected ? <a className="buy-link" href={selected.href}>Buy now</a> : <button disabled>Buy now</button>}
  </div>}</>;
}
