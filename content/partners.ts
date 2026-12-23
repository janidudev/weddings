/**
 * Partner & collaborator logos sliced from Partner-Wordmarks-Preview.png.
 * Replace or add logo files in public/images/partners/ as new partners are approved.
 */
export type Partner = {
  id: string;
  name: string;
  src: string;
  width: number;
  height: number;
  /** Visual max-height class so stacked crests and wide wordmarks balance optically. */
  heightClass: string;
};

export const partners: Partner[] = [
  {
    id: "galle-face-hotel",
    name: "Galle Face Hotel, Colombo",
    src: "/images/partners/galle-face-hotel.webp",
    width: 445,
    height: 194,
    heightClass: "h-16 sm:h-20",
  },
  {
    id: "tietheknot",
    name: "TieTheKnot Sri Lanka",
    src: "/images/partners/tietheknot.webp",
    width: 315,
    height: 121,
    heightClass: "h-14 sm:h-16",
  },
  {
    id: "the-golden-crown",
    name: "The Golden Crown, Kandy",
    src: "/images/partners/the-golden-crown.webp",
    width: 423,
    height: 179,
    heightClass: "h-16 sm:h-20",
  },
  {
    id: "tingo-films",
    name: "Tingo Films",
    src: "/images/partners/tingo-films.webp",
    width: 333,
    height: 53,
    heightClass: "h-7 sm:h-8",
  },
  {
    id: "hela-creations",
    name: "Hela Creations",
    src: "/images/partners/hela-creations.webp",
    width: 392,
    height: 67,
    heightClass: "h-9 sm:h-11",
  },
];
