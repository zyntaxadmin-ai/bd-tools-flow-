import AdBanner from "./AdBanner";

// Full-width banner: 728x90 on tablets and desktops, 320x50 on phones. Only the one that fits the screen loads.
export default function AdSlot(_props: { label: string }) {
  return (
    <div className="flex justify-center" aria-label="Advertisement">
      <div className="hidden md:block"><AdBanner size="728x90" /></div>
      <div className="md:hidden"><AdBanner size="320x50" /></div>
    </div>
  );
}
