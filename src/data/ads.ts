// Ad network settings (Adsterra-style iframe zones served from `host`).
// Every site gets its OWN zone keys from the user. Leave `enabled: false` until they're filled in.
// The same key may be used in several slots on a page (e.g. both skyscrapers).
export type Banner = { key: string; width: number; height: number };

export const ADS = {
  enabled: false,
  host: 'https://bauval.org',
  nativeKey: '',
  leaderboard: { key: '', width: 728, height: 90 },
  mobile: { key: '', width: 320, height: 50 },
  rectangle: { key: '', width: 300, height: 250 },
  /** 160x600 side banners on wide screens. Empty key = not shown. */
  skyscraper: { key: '', width: 160, height: 600 },
} satisfies {
  enabled: boolean;
  host: string;
  nativeKey: string;
  leaderboard: Banner;
  mobile: Banner;
  rectangle: Banner;
  skyscraper: Banner;
};
