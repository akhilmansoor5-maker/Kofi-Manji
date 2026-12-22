export type Photo = { src: string; alt: string; width: number; height: number };

/**
 * Every photograph the site shows, in one place. These are the client's own
 * pictures, untouched. To swap one, put the new JPEG in public/images/origin,
 * make its two WebP files (see image-loader.ts) and change the entry here.
 */
export const photos = {
  harvester: {
    src: "/images/origin/harvester.jpg",
    alt: "A woman in a yellow blouse reaching into a coffee bush to pick cherries.",
    width: 605,
    height: 807,
  },
  basket: {
    src: "/images/origin/basket.jpg",
    alt: "A picker in a red sweater carrying a bright blue basket of coffee cherries on his back.",
    width: 857,
    height: 1143,
  },
  picking: {
    src: "/images/origin/picking.jpg",
    alt: "A woman in a maroon blouse picking ripe cherries from a coffee branch.",
    width: 960,
    height: 1280,
  },
  drying: {
    src: "/images/origin/drying.jpg",
    alt: "A man crouching to turn coffee that is drying in the sun on a red and green court.",
    width: 643,
    height: 1143,
  },
  fermenting: {
    src: "/images/origin/moisture.jpg",
    alt: "A thermometer and a pH meter standing in a blue tub of wet parchment coffee.",
    width: 368,
    height: 552,
  },
  green: {
    src: "/images/origin/green-beans.jpg",
    alt: "Unroasted green Arabica beans, close up.",
    width: 736,
    height: 491,
  },
  roasted: {
    src: "/images/origin/roasted-beans.jpg",
    alt: "Roasted Arabica beans, close up.",
    width: 667,
    height: 1000,
  },
} satisfies Record<string, Photo>;
