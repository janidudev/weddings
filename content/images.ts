/**
 * Every photograph and ambient clip used on the site, with its source and
 * permission.
 *
 * "preview" assets are licensed placeholders. They are captioned as such on
 * the page and must never be described as JADE's work. Replace them with
 * approved JADE photography/films and set status to "approved" before launch.
 */
export type SiteImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  credit: string;
  source: string;
  permission: string;
  status: "preview" | "approved";
  /** CSS object-position, so crops keep the subject in frame. */
  focal: string;
};

export type SiteVideo = {
  src: string;
  poster: SiteImage;
  credit: string;
  source: string;
  permission: string;
  status: "preview" | "approved";
  label: string;
};

function unsplash(
  file: string,
  width: number,
  height: number,
  id: string,
  credit: string,
  alt: string,
  focal = "50% 50%",
): SiteImage {
  return {
    src: `/images/preview/${file}.webp`,
    width,
    height,
    alt,
    credit: `${credit}, Unsplash`,
    source: `https://unsplash.com/photos/${id}`,
    permission: "Unsplash License, checked 23 December 2026",
    status: "preview",
    focal,
  };
}

export const images = {
  mandapAisle: unsplash(
    "mandap-aisle",
    1920,
    1249,
    "XGeKyTG6U6A",
    "Vidit Goswami",
    "White floral mandap at the end of a flower-lined aisle, with misty hills behind",
    "50% 56%",
  ),
  /** Same photograph, cropped for phones. */
  mandapAislePortrait: unsplash(
    "mandap-aisle-portrait",
    1041,
    1301,
    "XGeKyTG6U6A",
    "Vidit Goswami",
    "White floral mandap at the end of a flower-lined aisle, with misty hills behind",
    "50% 56%",
  ),
  gardenReception: unsplash(
    "garden-reception",
    1600,
    1068,
    "OjJ2r2Qq92I",
    "Jonathan Borba",
    "Reception tables in dark green linen with white flowers and cane-backed chairs",
    "55% 60%",
  ),
  ceremonyGuests: unsplash(
    "ceremony-guests",
    1600,
    1066,
    "uWhkxiSN_KE",
    "Anthony Lim",
    "Guests seen from behind as they gather around a draped canopy at a ceremony in Jaffna",
    "50% 60%",
  ),
  sareeBack: unsplash(
    "saree-back",
    1080,
    1620,
    "DSnj1JWUyYA",
    "Anthony Lim",
    "Guest in a brocade saree with flowers in her hair, watching a ceremony in Jaffna",
    "45% 65%",
  ),
  gardenDrapes: unsplash(
    "garden-drapes",
    1500,
    1091,
    "XpD0jsGLUzY",
    "Anthony Lim",
    "Orange and green fabric tied through the branches of a mango tree and lifting in the wind",
    "20% 60%",
  ),
  hennaCircle: unsplash(
    "henna-circle",
    1600,
    1066,
    "gfVofr15ICc",
    "Vitaliy Lyubezhanin",
    "Hands covered in fresh henna reaching together over yellow and gold fabric",
    "60% 50%",
  ),
  hennaHands: unsplash(
    "henna-hands",
    1080,
    1620,
    "t2mrOFP0DoM",
    "Anthony Lim",
    "Hands with a round henna design and gold bangles resting on a beaded saree",
    "50% 60%",
  ),
  shorelineChairs: unsplash(
    "shoreline-chairs",
    960,
    1206,
    "Sn7DQPsUIp0",
    "Shing",
    "Rows of ceremony chairs and flower stands set out under trees beside the sea",
    "50% 72%",
  ),
  ballroom: unsplash(
    "ballroom",
    1600,
    1034,
    "m8YjB0noWiY",
    "Ibrahim Boran",
    "Ballroom set with round tables beneath glass chandeliers",
    "50% 65%",
  ),
  menuCard: unsplash(
    "menu-card",
    1600,
    1066,
    "rJmHAfLiv8E",
    "Filipp Romanovski",
    "Guest reading a printed menu at a formal dinner table",
    "40% 50%",
  ),
  stringLightTable: unsplash(
    "string-light-table",
    1080,
    1620,
    "rng4Glt1YoY",
    "Lachlan Rennie",
    "Long dinner table under string lights and palm trees at dusk",
    "50% 62%",
  ),
  candleTable: unsplash(
    "candle-table",
    1080,
    1620,
    "XRGQe2ySvsM",
    "tabitha turner",
    "Garden table laid with taper candles, greenery and coloured glass",
    "50% 60%",
  ),
  greenLinenTable: unsplash(
    "green-linen-table",
    1600,
    1067,
    "5ssvWJ_96-4",
    "Jose Marroquin",
    "Round table in a marquee with a sage green runner and white flowers",
    "50% 55%",
  ),
  goldNecklace: unsplash(
    "gold-necklace",
    1080,
    1620,
    "q32kTYCAUcU",
    "Anthony Lim",
    "Close view of a gold pendant necklace worn with a dark green saree",
    "50% 60%",
  ),
  poolsideTables: unsplash(
    "poolside-tables",
    1080,
    1620,
    "a-table-set-for-a-wedding-with-a-pool-in-the-background-SIkMbOxnsPo",
    "Lachlan Rennie",
    "Poolside dinner table with blush linen napkins, garden roses and warm fairy lights at dusk",
    "50% 58%",
  ),
  candlelitBanquet: unsplash(
    "candlelit-banquet",
    1080,
    1620,
    "a-long-table-with-a-bunch-of-candles-on-it-tXQKzLpfnHs",
    "Alin Gavriliuc",
    "Gilded candelabras and tall ivory taper candles down the length of an evening banquet table",
    "50% 52%",
  ),
  floralTablescape: unsplash(
    "floral-tablescape",
    1600,
    1067,
    "wedding-reception-tables-with-floral-centerpieces-wYWeVmlGWHM",
    "Mathis Payet Descombes",
    "Round wedding reception tables dressed in white linen with abundant rose and hydrangea arrangements",
    "50% 62%",
  ),
  chandelierStage: unsplash(
    "chandelier-stage",
    1600,
    1067,
    "elegant-event-stage-with-white-flowers-chandeliers-and-dramatic-lighting-PqQv59GJUpc",
    "HACA Wedding Film",
    "Lush botanical reception canopy with crystal chandeliers and dramatic evening spotlights",
    "50% 45%",
  ),
} satisfies Record<string, SiteImage>;

export const ambientVideo: SiteVideo = {
  src: "/videos/preview/wedding-table-ambient.mp4",
  poster: {
    src: "/images/preview/wedding-table-poster.webp",
    width: 1600,
    height: 900,
    alt: "Close view of white roses and glowing candlelight along a decorated wedding reception table",
    credit: "Mixkit Free Stock Video",
    source:
      "https://mixkit.co/free-stock-video/sequence-of-a-decorated-wedding-table-5224/",
    permission: "Mixkit Stock Video Free License, checked 23 December 2026",
    status: "preview",
    focal: "50% 50%",
  },
  credit: "Mixkit Free Stock Video",
  source:
    "https://mixkit.co/free-stock-video/sequence-of-a-decorated-wedding-table-5224/",
  permission: "Mixkit Stock Video Free License, checked 23 December 2026",
  status: "preview",
  label: "Candlelit wedding reception table with white florals and gold accents",
};
