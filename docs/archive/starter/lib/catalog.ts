import { offers } from "./site";
export const slugs = offers.map((o) => o.slug) as [string, ...string[]];
export type Service = {
  slug: string;
  title: string;
  category: string;
  description: string;
  revision: number;
};
