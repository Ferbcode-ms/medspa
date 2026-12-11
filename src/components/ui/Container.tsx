import { cn } from "@/lib/cn";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "full" | "wide" | "editorial";
}

const sizeClasses: Record<NonNullable<ContainerProps["size"]>, string> = {
  full: "w-full px-4 md:px-8",
  wide: "mx-auto w-full max-w-[1440px] px-4 md:px-8 lg:px-12",
  editorial: "mx-auto w-full max-w-[580px] px-4 md:px-0",
};

export function Container({
  size = "wide",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div className={cn(sizeClasses[size], className)} {...props}>
      {children}
    </div>
  );
}

