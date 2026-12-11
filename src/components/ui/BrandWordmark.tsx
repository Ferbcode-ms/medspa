import { cn } from "@/lib/cn";
import { siteConfig } from "@/config/site";

export function BrandWordmark({
  className,
  label = siteConfig.brandWordmarkText,
}: {
  className?: string;
  label?: string;
}) {
  return (
    <svg
      viewBox="0 0 920 172"
      role="img"
      aria-label={siteConfig.brandName}
      className={cn("block h-auto w-full select-none fill-current", className)}
    >
      <text
        x="0"
        y="142"
        textLength="916"
        lengthAdjust="spacingAndGlyphs"
        style={{
          fontFamily: "var(--font-wordmark), Georgia, serif",
          fontSize: "178px",
          fontWeight: 500,
          letterSpacing: "-0.02em",
        }}
      >
        {label}
      </text>
    </svg>
  );
}

export function WaveMonogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 16"
      fill="none"
      aria-hidden="true"
      className={cn("h-3 w-5 shrink-0", className)}
    >
      <path
        d="M2 10C6 3 11 3 16 10C21 17 26 17 30 10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M2 6C6 -1 11 -1 16 6C21 13 26 13 30 6"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
}

