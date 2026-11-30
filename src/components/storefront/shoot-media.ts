import womensMedia from "./womens-media.json";

export type PhotoStatus = "photo" | "preview" | "placeholder" | "generated" | "mockup" | "retouched";
export type ProductPhoto = {
  src: string;
  label: string;
  status: PhotoStatus;
  view?: "front" | "back" | "detail" | "outfit";
  note?: string;
};

// Boxy sample mapping confirmed by the user: U01 = WO1, U02 = wordmark.
const shoot = (name: string) => `/storefront/shoot/${name}.webp`;
export const shootPhotos: Record<string, ProductPhoto[]> = {
  "M02-BLACK": [
    { src: shoot("m02-black-front-retouched"), label: "On model · front", status: "retouched", view: "front" },
    { src: shoot("m02-black-outfit-retouched"), label: "On model · outfit", status: "retouched", view: "outfit" },
  ],
  "U01-BLACK": [
    { src: shoot("boxy-black-wo1-front"), label: "On model · front", status: "photo", view: "front" },
    { src: shoot("boxy-black-wo1-back"), label: "On model · back", status: "photo", view: "back" },
    { src: "/storefront/womens/boxy-wo1-black-front.webp", label: "On her · front", status: "generated", view: "outfit" },
    { src: "/storefront/womens/boxy-wo1-black-back.webp", label: "On her · back", status: "generated", view: "outfit" },
  ],
  "U02-BLACK": [
    { src: shoot("boxy-black-wordmark-front"), label: "On model · front", status: "photo", view: "front" },
    { src: shoot("boxy-black-wordmark-back"), label: "On model · back", status: "photo", view: "back" },
  ],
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
  "M03-BLACK": [
    { src: shoot("m03-black-front"), label: "On model · front", status: "photo", view: "front" },
    { src: shoot("m03-black-back-outfit"), label: "On model · back", status: "photo", view: "back" },
  ],
};

for (const { sku, front, back } of womensMedia) {
  shootPhotos[sku] = [
    { src: front, label: "On model · front", status: "generated", view: "front" },
    { src: back, label: "On model · back", status: "generated", view: "back" },
  ];
}
