import { cn } from "@/lib/cn";

export interface SectionProps extends React.ComponentPropsWithRef<"section"> {
  surface?: "cream" | "cherry" | "transparent";
  hairlineTop?: boolean;
  hairlineBottom?: boolean;
}

const surfaceClasses: Record<NonNullable<SectionProps["surface"]>, string> = {
  cream: "bg-[var(--brand-cream-white)] text-[var(--brand-deep-black)]",
  cherry: "bg-[var(--brand-cherry-red)] text-[var(--brand-cream-white)]",
  transparent: "bg-transparent text-inherit",
};

export function Section({
  surface = "cream",
  hairlineTop = false,
  hairlineBottom = false,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "relative w-full",
        surfaceClasses[surface],
        hairlineTop && "border-t-[0.5px] border-[var(--border-hairline)]",
        hairlineBottom && "border-b-[0.5px] border-[var(--border-hairline)]",
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}

