import type { ComponentPropsWithoutRef, ReactNode } from "react";

/** The default surface: 2px drawn ink outline, generous radius. */
export function Card({
  children,
  className = "",
  tone = "raised",
  ...rest
}: {
  children: ReactNode;
  className?: string;
  tone?: "raised" | "tint" | "ink" | "sunken";
} & Omit<ComponentPropsWithoutRef<"div">, "className" | "children">) {
  const tones = {
    raised: "bg-paper-raised border-ink",
    tint: "bg-brand-tint border-ink",
    ink: "bg-ink border-ink",
    sunken: "bg-paper-sunken border-line-strong",
  } as const;

  return (
    <div className={`border-2 rounded-card ${tones[tone]} ${className}`} {...rest}>
      {children}
    </div>
  );
}

/** The small tracked orange label that opens every section. */
export function SectionLabel({
  children,
  onInk = false,
}: {
  children: ReactNode;
  onInk?: boolean;
}) {
  return (
    <p
      className={`mb-3 text-xs font-bold tracking-[0.12em] uppercase ${
        onInk ? "text-brand" : "text-brand-strong"
      }`}
    >
      {children}
    </p>
  );
}

export function Pill({
  children,
  tone = "outline",
  className = "",
}: {
  children: ReactNode;
  tone?: "outline" | "brand" | "ink" | "outline-dark";
  className?: string;
}) {
  const tones = {
    outline: "border-ink text-ink bg-paper-raised",
    "outline-dark": "border-line-dark text-ink-inverse bg-transparent",
    brand: "border-ink text-ink bg-brand",
    ink: "border-ink text-paper bg-ink",
  } as const;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold tracking-[0.06em] uppercase ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

/** Handwritten accent. One or two phrases a page — never a sentence. */
export function Scribble({
  children,
  size = "md",
  className = "",
}: {
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = { sm: "text-[22px]", md: "text-[26px]", lg: "text-3xl" } as const;
  return (
    <span className={`font-hand font-bold text-brand-strong ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
}

export function CheckRow({
  title,
  detail,
}: {
  title: ReactNode;
  detail?: ReactNode;
}) {
  return (
    <li className="flex items-start gap-3.5">
      <svg
        viewBox="0 0 24 24"
        className="mt-1 h-5 w-5 shrink-0 stroke-success"
        fill="none"
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m4 12.5 5 5L20 6.5" />
      </svg>
      <span>
        <span className="block font-bold text-ink">{title}</span>
        {detail ? (
          <span className="block text-[15px] leading-6 text-ink-muted">{detail}</span>
        ) : null}
      </span>
    </li>
  );
}

export function CrossRow({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3.5">
      <svg
        viewBox="0 0 24 24"
        className="mt-1 h-5 w-5 shrink-0 stroke-ink-muted"
        fill="none"
        strokeWidth={2.6}
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M6 6l12 12M18 6 6 18" />
      </svg>
      <span className="text-base leading-6 text-ink-body">{children}</span>
    </li>
  );
}
