import { cn } from "@/lib/cn";

export interface SectionLabelProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "eyebrow" | "index" | "meta";
}

const labelVariants: Record<NonNullable<SectionLabelProps["variant"]>, string> = {
  eyebrow: "font-sans text-[0.9rem] md:text-[1rem] font-light uppercase leading-[1.5]",
  index: "font-sans text-[0.75rem] md:text-[0.8rem] font-normal leading-[1.5]",
  meta: "font-display text-[0.75rem] md:text-[0.8rem] font-normal uppercase leading-[1.5]",
};

export function SectionLabel({
  variant = "eyebrow",
  className,
  children,
  ...props
}: SectionLabelProps) {
  return (
    <span className={cn("inline-block", labelVariants[variant], className)} {...props}>
      {children}
    </span>
  );
}

