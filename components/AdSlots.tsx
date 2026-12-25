// Adsterra banner placeholders used across the pages. (Monetag ads are separate, see MonetagAds.tsx.)
import type { ReactNode } from "react";
import AdBanner from "./AdBanner";
import NativeBanner from "./NativeBanner";

type Props = { sizes?: string[]; className?: string };

// A row banner. 300x250 when asked for, otherwise 468x60 on tablets and desktops and 320x50 on phones.
export function AdRow({ sizes, className = "" }: Props): ReactNode {
  const box = sizes?.includes("300x250");
  return (
    <div className={`flex justify-center ${className}`} aria-label="Advertisement">
      {box ? (
        <AdBanner size="300x250" />
      ) : (
        <>
          <div className="hidden md:block"><AdBanner size="728x90" /></div>
          <div className="md:hidden"><AdBanner size="320x50" /></div>
        </>
      )}
    </div>
  );
}

// Tall banners that stay beside the page on very wide screens. "wide" = 160x600 for the full-width home page,
// "narrow" = 160x300 for the 900px tool and article pages.
export function AdSides({ variant = "wide" }: { variant?: "wide" | "narrow" } = {}): ReactNode {
  const size = variant === "wide" ? "160x600" : "160x300";
  const show = variant === "wide" ? "min-[1600px]:block" : "min-[1280px]:block";
  return (
    <>
      <div className={`fixed left-2 top-24 z-10 hidden ${show}`} aria-label="Advertisement"><AdBanner size={size} /></div>
      <div className={`fixed right-2 top-24 z-10 hidden ${show}`} aria-label="Advertisement"><AdBanner size={size} /></div>
    </>
  );
}

// Home page extras: the native banner.
export function StaticAds(): ReactNode {
  return <NativeBanner className="mx-auto my-3 max-w-[1216px] px-4" />;
}
