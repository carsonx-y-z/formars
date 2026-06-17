"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import type { Product } from "@/data/products";

type NavMenuProps = {
  products: Product[];
  onDark?: boolean;
};

const drawerTransition = {
  type: "tween" as const,
  duration: 0.32,
  ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
};

function HamburgerIcon({ onDark }: { onDark: boolean }) {
  return (
    <svg
      width="20"
      height="14"
      viewBox="0 0 20 14"
      fill="none"
      aria-hidden
      className={onDark ? "text-on-dark" : "text-primary"}
    >
      <path
        d="M0 1H20M0 7H20M0 13H20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M1 1L17 17M17 1L1 17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="8" height="14" viewBox="0 0 8 14" fill="none" aria-hidden>
      <path
        d="M1 1L7 7L1 13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function NavMenu({ products, onDark = true }: NavMenuProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close();
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
      window.scrollTo(0, scrollY);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, close]);

  const drawer =
    mounted
      ? createPortal(
          <AnimatePresence>
            {open ? (
              <div key="nav-drawer" className="fixed inset-0 z-50">
                <motion.button
                  type="button"
                  aria-label="Close menu"
                  className="absolute inset-0 bg-black/45"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={drawerTransition}
                  onClick={close}
                />

                <motion.nav
                  aria-label="Products"
                  className="absolute right-0 top-0 flex h-full w-full max-w-[22rem] flex-col bg-white shadow-2xl will-change-transform"
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={drawerTransition}
                >
                  <div className="flex items-center justify-between border-b border-primary/10 px-6 py-5">
                    <p className="font-display text-xl font-medium tracking-tight text-primary">
                      Menu
                    </p>
                    <button
                      type="button"
                      onClick={close}
                      aria-label="Close menu"
                      className="flex size-10 items-center justify-center rounded-full text-primary transition-colors hover:bg-section-alt"
                    >
                      <CloseIcon />
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto px-4 py-4">
                    <ul className="space-y-1">
                      {products.map((product) => (
                        <li key={product.slug}>
                          <Link
                            href={`/products/${product.slug}`}
                            onClick={close}
                            className="flex items-center gap-4 rounded-2xl px-3 py-3 transition-colors hover:bg-section-alt"
                          >
                            <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-section-alt">
                              <Image
                                src={product.image}
                                alt=""
                                fill
                                className="object-cover"
                                sizes="56px"
                              />
                            </div>
                            <span className="flex-1 font-body text-base text-primary">
                              {product.name}
                            </span>
                            <span className="shrink-0 text-primary/40">
                              <ChevronIcon />
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.nav>
              </div>
            ) : null}
          </AnimatePresence>,
          document.body,
        )
      : null;

  return (
    <>
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          className={cn(
            "inline-flex h-10 items-center justify-center rounded-[2rem] px-5 font-body text-sm transition-colors focus-visible:outline-none focus-visible:ring-2",
            onDark
              ? "bg-white text-primary hover:bg-white/90 focus-visible:ring-white/60"
              : "border border-primary/15 bg-white text-primary hover:bg-section-alt focus-visible:ring-primary/20",
          )}
        >
          Log in
        </button>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-haspopup="dialog"
          aria-label="Open menu"
          className={cn(
            "flex size-10 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2",
            onDark
              ? "hover:bg-white/10 focus-visible:ring-white/40"
              : "hover:bg-primary/5 focus-visible:ring-primary/20",
          )}
        >
          <HamburgerIcon onDark={onDark} />
        </button>
      </div>

      {drawer}
    </>
  );
}
