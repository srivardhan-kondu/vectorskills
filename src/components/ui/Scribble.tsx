"use client";

import type { ReactNode } from "react";
import { useInView } from "@/hooks/useInView";

/**
 * Handwritten accent. One or two phrases a page — never a sentence.
 * Fades in and settles through a 3deg rotation, 300ms, delayed 200ms
 * after the surrounding block enters view.
 */
export function Scribble({
  children,
  size = "md",
  className = "",
}: {
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.15);
  const sizes = { sm: "text-[22px]", md: "text-[26px]", lg: "text-3xl" } as const;

  return (
    <span className={`inline-block ${className}`}>
      <span
        ref={ref}
        style={{ transitionDelay: inView ? "200ms" : "0ms" }}
        className={`inline-block font-hand font-bold text-brand-strong transition-[opacity,transform] duration-300 ease-out ${
          sizes[size]
        } ${inView ? "rotate-0 opacity-100" : "rotate-3 opacity-0"}`}
      >
        {children}
      </span>
    </span>
  );
}
