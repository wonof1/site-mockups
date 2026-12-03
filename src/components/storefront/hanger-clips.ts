import type { RotationClip } from "./GarmentRotation";

// Keep complete asset paths literal so the Shopify build can map them to its CDN.
// Only inspected angles are exposed; new clips exclude unverified backs.
// On the rail, "side" is the resting pose: turned almost edge-on, as on a real rack.
export const hangerClips: Record<string, RotationClip> = {
  "W05-HEATHER-GRAY": {
    "src": "/storefront/hanger-rotations/rail/w05-heather-gray.mp4",
    "posters": {
      "front": "/storefront/hanger-rotations/rail/w05-heather-gray-front.webp",
      "back": "/storefront/hanger-rotations/rail/w05-heather-gray-front.webp",
      "side": "/storefront/hanger-rotations/rail/w05-heather-gray-side.webp"
    },
    "times": {
      "front": 0,
      "back": 0,
      "side": 1.55
    },
    "backAvailable": false,
    "scale": 1
  },
  "W03-PINK": {
    "src": "/storefront/hanger-rotations/rail/w03-pink.mp4",
    "posters": {
      "front": "/storefront/hanger-rotations/rail/w03-pink-front.webp",
      "back": "/storefront/hanger-rotations/rail/w03-pink-front.webp",
      "side": "/storefront/hanger-rotations/rail/w03-pink-side.webp"
    },
    "times": {
      "front": 0,
      "back": 0,
      "side": 2.04
    },
    "backAvailable": false,
    "scale": 0.82
  },
  "M05-LIGHT-GRAY": {
    "src": "/storefront/hanger-rotations/rail/m05-beige.mp4",
    "posters": {
      "front": "/storefront/hanger-rotations/rail/m05-beige-front.webp",
      "back": "/storefront/hanger-rotations/rail/m05-beige-front.webp",
      "side": "/storefront/hanger-rotations/rail/m05-beige-side.webp"
    },
    "times": {
      "front": 0,
      "back": 0,
      "side": 2.42
    },
    "backAvailable": false,
    "scale": 1
  },
  "W06-BROWN": {
    "src": "/storefront/hanger-rotations/rail/w06-brown.mp4",
    "posters": {
      "front": "/storefront/hanger-rotations/rail/w06-brown-front.webp",
      "back": "/storefront/hanger-rotations/rail/w06-brown-front.webp",
      "side": "/storefront/hanger-rotations/rail/w06-brown-side.webp"
    },
    "times": {
      "front": 0,
      "back": 0,
      "side": 2.54
    },
    "backAvailable": false,
    "scale": 1
  },
  "W07-BLACK": {
    "src": "/storefront/hanger-rotations/rail/w07-black.mp4",
    "posters": {
      "front": "/storefront/hanger-rotations/rail/w07-black-front.webp",
      "back": "/storefront/hanger-rotations/rail/w07-black-front.webp",
      "side": "/storefront/hanger-rotations/rail/w07-black-side.webp"
    },
    "times": {
      "front": 0,
      "back": 0,
      "side": 2.9
    },
    "backAvailable": false,
    "scale": 1
  },
  "U01-CHARCOAL": {
    "src": "/storefront/hanger-rotations/rail/u01-charcoal.mp4",
    "posters": {
      "front": "/storefront/hanger-rotations/rail/u01-charcoal-front.webp",
      "back": "/storefront/hanger-rotations/rail/u01-charcoal-front.webp",
      "side": "/storefront/hanger-rotations/rail/u01-charcoal-side.webp"
    },
    "times": {
      "front": 0,
      "back": 0,
      "side": 2.42
    },
    "backAvailable": false,
    "scale": 1
  },
  "M01-WHITE": {
    "src": "/storefront/hanger-rotations/rail/m01-white.mp4",
    "posters": {
      "front": "/storefront/hanger-rotations/rail/m01-white-front.webp",
      "back": "/storefront/hanger-rotations/rail/m01-white-back.webp",
      "side": "/storefront/hanger-rotations/rail/m01-white-side.webp"
    },
    "times": {
      "front": 0,
      "back": 4,
      "side": 2.2
    }
  },
  "M01-LIGHT-GRAY": {
    "src": "/storefront/hanger-rotations/m01-light-gray.mp4",
    "posters": {
      "front": "/storefront/hanger-rotations/m01-light-gray-front.webp",
      "back": "/storefront/hanger-rotations/m01-light-gray-back.webp",
      "side": "/storefront/hanger-rotations/m01-light-gray-side.webp"
    },
    "times": {
      "front": 0,
      "back": 4,
      "side": 2
    }
  },
  "M01-BLACK": {
    "src": "/storefront/hanger-rotations/m01-black.mp4",
    "posters": {
      "front": "/storefront/hanger-rotations/m01-black-front.webp",
      "back": "/storefront/hanger-rotations/m01-black-back.webp",
      "side": "/storefront/hanger-rotations/m01-black-side.webp"
    },
    "times": {
      "front": 0,
      "back": 4,
      "side": 2
    }
  },
  "M01-NAVY-BLUE": {
    "src": "/storefront/hanger-rotations/rail/m01-navy-blue.mp4",
    "posters": {
      "front": "/storefront/hanger-rotations/rail/m01-navy-blue-front.webp",
      "back": "/storefront/hanger-rotations/rail/m01-navy-blue-back.webp",
      "side": "/storefront/hanger-rotations/rail/m01-navy-blue-side.webp"
    },
    "times": {
      "front": 0,
      "back": 4,
      "side": 2.22
    }
  }
};
