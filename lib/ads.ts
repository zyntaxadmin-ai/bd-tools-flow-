// Adsterra banner keys, from the banner codes in the Adsterra dashboard.
// A size with an empty key shows nothing.
export const ADSTERRA_KEYS = {
  "728x90": "3af04973409712dcdc290240d082629a",
  "468x60": "9d5953426903dde23958dc2c4ad08d03",
  "320x50": "a2485663ad1730fc30ac4ab91c953b36",
  "300x250": "51e729326af36fc9fc37869c4a9b325a",
  "160x300": "83df76c33553b8a3e1f0c2a9ea968c42",
  "160x600": "4da9919a1ed6248a75f9f8b5564c398c",
};

export type AdSize = keyof typeof ADSTERRA_KEYS;

// A-ADS units by size. A size listed here uses A-ADS; any other size still uses Adsterra.
export const AADS_UNITS: Partial<Record<AdSize, string>> = {
  "728x90": "2466090",
};
export const aadsSrc = (size: AdSize) => `https://ad.a-ads.com/${AADS_UNITS[size]}/?size=${size}`;

export const bannerSrc = (key: string) => `https://carwheelcn.com/22/${key}`;
export const NATIVE_KEY = "5e3c3171b1bc5b7746ddfc37934384b0";
export const NATIVE_SRC = `https://carwheelcn.com/21/${NATIVE_KEY}`;
export const POPUNDER_SRC = "https://sufae.com/1/c26bb86c84a92879a38d1f16ba545c2c";
export const SOCIAL_BAR_SRC = "https://carwheelcn.com/14/d4b752327e3531d3a8eab6d4f3f51f9e";

// Set NEXT_PUBLIC_AD_PREVIEW=1 to see empty boxes where the ads will go.
export const AD_PREVIEW = process.env.NEXT_PUBLIC_AD_PREVIEW === "1";
