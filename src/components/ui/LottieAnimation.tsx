"use client";

import lottie, { type AnimationItem } from "lottie-web";
import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

type LottieAnimationProps = {
  src: string;
  /** Optional static image for mobile instead of loading Lottie */
  posterSrc?: string;
  /** Frame to freeze on for mobile static fallback (defaults to last frame) */
  staticFrame?: number;
  frame?: number;
  className?: string;
  fit?: "cover" | "contain";
  visibilityThreshold?: number;
};

const MOBILE_QUERY = "(max-width: 767px)";

function subscribeMobile(onStoreChange: () => void) {
  const media = window.matchMedia(MOBILE_QUERY);
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getMobileSnapshot() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

function useIsMobile() {
  return useSyncExternalStore(
    subscribeMobile,
    getMobileSnapshot,
    () => false,
  );
}

function isRenderable(element: HTMLElement) {
  let node: HTMLElement | null = element;

  while (node) {
    const style = window.getComputedStyle(node);

    if (
      style.display === "none" ||
      style.visibility === "hidden" ||
      Number(style.opacity) === 0
    ) {
      return false;
    }

    node = node.parentElement;
  }

  const rect = element.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0;
}

function isInViewport(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  return rect.bottom > 0 && rect.top < window.innerHeight;
}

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

function LottiePoster({
  posterSrc,
  className,
  fit = "cover",
}: {
  posterSrc: string;
  className?: string;
  fit?: "cover" | "contain";
}) {
  return (
    <div className={cn("relative h-full w-full overflow-hidden", className)}>
      <Image
        src={posterSrc}
        alt=""
        fill
        unoptimized
        className={cn(
          "h-full w-full",
          fit === "cover" ? "object-cover" : "object-contain",
        )}
        sizes="(max-width: 767px) 100vw, 50vw"
      />
    </div>
  );
}

function StaticLottieFrame({
  src,
  className,
  fit = "cover",
  staticFrame,
  visibilityThreshold = 0.15,
}: {
  src: string;
  className?: string;
  fit?: "cover" | "contain";
  staticFrame?: number;
  visibilityThreshold?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<AnimationItem | null>(null);
  const initializedRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const initAnimation = () => {
      if (initializedRef.current || !isRenderable(container)) return;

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
          hideOnTransparent: true,
        },
      });

      animationRef.current.addEventListener("DOMLoaded", () => {
        applySvgFit(container, fit);

        const animation = animationRef.current;
        if (!animation) return;

        const frame =
          staticFrame ?? Math.max(animation.totalFrames - 1, 0);
        animation.goToAndStop(frame, true);
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && isRenderable(container)) {
          initAnimation();
        }
      },
      { threshold: visibilityThreshold, rootMargin: "80px 0px" },
    );

    observer.observe(container);

    const retryInterval = window.setInterval(() => {
      if (initializedRef.current) {
        window.clearInterval(retryInterval);
        return;
      }

      if (isRenderable(container) && isInViewport(container)) {
        initAnimation();
      }
    }, 200);

    return () => {
      observer.disconnect();
      window.clearInterval(retryInterval);
      animationRef.current?.destroy();
      animationRef.current = null;
      initializedRef.current = false;
    };
  }, [src, fit, staticFrame, visibilityThreshold]);

  return (
    <div
      ref={containerRef}
      className={cn("relative h-full w-full overflow-hidden", className)}
      aria-hidden
    />
  );
}

function AnimatedLottie({
  src,
  frame = 0,
  className,
  fit = "cover",
  visibilityThreshold = 0.15,
}: {
  src: string;
  frame?: number;
  className?: string;
  fit?: "cover" | "contain";
  visibilityThreshold?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<AnimationItem | null>(null);
  const initializedRef = useRef(false);
  const hasCompletedRef = useRef(false);
  const inViewRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const initAnimation = () => {
      if (initializedRef.current || !isRenderable(container)) return false;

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
          hideOnTransparent: true,
        },
      });

      animationRef.current.addEventListener("DOMLoaded", () => {
        applySvgFit(container, fit);

        requestAnimationFrame(() => {
          if (reduceMotion) {
            animationRef.current?.goToAndStop(frame, true);
            hasCompletedRef.current = true;
            return;
          }

          if (inViewRef.current) {
            animationRef.current?.play();
          }
        });
      });

      animationRef.current.addEventListener("complete", () => {
        hasCompletedRef.current = true;
      });

      return true;
    };

    const tryPlay = () => {
      if (!animationRef.current || reduceMotion || hasCompletedRef.current) {
        return;
      }

      animationRef.current.play();
    };

    const handleEnter = () => {
      inViewRef.current = true;

      if (!initializedRef.current) {
        initAnimation();
        return;
      }

      tryPlay();
    };

    const handleLeave = () => {
      inViewRef.current = false;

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

        if (entry.isIntersecting && isRenderable(container)) {
          handleEnter();
        } else {
          handleLeave();
        }
      },
      { threshold: visibilityThreshold, rootMargin: "80px 0px" },
    );

    observer.observe(container);

    const retryInterval = window.setInterval(() => {
      if (initializedRef.current) {
        window.clearInterval(retryInterval);
        return;
      }

      if (isRenderable(container) && isInViewport(container)) {
        inViewRef.current = true;
        initAnimation();
      }
    }, 200);

    return () => {
      observer.disconnect();
      window.clearInterval(retryInterval);
      animationRef.current?.destroy();
      animationRef.current = null;
      initializedRef.current = false;
      hasCompletedRef.current = false;
      inViewRef.current = false;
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

export function LottieAnimation({
  src,
  posterSrc,
  staticFrame,
  frame = 0,
  className,
  fit = "cover",
  visibilityThreshold = 0.15,
}: LottieAnimationProps) {
  const isMobile = useIsMobile();

  if (isMobile && posterSrc) {
    return (
      <LottiePoster posterSrc={posterSrc} className={className} fit={fit} />
    );
  }

  if (isMobile) {
    return (
      <StaticLottieFrame
        src={src}
        className={className}
        fit={fit}
        staticFrame={staticFrame}
        visibilityThreshold={visibilityThreshold}
      />
    );
  }

  return (
    <AnimatedLottie
      src={src}
      frame={frame}
      className={className}
      fit={fit}
      visibilityThreshold={visibilityThreshold}
    />
  );
}
