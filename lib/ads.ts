// A-ADS units, one per banner size (from the A-ADS dashboard).
export const AADS_UNITS = {
  "728x90": "2466090",
  "468x60": "2466092",
  "320x50": "2466094",
  "300x250": "2466095",
  "120x600": "2466096",
  "125x125": "2466097",
};

export type AdSize = keyof typeof AADS_UNITS;

export const aadsSrc = (size: AdSize) => `https://ad.a-ads.com/${AADS_UNITS[size]}/?size=${size}`;

// Set NEXT_PUBLIC_AD_PREVIEW=1 to see empty boxes where the ads will go.
export const AD_PREVIEW = process.env.NEXT_PUBLIC_AD_PREVIEW === "1";
