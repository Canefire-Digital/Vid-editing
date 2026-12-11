import { BrandLogo } from "@/components/brand-logo";

export function Wordmark({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  return <BrandLogo tone={tone} height={42} className={className} />;
}
