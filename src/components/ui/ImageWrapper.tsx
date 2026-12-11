import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/cn";

export interface ImageWrapperProps extends Omit<ImageProps, "alt"> {
  alt: string;
  aspectClassName?: string;
  wrapperClassName?: string;
}

export function ImageWrapper({
  alt,
  aspectClassName,
  wrapperClassName,
  className,
  loading,
  priority,
  ...props
}: ImageWrapperProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[var(--radius-none)]",
        aspectClassName,
        wrapperClassName
      )}
    >
      <Image
        alt={alt}
        priority={priority}
        loading={priority ? undefined : (loading ?? "lazy")}
        className={cn("h-full w-full object-cover", className)}
        {...props}
      />
    </div>
  );
}

