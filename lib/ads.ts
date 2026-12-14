// Adsterra banner keys. Paste the "key" from each banner code in the Adsterra dashboard.
// A size with an empty key shows nothing.
export const ADSTERRA_KEYS = {
  "728x90": "", // wide banner, tablet and desktop
  "468x60": "", // fills the space beside 728x90
  "320x50": "", // wide banner, phone
  "300x250": "", // box
  "160x600": "", // left and right side, large screens
};

export type AdSize = keyof typeof ADSTERRA_KEYS;

// The script address in your banner code is https://<this host>/<key>/invoke.js
export const ADSTERRA_HOST = "www.highperformanceformat.com";

// Set NEXT_PUBLIC_AD_PREVIEW=1 to see empty boxes where the ads will go.
export const AD_PREVIEW = process.env.NEXT_PUBLIC_AD_PREVIEW === "1";
