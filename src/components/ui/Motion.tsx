"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useInView } from "@/hooks/useInView";

/** Heading block reveal: fades + rises 12px over 240ms once on scroll-in. */
export function Reveal({
  children,
  className = "",
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`transition-[opacity,transform] duration-[240ms] ease-out ${
        inView ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/** Staggered card grid: rises 12px + fades, 60ms apart, capped at 5 steps. */
export function StaggerGrid({
  children,
  className = "",
}: {
  children: ReactNode[];
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.1);

  return (
    <div ref={ref} className={className}>
      {children.map((child, i) => {
        const delay = Math.min(i, 4) * 60;
        return (
          <div
            key={i}
            style={{ transitionDelay: inView ? `${delay}ms` : "0ms" }}
            className={`transition-[opacity,transform] duration-[240ms] ease-out ${
              inView ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
          >
            {child}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Logo arc punctuation drawn under section headings via stroke-dashoffset
 * when the heading scrolls into view.
 */
export function SwooshUnderline({
  className = "",
  onInk = false,
}: {
  className?: string;
  onInk?: boolean;
}) {
  const { ref, inView } = useInView<SVGSVGElement>(0.2);

  return (
    <svg
      ref={ref}
      viewBox="0 0 184 18"
      fill="none"
      aria-hidden="true"
      className={`mt-2.5 h-3.5 w-36 ${className}`}
    >
      <path
        d="M4 11 Q 92 19 180 5"
        stroke={onInk ? "#f87000" : "#f87000"}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeDasharray="190"
        strokeDashoffset={inView ? 0 : 190}
        style={{
          transition: "stroke-dashoffset 400ms cubic-bezier(0.22, 1, 0.36, 1) 120ms",
        }}
      />
    </svg>
  );
}

/** Horizontal progress bar filling from 0 on mount via GPU-composited scaleX. */
export function AnimatedProgressBar({
  value,
  className = "",
  barClassName = "bg-brand",
}: {
  value: number;
  className?: string;
  barClassName?: string;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setMounted(true);
      return;
    }
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div
      className={`h-full w-full origin-left transition-transform duration-300 ease-out ${barClassName} ${className}`}
      style={{ transform: `scaleX(${mounted ? clamped / 100 : 0})` }}
    />
  );
}

/** Dashboard SVG progress ring drawing 0 -> value% via stroke-dashoffset over 800ms. */
export function ProgressRing({
  progress,
  subtitle,
}: {
  progress: number;
  subtitle: string;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setMounted(true);
      return;
    }
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const circumference = 389;
  const clamped = Math.max(0, Math.min(100, progress));
  const targetOffset = circumference * (1 - clamped / 100);

  return (
    <svg
      viewBox="0 0 150 150"
      className="mx-auto mb-4 block h-[150px] w-[150px]"
      role="img"
      aria-label={`${clamped} percent of the course complete`}
    >
      <circle
        cx="75"
        cy="75"
        r="62"
        fill="none"
        stroke="#F6EFE7"
        strokeWidth="16"
      />
      <circle
        cx="75"
        cy="75"
        r="62"
        fill="none"
        stroke="#F87000"
        strokeWidth="16"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={mounted ? targetOffset : circumference}
        transform="rotate(-90 75 75)"
        style={{
          transition:
            "stroke-dashoffset 800ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
      <text
        x="75"
        y="80"
        textAnchor="middle"
        className="fill-ink text-[34px] font-extrabold"
      >
        {clamped}%
      </text>
      <text
        x="75"
        y="101"
        textAnchor="middle"
        className="fill-ink-muted text-[13px] font-semibold"
      >
        {subtitle}
      </text>
    </svg>
  );
}
