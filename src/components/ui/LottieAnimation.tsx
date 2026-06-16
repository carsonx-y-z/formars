"use client";

import lottie, { type AnimationItem } from "lottie-web";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type LottieAnimationProps = {
  src: string;
  frame?: number;
  className?: string;
  fit?: "cover" | "contain";
  /** How much of the element must be visible before playing (0–1) */
  visibilityThreshold?: number;
};

function applySvgFit(container: HTMLDivElement, fit: "cover" | "contain") {
  const svg = container.querySelector("svg");
  if (!svg) return;

  svg.setAttribute(
    "preserveAspectRatio",
    fit === "cover" ? "xMidYMid slice" : "xMidYMid meet",
  );
  svg.style.width = "100%";
  svg.style.height = "100%";
  svg.style.display = "block";
}

export function LottieAnimation({
  src,
  frame = 0,
  className,
  fit = "cover",
  visibilityThreshold = 0.35,
}: LottieAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<AnimationItem | null>(null);
  const initializedRef = useRef(false);
  const hasCompletedRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const handleEnter = () => {
      if (!initializedRef.current) {
        initializedRef.current = true;

        animationRef.current = lottie.loadAnimation({
          container,
          renderer: "svg",
          loop: false,
          autoplay: false,
          path: src,
          rendererSettings: {
            preserveAspectRatio:
              fit === "cover" ? "xMidYMid slice" : "xMidYMid meet",
          },
        });

        animationRef.current.addEventListener("DOMLoaded", () => {
          applySvgFit(container, fit);

          if (reduceMotion && animationRef.current) {
            animationRef.current.goToAndStop(frame, true);
            hasCompletedRef.current = true;
            return;
          }

          animationRef.current?.play();
        });

        animationRef.current.addEventListener("complete", () => {
          hasCompletedRef.current = true;
        });
      } else if (
        animationRef.current &&
        !reduceMotion &&
        !hasCompletedRef.current
      ) {
        animationRef.current.play();
      }
    };

    const handleLeave = () => {
      if (
        animationRef.current &&
        !reduceMotion &&
        !hasCompletedRef.current
      ) {
        animationRef.current.pause();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;

        if (entry.isIntersecting) {
          handleEnter();
        } else {
          handleLeave();
        }
      },
      {
        threshold: visibilityThreshold,
        rootMargin: "0px",
      },
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      animationRef.current?.destroy();
      animationRef.current = null;
      initializedRef.current = false;
      hasCompletedRef.current = false;
    };
  }, [src, frame, fit, visibilityThreshold]);

  return (
    <div
      ref={containerRef}
      className={cn("relative h-full w-full overflow-hidden", className)}
      aria-hidden
    />
  );
}
