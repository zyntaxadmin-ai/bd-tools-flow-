import Script from "next/script";

// Adsterra page-wide tags (social bar, popunder), loaded on every page from the root layout.
// To turn them off without a code change, set NEXT_PUBLIC_ADSTERRA=off in Vercel and redeploy.
export default function AdsterraAds() {
  if (process.env.NEXT_PUBLIC_ADSTERRA === "off") return null;
  return (
    <>
      <Script id="adsterra-socialbar" src="https://carwheelcn.com/14/d4b752327e3531d3a8eab6d4f3f51f9e" data-cfasync="false" strategy="afterInteractive" />
      <Script id="adsterra-popunder" src="https://sufae.com/1/c26bb86c84a92879a38d1f16ba545c2c" data-cfasync="false" strategy="afterInteractive" />
    </>
  );
}
