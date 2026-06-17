"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

type AnimatedAccordionContentProps = ComponentProps<typeof Accordion.Content>;

export function AnimatedAccordionContent({
  children,
  className,
  ...props
}: AnimatedAccordionContentProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const isInitialMount = useRef(true);

  useLayoutEffect(() => {
    const content = contentRef.current;
    const inner = innerRef.current;
    if (!content || !inner) return;

    const syncHeight = () => {
      const open = content.getAttribute("data-state") === "open";

      if (isInitialMount.current) {
        isInitialMount.current = false;
        setHeight(open ? inner.scrollHeight : 0);
        return;
      }

      if (open) {
        setHeight(0);
        requestAnimationFrame(() => {
          setHeight(inner.scrollHeight);
        });
        return;
      }

      setHeight(inner.scrollHeight);
      requestAnimationFrame(() => {
        setHeight(0);
      });
    };

    syncHeight();

    const stateObserver = new MutationObserver(syncHeight);
    stateObserver.observe(content, {
      attributes: true,
      attributeFilter: ["data-state"],
    });

    const resizeObserver = new ResizeObserver(() => {
      if (content.getAttribute("data-state") === "open") {
        setHeight(inner.scrollHeight);
      }
    });
    resizeObserver.observe(inner);

    return () => {
      stateObserver.disconnect();
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <Accordion.Content
      {...props}
      forceMount
      ref={contentRef}
      className={cn(
        "overflow-hidden transition-[height] duration-[350ms] ease-out motion-reduce:transition-none",
        className,
      )}
      style={{ height }}
    >
      <div ref={innerRef}>{children}</div>
    </Accordion.Content>
  );
}
