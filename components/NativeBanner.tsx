import Script from "next/script";

// Adsterra native banner. The script fills the container with the matching id, so use this once per page.
export default function NativeBanner({ className = "" }: { className?: string }) {
  if (process.env.NEXT_PUBLIC_ADSTERRA === "off") return null;
  return (
    <div className={className}>
      <Script id="adsterra-native" src="https://carwheelcn.com/21/5e3c3171b1bc5b7746ddfc37934384b0" strategy="afterInteractive" async data-cfasync="false" />
      <div id="container-5e3c3171b1bc5b7746ddfc37934384b0" />
    </div>
  );
}
