// Ad network settings (Adsterra-style iframe zones served from `host`).
// Every site gets its OWN zone keys from the user. Leave `enabled: false` until they're filled in.
// The same key may be used in several slots on a page (e.g. both skyscrapers).
export type Banner = { key: string; width: number; height: number };

export const ADS = {
  enabled: true,
  host: 'https://bauval.org',
  nativeKey: 'eca66e1f2ecf139534e206060eb37e34',
  leaderboard: { key: '83fc318809a724bb7e569ff54b12e7e3', width: 728, height: 90 },
  mobile: { key: 'b7a62d592458685a39b0229fcf9bfcf2', width: 320, height: 50 },
  rectangle: { key: '1c426e34b3a37a86a0b4076ca3f18460', width: 300, height: 250 },
  /** 160x600 side banners on wide screens. Empty key = not shown. */
  skyscraper: { key: 'a9f7e2d8c5a8466508170482cd923b51', width: 160, height: 600 },
} satisfies {
  enabled: boolean;
  host: string;
  nativeKey: string;
  leaderboard: Banner;
  mobile: Banner;
  rectangle: Banner;
  skyscraper: Banner;
};
