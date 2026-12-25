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

// Tall banners that fill the empty space on both sides of the page on wide screens. They stay in view while scrolling.
// First column: 160x600. On wider screens a second column adds two 160x300. "wide" is for the full-width home and
// category pages, "narrow" for the 900px tool and article pages.
export function AdSides({ variant = "wide" }: { variant?: "wide" | "narrow" } = {}): ReactNode {
  const one = variant === "wide" ? "min-[1600px]:flex" : "min-[1280px]:flex";
  const two = variant === "wide" ? "min-[1900px]:flex" : "min-[1560px]:flex";
  const rail = (side: string) => (
    <div className={`fixed ${side} top-24 z-10 hidden gap-2 ${one}`} aria-label="Advertisement">
      <AdBanner size="160x600" />
      <div className={`hidden flex-col gap-2 ${two}`}>
        <AdBanner size="160x300" />
        <AdBanner size="160x300" />
      </div>
    </div>
  );
  return (
    <>
      {rail("left-2")}
      {rail("right-2")}
    </>
  );
}

// Home page extras: the native banner.
export function StaticAds(): ReactNode {
  return <NativeBanner className="mx-auto my-3 max-w-[1216px] px-4" />;
}
