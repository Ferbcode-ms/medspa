import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "outline-dark"
  | "outline-light"
  | "solid-rose"
  | "solid-cherry"
  | "solid-white";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export const buttonVariantClasses: Record<ButtonVariant, string> = {
  "outline-dark":
    "border-[0.5px] border-[var(--brand-pure-black)] bg-[var(--brand-cream-white)] text-[var(--brand-deep-black)] hover:bg-[var(--brand-deep-black)] hover:text-[var(--brand-cream-white)]",
  "outline-light":
    "border-[0.5px] border-[var(--brand-pure-white)] bg-transparent text-[var(--brand-pure-white)] scale-[0.95] hover:scale-100 hover:bg-[var(--brand-pure-white)] hover:text-[var(--brand-deep-black)]",
  "solid-rose":
    "border-0 bg-[var(--brand-old-rose)] text-[var(--brand-cream-white)] hover:opacity-90",
  "solid-cherry":
    "border-0 bg-[var(--brand-cherry-red)] text-[var(--brand-cream-white)] hover:bg-[var(--brand-sand-stone)] hover:text-[var(--brand-deep-black)]",
  "solid-white":
    "border-0 bg-[var(--brand-pure-white)] text-[var(--brand-deep-black)] hover:bg-[var(--brand-cream-white)]",
};

export const pillButtonBase =
  "inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-pill)] px-5 min-[390px]:px-[1.7rem] py-[0.65rem] text-center font-display text-[0.75rem] min-[390px]:text-[0.8rem] font-normal uppercase leading-[1.35] tracking-normal cursor-pointer transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-cherry-red)] disabled:opacity-50 disabled:cursor-not-allowed";

export function Button({
  variant = "outline-dark",
  type = "button",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(pillButtonBase, buttonVariantClasses[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
}

