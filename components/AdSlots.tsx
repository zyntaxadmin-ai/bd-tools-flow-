// Banner placeholders. The old A-ADS and AdSense banners are removed; only Monetag ads are used now (see MonetagAds.tsx).
// These render nothing. When you have a Monetag banner zone, put its tag inside the component you want it in.
import type { ReactNode } from "react";
type Props = { sizes?: string[]; className?: string };
export function AdRow(_props: Props): ReactNode { return null; }
export function AdSides(): ReactNode { return null; }
export function StaticAds(): ReactNode { return null; }
