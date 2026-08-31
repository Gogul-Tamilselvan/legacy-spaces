import { useRef, type ElementType, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect, EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

let registered = false;

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  /** vertical travel in px */
  y?: number;
  /** masked clip reveal, for headline type */
  mask?: boolean;
};

/**
 * Scroll-triggered reveal. Content is visible by default and only hidden
 * once JS confirms motion is allowed, so no-JS and reduced-motion users
 * always see the content.
 */
export function Reveal({
  children,
  as: Tag = "div",
  className,
  delay = 0,
  y = 24,
  mask = false,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!registered) {
      gsap.registerPlugin(ScrollTrigger);
      registered = true;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        mask
          ? { clipPath: "inset(0 0 105% 0)", y: y * 0.6, opacity: 1 }
          : { opacity: 0, y },
        {
          clipPath: "inset(0 0 -5% 0)",
          y: 0,
          opacity: 1,
          duration: mask ? 1.1 : 0.9,
          delay,
          ease: EASE,
          scrollTrigger: { trigger: el, start: "top 88%" },
        },
      );
    });
    return () => ctx.revert();
  }, [delay, y, mask]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

export function SectionLabel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("label block text-muted-foreground", className)}>{children}</span>
  );
}
