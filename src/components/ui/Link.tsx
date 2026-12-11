import NextLink, { type LinkProps as NextLinkProps } from "next/link";
import { cn } from "@/lib/cn";
import { buttonVariantClasses, pillButtonBase, type ButtonVariant } from "@/components/ui/Button";

export interface AppLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: NextLinkProps["href"];
  external?: boolean;
  pillVariant?: ButtonVariant;
}

export function AppLink({
  href,
  external,
  pillVariant,
  className,
  children,
  ...props
}: AppLinkProps) {
  const isExternal =
    external ?? (typeof href === "string" && /^https?:\/\//i.test(href));

  const resolvedClass = cn(
    pillVariant
      ? cn(pillButtonBase, buttonVariantClasses[pillVariant])
      : "transition-colors duration-200 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-cherry-red)]",
    className
  );

  if (isExternal && typeof href === "string") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={resolvedClass}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <NextLink href={href} className={resolvedClass} {...props}>
      {children}
    </NextLink>
  );
}

