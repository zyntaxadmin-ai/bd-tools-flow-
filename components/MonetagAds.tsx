import Script from "next/script";

// Monetag ad tags (multitag, onclick, push, in-page push, vignette), loaded on every page from the root layout.
// To turn them all off without a code change, set NEXT_PUBLIC_MONETAG=off in Vercel and redeploy.
export default function MonetagAds() {
  if (process.env.NEXT_PUBLIC_MONETAG === "off") return null;
  return (
    <>
      <Script id="mt-multitag" src="https://quge5.com/88/tag.min.js" data-zone="326876" data-cfasync="false" strategy="afterInteractive" />
      <Script id="mt-onclick" src="https://al5sm.com/tag.min.js" data-zone="12553647" strategy="afterInteractive" />
      <Script id="mt-push" src="https://5gvci.com/act/files/tag.min.js?z=12553651" data-cfasync="false" strategy="afterInteractive" />
      <Script id="mt-inpage-push" src="https://nap5k.com/tag.min.js" data-zone="12553653" strategy="afterInteractive" />
      <Script id="mt-vignette" src="https://n6wxm.com/vignette.min.js" data-zone="12553662" strategy="afterInteractive" />
    </>
  );
}
