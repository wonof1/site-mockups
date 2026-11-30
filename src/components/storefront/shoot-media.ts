import womensMedia from "./womens-media.json";

export type PhotoStatus = "photo" | "preview" | "placeholder" | "generated";
export type ProductPhoto = {
  src: string;
  label: string;
  status: PhotoStatus;
  view?: "front" | "back" | "detail" | "outfit";
  note?: string;
};

// The supplier blank is verified for M01. Do not assign the shoot's boxy tees
// to U01/U02 until their sample labels establish which blank was photographed.
const shoot = (name: string) => `/storefront/shoot/${name}.webp`;
export const shootPhotos: Record<string, ProductPhoto[]> = {
  "M01-BLACK": [
    { src: shoot("m01-black-front"), label: "On model · front", status: "photo" },
    { src: shoot("m01-black-back"), label: "On model · back", status: "photo", view: "back" },
    { src: shoot("m01-black-detail"), label: "Logo detail", status: "photo" },
    { src: shoot("m01-black-action"), label: "In motion", status: "photo", view: "outfit" },
  ],
  "M01-NAVY-BLUE": [
    { src: shoot("m01-navy-blue-front"), label: "On model · front", status: "photo" },
    { src: shoot("m01-navy-blue-back"), label: "On model · back", status: "photo", view: "back" },
    { src: shoot("m01-navy-blue-full-body"), label: "Full outfit", status: "photo", view: "outfit" },
  ],
  "M01-WHITE": [
    { src: shoot("m01-white-front-colour-preview"), label: "On model · front", status: "preview" },
  ],
  "M01-LIGHT-GRAY": [
    { src: shoot("m01-light-gray-front-colour-preview"), label: "On model · front", status: "preview" },
  ],
  "M02-BLACK": [
    { src: shoot("m02-m04-black-layered-front"), label: "On model · front", status: "photo", view: "front", note: "Shown over our compression shorts, sold separately." },
    { src: shoot("m02-m04-black-layered-outfit"), label: "Layered outfit", status: "photo", view: "outfit", note: "Shown over our compression shorts, sold separately." },
  ],
  "M03-BLACK": [
    { src: shoot("m03-black-front"), label: "On model · front", status: "photo", view: "front" },
    { src: shoot("m03-black-back-outfit"), label: "On model · back", status: "photo", view: "back" },
  ],
  "M04-BLACK": [
    { src: shoot("m02-m04-black-layered-front"), label: "Layering detail", status: "photo", view: "detail", note: "The compression shorts are the fitted WO1 layer underneath. Outer shorts sold separately." },
    { src: shoot("m02-m04-black-layered-outfit"), label: "Layered outfit", status: "photo", view: "outfit", note: "The compression shorts are the fitted WO1 layer underneath. Outer shorts sold separately." },
  ],
};

for (const { sku, front, back } of womensMedia) {
  shootPhotos[sku] = [
    { src: front, label: "On model · front", status: "generated", view: "front" },
    { src: back, label: "On model · back", status: "generated", view: "back" },
  ];
}
