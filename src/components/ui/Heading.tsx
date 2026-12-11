import { cn } from "@/lib/cn";

type HeadingLevel = "h1" | "h2" | "h3" | "h4";
type HeadingVariant = "page" | "display" | "statement" | "manifesto" | "section";

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingLevel;
  variant?: HeadingVariant;
}

const variantClasses: Record<HeadingVariant, string> = {
  page: "font-display text-[2rem] md:text-[3rem] font-normal uppercase leading-[1.1]",
  display: "font-display text-[1.5rem] md:text-[2.3rem] font-normal uppercase leading-[1.1]",
  statement: "font-display text-[1.2rem] md:text-[1.5rem] font-normal leading-[1.3]",
  manifesto: "font-display text-[1.125rem] md:text-[1.2rem] font-normal leading-[1.5]",
  section: "font-display text-[1.125rem] md:text-[1.3rem] font-normal leading-[1.5]",
};

export function Heading({
  as: Tag = "h2",
  variant = "display",
  className,
  children,
  ...props
}: HeadingProps) {
  return (
    <Tag className={cn(variantClasses[variant], className)} {...props}>
      {children}
    </Tag>
  );
}

