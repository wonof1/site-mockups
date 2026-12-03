import { launchStyles } from "./launch-styles";
import { productPresentation } from "./product-presentation";
import productMedia from "./product-media.json";
import { shootPhotos, type ProductPhoto, type PhotoStatus } from "./shoot-media";
export type { PhotoStatus } from "./shoot-media";

export const departments = ["men", "women", "unisex"] as const;
export type Department = (typeof departments)[number];

// Garment type, used to pair outfits in the bag. Shoppers only see the
// broader Tops / Bottoms category below.
const kinds: Record<(typeof launchStyles)[number]["id"], string> = {
  m01: "T-shirts", m02: "Shorts", m03: "Shorts", m04: "Shorts", m05: "Quarter-zips",
  w01: "T-shirts", w02: "T-shirts", w03: "Tanks", w04: "Tanks", w05: "Sweatpants",
  w06: "Jackets", w07: "Leggings", w08: "Leggings", u01: "Boxy tees", u02: "Boxy tees",
};
const bottoms = new Set(["Shorts", "Sweatpants", "Leggings"]);
const categoryFor = (kind: string) => bottoms.has(kind) ? "Bottoms" : "Tops";

// Two styles ship in two branding treatments. Only M02's hem placement is
// verified (README cross-reference), so the others name the mark alone.
const treatments: Partial<Record<(typeof launchStyles)[number]["id"], { mark: string; detail: string }>> = {
  m02: { mark: "WON OF ONE wordmark", detail: "Full WON OF ONE wordmark on the front hem" },
  m03: { mark: "WO1 logo", detail: "WO1 logo treatment" },
  w03: { mark: "WON OF ONE wordmark", detail: "WON OF ONE wordmark treatment" },
  w04: { mark: "WO1 logo", detail: "WO1 logo treatment" },
  u01: { mark: "WO1 chest logo", detail: "WO1 chest logo" },
  u02: { mark: "WON OF ONE wordmark", detail: "WON OF ONE chest wordmark" },
};

export const catalogue = launchStyles.map(style => ({
  styleId: style.id,
  id: style.slug, ...productPresentation[style.id], kind: kinds[style.id], category: categoryFor(kinds[style.id]), audience: style.group,
  price: style.priceMinor, treatment: treatments[style.id],
  variants: style.colours.map(colour => {
    const originalBack = "backImage" in colour ? colour.backImage : undefined;
    const sourceStatus: PhotoStatus = originalBack ? "photo" : colour.image.includes("colour-preview") ? "preview" : "placeholder";
    const model = shootPhotos[colour.sku];
    const productImage = (productMedia as Record<string, string>)[colour.sku];
    const localProduct = style.id === "m01" ? `/storefront/shoot/m01-${colour.name.toLowerCase().replaceAll(" ", "-")}-product-` : undefined;
    const photos: ProductPhoto[] = [
      ...(model ?? []),
      ...(productImage ? [{ src: productImage, label: "Product · front", status: "mockup" as const, view: "front" as const }] : !model || sourceStatus !== "placeholder" ? [{ src: localProduct ? `${localProduct}front.webp` : colour.image, label: model ? "Product · front" : originalBack ? "Front" : "Product", status: sourceStatus }] : []),
      ...(originalBack ? [{ src: localProduct ? `${localProduct}back.webp` : originalBack, label: model || productImage ? "Product · back" : "Back", status: productImage ? "mockup" as const : sourceStatus }] : []),
    ];
    return { ...colour, image: photos[0].src, backImage: model?.find(photo => photo.view === "back")?.src ?? originalBack, photos, mediaStatus: photos[0].status };
  }),
}));
export type Product = (typeof catalogue)[number];
export type Variant = Product["variants"][number];

export function backImage(variant: Variant) {
  return "backImage" in variant && typeof variant.backImage === "string" ? variant.backImage : undefined;
}

export function isDepartment(value: string): value is Department {
  return departments.some(dept => dept === value);
}

export function validProductDepartment(product: Product, department: string) {
  return isDepartment(department) &&
    (product.audience === "Unisex" || product.audience.toLowerCase() === department);
}

const everyProduct = () => true;

export function departmentProducts(department: Department, shown: (p: Product) => boolean = everyProduct) {
  return catalogue.filter(p => validProductDepartment(p, department) && shown(p));
}

export function departmentCategories(department: Department, shown: (p: Product) => boolean = everyProduct) {
  return [...new Set(departmentProducts(department, shown).map(p => p.category))];
}

export const formatPrice = (minor: number) => new Intl.NumberFormat("en-CA", {
  style: "currency", currency: "CAD", currencyDisplay: "code",
}).format(minor / 100);
