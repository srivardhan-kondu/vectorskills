import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "dark" | "ghost";
type Size = "md" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 font-bold rounded-btn border-2 transition-[transform,box-shadow,background-color,color] duration-[80ms] ease-out no-underline";

const variants: Record<Variant, string> = {
  /* Orange fill + INK text. White on this orange is 2.9:1 and fails AA. */
  primary:
    "bg-brand text-ink border-ink shadow-stamp hover:-translate-y-0.5 hover:shadow-stamp-lg active:translate-y-1 active:shadow-none",
  secondary:
    "bg-transparent text-ink border-ink hover:bg-brand-tint active:translate-y-0.5",
  dark: "bg-ink text-paper border-ink hover:bg-black active:translate-y-0.5",
  ghost:
    "bg-transparent text-brand-strong border-transparent underline hover:text-ink active:translate-y-0.5",
};

const sizes: Record<Size, string> = {
  md: "px-6 py-[15px] text-base",
  sm: "px-5 py-3 text-[15px]",
};

type BaseProps = {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = BaseProps & { href: string } & Omit<
    ComponentProps<typeof Link>,
    "href" | "className" | "children"
  >;
type ButtonAsButton = BaseProps & { href?: undefined } & Omit<
    ComponentProps<"button">,
    "className" | "children"
  >;

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const {
    variant = "primary",
    size = "md",
    fullWidth = false,
    className = "",
    children,
    ...rest
  } = props;

  const classes = [
    base,
    variants[variant],
    sizes[size],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if ("href" in props && props.href) {
    const { href, ...linkRest } = rest as ButtonAsLink;
    return (
      <Link href={href} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ComponentProps<"button">)}>
      {children}
    </button>
  );
}
