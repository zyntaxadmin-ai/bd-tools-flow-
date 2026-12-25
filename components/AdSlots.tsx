// Adsterra banner placeholders used across the pages. (Monetag ads are separate, see MonetagAds.tsx.)
import type { ReactNode } from "react";
import AdBanner from "./AdBanner";
import NativeBanner from "./NativeBanner";

type Props = { sizes?: string[]; className?: string; wide?: boolean };

// A row of banners. "wide" is for the full-width pages (home, category): on big screens it puts a second banner beside the
// first so the row has no empty space. 300x250 rows show one box on phones, two on tablets and up to four on wide screens.
export function AdRow({ sizes, className = "", wide = false }: Props): ReactNode {
  const box = sizes?.includes("300x250");
  return (
    <div className={`flex flex-wrap justify-center gap-1 ${className}`} aria-label="Advertisement">
      {box ? (
        <>
          <AdBanner size="300x250" />
          <div className="hidden md:block"><AdBanner size="300x250" /></div>
          {wide && <div className="hidden lg:block"><AdBanner size="300x250" /></div>}
          {wide && <div className="hidden xl:block"><AdBanner size="300x250" /></div>}
        </>
      ) : (
        <>
          <div className="hidden md:block"><AdBanner size="728x90" /></div>
          <div className="md:hidden"><AdBanner size="320x50" /></div>
          {wide && <div className="hidden xl:block"><AdBanner size="468x60" /></div>}
        </>
      )}
    </div>
  );
}

// Home page extras: the native banner.
export function StaticAds(): ReactNode {
  return <NativeBanner className="mx-auto my-3 max-w-[1216px] px-4" />;
}
