import { ADSTERRA_KEYS, bannerSrc, type AdSize } from "@/lib/ads";

// The page inside each banner iframe. A real address on our own domain, so the ad script
// can read where it is running (an inline srcDoc frame only reports "about:srcdoc").
export function GET(request: Request) {
  const size = new URL(request.url).searchParams.get("size") ?? "";
  if (!Object.prototype.hasOwnProperty.call(ADSTERRA_KEYS, size)) return new Response("Not found", { status: 404 });
  const key = ADSTERRA_KEYS[size as AdSize];
  const [width, height] = size.split("x").map(Number);
  const html = `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><body style="margin:0"><script>atOptions={key:"${key}",format:"iframe",height:${height},width:${width},params:{}};</script><script data-cfasync="false" src="${bannerSrc(key)}"></script></body>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
