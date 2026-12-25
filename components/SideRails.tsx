"use client";
import { usePathname } from "next/navigation";
import AdBanner from "./AdBanner";

// Ads in the empty space on both sides of the page, from the top of the page to the bottom. They are part of the page,
// so they scroll with it and the next banner comes into view as you scroll. Each banner loads only when it comes
// near the screen; the rest are clipped by the page height.
const COLS = 40; // more than any page needs; the extra ones are cut off and never load

function Column({ size, gap }: { size: "160x600" | "160x300"; gap: string }) {
  return (
    <div className={`flex flex-col ${gap}`}>
      {Array.from({ length: COLS }, (_, i) => <AdBanner key={i} size={size} />)}
    </div>
  );
}

export default function SideRails() {
  const path = usePathname() || "/";
  // Home and category pages are 1216px wide, the rest 900px or less, so the rails can start on narrower screens there.
  const wide = path === "/" || path.startsWith("/category");
  const one = wide ? "min-[1600px]:flex" : "min-[1280px]:flex";
  const two = wide ? "min-[1900px]:flex" : "min-[1560px]:flex";
  const rail = (side: string) => (
    <div aria-label="Advertisement" className={`pointer-events-none absolute inset-y-0 ${side} z-10 hidden gap-2 overflow-hidden py-24 ${one}`}>
      <div className="pointer-events-auto"><Column size="160x600" gap="gap-2" /></div>
      <div className={`pointer-events-auto hidden ${two}`}><Column size="160x300" gap="gap-2" /></div>
    </div>
  );
  return (
    <>
      {rail("left-2")}
      {rail("right-2")}
    </>
  );
}
