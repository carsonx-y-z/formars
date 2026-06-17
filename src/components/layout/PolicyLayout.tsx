import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";

type PolicyLayoutProps = {
  title: string;
  children: ReactNode;
};

export function PolicyLayout({ title, children }: PolicyLayoutProps) {
  return (
    <div className="min-h-screen bg-page">
      <SiteHeader onDark={false} className="relative border-b border-primary/10" />
      <main className="py-12 md:py-16">
        <Container>
          <article className="mx-auto max-w-3xl">
            <h1 className="mb-10 font-display text-4xl font-medium tracking-tight text-primary md:text-[2.5rem]">
              {title}
            </h1>
            <div className="space-y-8 text-base leading-7 text-primary/85">
              {children}
            </div>
          </article>
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}

export function PolicyWarning({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-primary/10 bg-section-alt px-5 py-4 text-sm font-medium leading-6 text-primary">
      {children}
    </div>
  );
}

export function PolicySection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 space-y-4">
      <h2 className="font-display text-2xl font-medium tracking-tight text-primary">
        {title}
      </h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export function PolicySubsection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-3">
      <h3 className="font-body text-lg font-medium text-primary">{title}</h3>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

export function PolicyList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-6">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function PolicyToc({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav aria-label="Table of contents" className="rounded-2xl bg-white p-6">
      <p className="mb-4 font-body text-lg font-medium text-primary">
        These Terms of Service contain the following sections:
      </p>
      <ol className="list-decimal space-y-2 pl-6">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="text-primary/85 underline-offset-4 transition-colors hover:text-primary hover:underline"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
