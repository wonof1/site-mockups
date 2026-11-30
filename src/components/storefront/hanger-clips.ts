import type { RotationClip } from "./GarmentRotation";

// Add only clips whose generated front, back, hanger and print have been inspected.
export const hangerClips: Record<string, RotationClip> = {
  "M01-WHITE": {
    src: "/storefront/hanger-rotations/m01-white.mp4",
    posters: {
      front: "/storefront/hanger-rotations/m01-white-front.webp",
      back: "/storefront/hanger-rotations/m01-white-back.webp",
      side: "/storefront/hanger-rotations/m01-white-side.webp",
    },
    times: { front: 0, back: 4, side: 2 },
  },
  "M01-LIGHT-GRAY": {
    src: "/storefront/hanger-rotations/m01-light-gray.mp4",
    posters: {
      front: "/storefront/hanger-rotations/m01-light-gray-front.webp",
      back: "/storefront/hanger-rotations/m01-light-gray-back.webp",
      side: "/storefront/hanger-rotations/m01-light-gray-side.webp",
    },
    times: { front: 0, back: 4, side: 2 },
  },
  "M01-BLACK": {
    src: "/storefront/hanger-rotations/m01-black.mp4",
    posters: {
      front: "/storefront/hanger-rotations/m01-black-front.webp",
      back: "/storefront/hanger-rotations/m01-black-back.webp",
      side: "/storefront/hanger-rotations/m01-black-side.webp",
    },
    times: { front: 0, back: 4, side: 2 },
  },
  "M01-NAVY-BLUE": {
    src: "/storefront/hanger-rotations/m01-navy-blue.mp4",
    posters: {
      front: "/storefront/hanger-rotations/m01-navy-blue-front.webp",
      back: "/storefront/hanger-rotations/m01-navy-blue-back.webp",
      side: "/storefront/hanger-rotations/m01-navy-blue-side.webp",
    },
    times: { front: 0, back: 4, side: 2 },
  },
};
