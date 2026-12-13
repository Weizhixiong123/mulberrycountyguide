import { guides } from './nav';
export type Shot = { src:string; alt:string };
export const HERO = {src:'/icon.png',alt:'A pale face peering out of the dark'};
export const PAGE_IMAGES:Record<string,Shot> = Object.fromEntries(
  Object.values(guides).map(g=>[g.href,{src:'/'+g.icon+'.png',alt:''}])
);
