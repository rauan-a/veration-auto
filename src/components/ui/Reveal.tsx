"use client";

import { createElement, ReactNode } from "react";
import { useReveal } from "@/hooks/useReveal";

export function Reveal({
  children,
  delay = 0,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "span" | "li" | "article";
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return createElement(
    as,
    {
      ref,
      className: `${className} ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } transition-all duration-700 ease-out`,
      style: { transitionDelay: visible ? `${delay}ms` : "0ms" },
    },
    children
  );
}
