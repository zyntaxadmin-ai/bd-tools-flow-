"use client";
import { useEffect, useRef, useState } from "react";

// Adsterra banner zones. Each one runs inside its own iframe, because every zone sets the same global (atOptions);
// putting two of them straight into one page would make them overwrite each other.
const ZONES = {
  "468x60": { key: "9d5953426903dde23958dc2c4ad08d03", w: 468, h: 60 },
  "300x250": { key: "51e729326af36fc9fc37869c4a9b325a", w: 300, h: 250 },
  "160x300": { key: "83df76c33553b8a3e1f0c2a9ea968c42", w: 160, h: 300 },
  "160x600": { key: "4da9919a1ed6248a75f9f8b5564c398c", w: 160, h: 600 },
  "320x50": { key: "a2485663ad1730fc30ac4ab91c953b36", w: 320, h: 50 },
  "728x90": { key: "3af04973409712dcdc290240d082629a", w: 728, h: 90 },
} as const;

export type AdSize = keyof typeof ZONES;

const docFor = (key: string, w: number, h: number) =>
  `<!doctype html><html><head><meta charset="utf-8"><base target="_blank"><style>html,body{margin:0;padding:0;background:transparent;overflow:hidden}</style></head><body>` +
  `<script>atOptions={'key':'${key}','format':'iframe','height':${h},'width':${w},'params':{}};</script>` +
  `<script data-cfasync="false" src="https://carwheelcn.com/22/${key}"></script></body></html>`;

// Loads the ad only when its box is on (or near) the screen. A box hidden with display:none never counts as visible,
// so the phone-only and desktop-only slots do not load an ad nobody sees.
export default function AdBanner({ size, className = "" }: { size: AdSize; className?: string }) {
  const z = ZONES[size];
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { setShow(true); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setShow(true); io.disconnect(); }
    }, { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`mx-auto max-w-full overflow-hidden ${className}`} style={{ width: z.w, minHeight: z.h }}>
      {show && (
        <iframe
          title="Advertisement"
          srcDoc={docFor(z.key, z.w, z.h)}
          width={z.w}
          height={z.h}
          scrolling="no"
          style={{ border: 0, display: "block", maxWidth: "100%" }}
        />
      )}
    </div>
  );
}
