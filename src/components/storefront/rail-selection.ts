import { catalogue } from "./catalog";

// A curated cross-section of the collection, with at most two performance tees.
const railSkus = [
  "M01-WHITE", "W05-HEATHER-GRAY", "W03-PINK", "M05-BEIGE",
  "M01-NAVY-BLUE", "W06-BROWN", "W07-BLACK", "U01-CHARCOAL",
];

export const railSelection = railSkus.map(sku => {
  const product = catalogue.find(item => item.variants.some(variant => variant.sku === sku));
  if (!product) throw new Error(`Rail product missing: ${sku}`);
  const variantIndex = product.variants.findIndex(variant => variant.sku === sku);
  const variant = product.variants[variantIndex];
  const productPhotos = variant.photos.filter(photo => photo.label.startsWith("Product") || photo.label === "Front" || photo.label === "Back");
  const front = productPhotos.find(photo => photo.view !== "back" && !photo.label.endsWith("back") && photo.label !== "Back");
  if (!front) throw new Error(`Rail front image missing: ${sku}`);
  const back = productPhotos.find(photo => photo.view === "back" || photo.label.endsWith("back") || photo.label === "Back");
  return { product, variant, variantIndex, front, back, department: product.audience.toLowerCase() };
});
