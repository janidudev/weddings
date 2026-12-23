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
  /** Ultra-tiny inline WebP placeholder for instant perceived paint. */
  blur: string;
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
  blur = "",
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
    blur,
  };
}

export const images = {
  mandapAisle: unsplash(
    "mandap-aisle",
    1600,
    1041,
    "XGeKyTG6U6A",
    "Vidit Goswami",
    "White floral mandap at the end of a flower-lined aisle, with misty hills behind",
    "50% 56%",
  "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAADQAQCdASoMAAgABIB0JQAAXO/Rod7NgAD+34T9Fmb2hbhknTtRDlt0erpGGAAA",
  ),
  /** Same photograph, cropped for phones. */
  mandapAislePortrait: unsplash(
    "mandap-aisle-portrait",
    960,
    1200,
    "XGeKyTG6U6A",
    "Vidit Goswami",
    "White floral mandap at the end of a flower-lined aisle, with misty hills behind",
    "50% 56%",
  "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAADQAQCdASoMAA8ABIB0JQAAXLUGMkZ+AAD+6nwS947OE9lg3NO53w3SGTTRCQAA",
  ),
  gardenReception: unsplash(
    "garden-reception",
    1440,
    961,
    "OjJ2r2Qq92I",
    "Jonathan Borba",
    "Reception tables in dark green linen with white flowers and cane-backed chairs",
    "55% 60%",
  "data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAACwAQCdASoMAAgABIB0JYwAAlKq8WwAAPzZI5UzsfgQ7RMSSSIbxOabiKAAAA==",
  ),
  ceremonyGuests: unsplash(
    "ceremony-guests",
    1440,
    959,
    "uWhkxiSN_KE",
    "Anthony Lim",
    "Guests seen from behind as they gather around a draped canopy at a ceremony in Jaffna",
    "50% 60%",
  "data:image/webp;base64,UklGRjYAAABXRUJQVlA4ICoAAACwAQCdASoMAAgABIB0JaQAApwNIdcAAP6JqeSWYYH7ppAzZLWwtHMIAAA=",
  ),
  sareeBack: unsplash(
    "saree-back",
    960,
    1440,
    "DSnj1JWUyYA",
    "Anthony Lim",
    "Guest in a brocade saree with flowers in her hair, watching a ceremony in Jaffna",
    "45% 65%",
  "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAAAQBACdASoMABIAPyl8tlIuJ6UisAgBwCUJaQAAXlUlZXf+cAZCQTfwgAD5KlHifR27M4QYMsQUjJySFTRx1pFEPSSP3RwA",
  ),
  gardenDrapes: unsplash(
    "garden-drapes",
    1440,
    1047,
    "XpD0jsGLUzY",
    "Anthony Lim",
    "Orange and green fabric tied through the branches of a mango tree and lifting in the wind",
    "20% 60%",
  "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAACwAQCdASoMAAkABIB0JYgCdADYC1QAAPizCYyqhO99+qWDS311mBX1yfo/2t+gAAA=",
  ),
  hennaCircle: unsplash(
    "henna-circle",
    1440,
    959,
    "gfVofr15ICc",
    "Vitaliy Lyubezhanin",
    "Hands covered in fresh henna reaching together over yellow and gold fabric",
    "60% 50%",
  "data:image/webp;base64,UklGRkAAAABXRUJQVlA4IDQAAADQAQCdASoMAAgABIB0JbACdACRwg1yAADidhuo/yaC0AtI+MWJQPh3vth9eOGdtop/KAAA",
  ),
  hennaHands: unsplash(
    "henna-hands",
    960,
    1440,
    "t2mrOFP0DoM",
    "Anthony Lim",
    "Hands with a round henna design and gold bangles resting on a beaded saree",
    "50% 60%",
  "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAAAwAwCdASoMABIAPyl8tVIuJ6UisAgBwCUJZgCdACHMCpk4AP6YSJaHAaUHYoBN7w+YgCNPMymdpZ0t4vozcu/b2n3ID3g1DQB0uAAA",
  ),
  shorelineChairs: unsplash(
    "shoreline-chairs",
    960,
    1206,
    "Sn7DQPsUIp0",
    "Shing",
    "Rows of ceremony chairs and flower stands set out under trees beside the sea",
    "50% 72%",
  "data:image/webp;base64,UklGRj4AAABXRUJQVlA4IDIAAACQAQCdASoMAA8ABIB0JQAATQhduYAA/tS2HtNMic3jzyj3F9kGCpkAjcXMTuJmJ2gAAA==",
  ),
  ballroom: unsplash(
    "ballroom",
    1440,
    931,
    "m8YjB0noWiY",
    "Ibrahim Boran",
    "Ballroom set with round tables beneath glass chandeliers",
    "50% 65%",
  "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACwAQCdASoMAAgABIB0JZgCdACAl4gAAPvyd876pz/1PPn3qSflAZ+mygaxAAAA",
  ),
  menuCard: unsplash(
    "menu-card",
    1440,
    959,
    "rJmHAfLiv8E",
    "Filipp Romanovski",
    "Guest reading a printed menu at a formal dinner table",
    "40% 50%",
  "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAADwAQCdASoMAAgABIB0JYgCdADcJy2O0AAA/pgt36XpDlRd8T7hLDXxqkRcC/zpBSFpzAAAAAA=",
  ),
  stringLightTable: unsplash(
    "string-light-table",
    960,
    1440,
    "rng4Glt1YoY",
    "Lachlan Rennie",
    "Long dinner table under string lights and palm trees at dusk",
    "50% 62%",
  "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAABQBACdASoMABIAPyl+tVIuKCUisAgBwCUJZQDA3CL9NTvpuzDSVIZlXxgAAP6/MGko4D4/sx7Fv5bXhnncu1OBZf1/O6tGgAA=",
  ),
  candleTable: unsplash(
    "candle-table",
    960,
    1440,
    "XRGQe2ySvsM",
    "tabitha turner",
    "Garden table laid with taper candles, greenery and coloured glass",
    "50% 60%",
  "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAACwAwCdASoMABIAPyl+tlKuKCUisAgBwCUJYgCdABts0s3s/MwZwAD+2Vots0Kqd4g1wC/eO8FWBwUP5MzHCdCcearhXoFY8CVt8f02h5AAAA==",
  ),
  greenLinenTable: unsplash(
    "green-linen-table",
    1440,
    960,
    "5ssvWJ_96-4",
    "Jose Marroquin",
    "Round table in a marquee with a sage green runner and white flowers",
    "50% 55%",
  "data:image/webp;base64,UklGRjIAAABXRUJQVlA4ICYAAADQAQCdASoMAAgABIB0JZQCdADdaycAQAD92Wd/8B8/t/X3gwcoAA==",
  ),
  goldNecklace: unsplash(
    "gold-necklace",
    960,
    1440,
    "q32kTYCAUcU",
    "Anthony Lim",
    "Close view of a gold pendant necklace worn with a dark green saree",
    "50% 60%",
  "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAADwAwCdASoMABIAPyl+tlIuKCUisAgBwCUJZACw7B6tAeLBnzkIA4QAAP7QatvvpqBr2AZ3MjjrzCcnz7S04LLi5utbAWk96i2V/np1jo94X0HVSQr1HokAAAA=",
  ),
  poolsideTables: unsplash(
    "poolside-tables",
    960,
    1440,
    "a-table-set-for-a-wedding-with-a-pool-in-the-background-SIkMbOxnsPo",
    "Lachlan Rennie",
    "Poolside dinner table with blush linen napkins, garden roses and warm fairy lights at dusk",
    "50% 58%",
  "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAABQAwCdASoMABIAPyl+uFKuKCWisAgBwCUJZwAASjyKCNUggAD+v+tCLiW33LIRWmnyYbqyzQmtlJEa/451L0BVQ/QAAA==",
  ),
  candlelitBanquet: unsplash(
    "candlelit-banquet",
    960,
    1440,
    "a-long-table-with-a-bunch-of-candles-on-it-tXQKzLpfnHs",
    "Alin Gavriliuc",
    "Gilded candelabras and tall ivory taper candles down the length of an evening banquet table",
    "50% 52%",
  "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAAAQBACdASoMABIAPyl+tVIuKCUisAgBwCUJZACdMoR4GCWLhSluMMT8cAD+zYCOttQ25/i2A/Yh10rvQoVjmXJSTUA56Ou5GZgUDiOVk+gMR5QA",
  ),
  floralTablescape: unsplash(
    "floral-tablescape",
    1440,
    960,
    "wedding-reception-tables-with-floral-centerpieces-wYWeVmlGWHM",
    "Mathis Payet Descombes",
    "Round wedding reception tables dressed in white linen with abundant rose and hydrangea arrangements",
    "50% 62%",
  "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACwAQCdASoMAAgABIB0JYgCdACkha9AAPZR0XrwrV/suQZ+k3xXXJ+l143RXAAA",
  ),
  chandelierStage: unsplash(
    "chandelier-stage",
    1440,
    960,
    "elegant-event-stage-with-white-flowers-chandeliers-and-dramatic-lighting-PqQv59GJUpc",
    "HACA Wedding Film",
    "Lush botanical reception canopy with crystal chandeliers and dramatic evening spotlights",
    "50% 45%",
  "data:image/webp;base64,UklGRjQAAABXRUJQVlA4ICgAAACQAQCdASoMAAgABIB0JaQAAltAlAAA/u9ZzQSAPyPxEmfeiY3IwAAA",
  ),
} satisfies Record<string, SiteImage>;

export const ambientVideo: SiteVideo = {
  src: "/videos/preview/wedding-table-ambient.mp4",
  poster: {
    src: "/images/preview/wedding-table-poster.webp",
    width: 1280,
    height: 720,
    alt: "Close view of white roses and glowing candlelight along a decorated wedding reception table",
    credit: "Mixkit Free Stock Video",
    source:
      "https://mixkit.co/free-stock-video/sequence-of-a-decorated-wedding-table-5224/",
    permission: "Mixkit Stock Video Free License, checked 23 December 2026",
    status: "preview",
    focal: "50% 50%",
    blur: "data:image/webp;base64,UklGRjQAAABXRUJQVlA4ICgAAACwAQCdASoMAAcABIB0JQBOgBtmBJx0APtd0llndZN59MorGYlGgAAA",
  },
  credit: "Mixkit Free Stock Video",
  source:
    "https://mixkit.co/free-stock-video/sequence-of-a-decorated-wedding-table-5224/",
  permission: "Mixkit Stock Video Free License, checked 23 December 2026",
  status: "preview",
  label: "Candlelit wedding reception table with white florals and gold accents",
};
