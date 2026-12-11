// The business logo (traced from the original artwork). Static SVGs in /public, cached by the browser.
// tone="light" is the white version for dark backgrounds.
const RATIO = 5.302; // width ÷ height of logo.svg

export function BrandLogo({ tone = "dark", height = 44, className = "" }: { tone?: "dark" | "light"; height?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- plain SVG, nothing for next/image to optimise
    <img
      src={tone === "light" ? "/logo-light.svg" : "/logo.svg"}
      alt="Whitsunday Junk Removal"
      width={Math.round(height * RATIO)}
      height={height}
      decoding="async"
      className={`block w-auto max-w-full ${className}`}
      style={{ height }}
    />
  );
}
