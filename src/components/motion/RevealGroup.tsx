"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const DURATION = 0.8;
const EASE = "power4.inOut";

export type RevealGroupProps = {
  children: ReactNode;
  className?: string;
  /** Stagger between child reveals in milliseconds */
  stagger?: number;
  distance?: string;
  start?: string;
  nested?: boolean;
};

function getRevealSlots(groupEl: HTMLElement, nested: boolean): Element[] {
  return Array.from(groupEl.children).filter((child) => {
    const el = child as HTMLElement;
    if (el.dataset.revealIgnore === "true") return false;
    if (!nested && el.dataset.revealGroupNested !== undefined) return false;
    return true;
  });
}

export function RevealGroup({
  children,
  className,
  stagger = 100,
  distance = "2em",
  start = "top 80%",
  nested = false,
}: RevealGroupProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const groupEl = ref.current;
    if (!groupEl) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      const slots = getRevealSlots(groupEl, nested);

      if (prefersReduced || slots.length === 0) {
        gsap.set(slots, { clearProps: "all", y: 0, autoAlpha: 1 });
        return;
      }

      gsap.set(slots, { y: distance, autoAlpha: 0 });

      ScrollTrigger.create({
        trigger: groupEl,
        start,
        once: true,
        onEnter: () => {
          gsap.to(slots, {
            y: 0,
            autoAlpha: 1,
            duration: DURATION,
            ease: EASE,
            stagger: stagger / 1000,
            clearProps: "all",
          });
        },
      });
    }, groupEl);

    return () => ctx.revert();
  }, [stagger, distance, start, nested]);

  return (
    <div
      ref={ref}
      className={cn(className)}
      {...(nested
        ? { "data-reveal-group-nested": "" }
        : { "data-reveal-group": "" })}
    >
      {children}
    </div>
  );
}

type RevealItemProps = {
  children: ReactNode;
  className?: string;
  ignore?: boolean;
};

export function RevealItem({
  children,
  className,
  ignore = false,
}: RevealItemProps) {
  return (
    <div
      className={className}
      {...(ignore ? { "data-reveal-ignore": "true" } : {})}
    >
      {children}
    </div>
  );
}
