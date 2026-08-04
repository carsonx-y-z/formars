import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { RevealGroup, RevealItem } from "@/components/motion/RevealGroup";
import { Divider } from "@/components/ui/Divider";
import { footerNav } from "@/data/footer";
import { getAllProducts } from "@/data/products";

export function SiteFooter() {
  const products = getAllProducts();

  return (
    <Section className="bg-dark pb-0 pt-16 text-on-dark">
      <Container>
        <RevealGroup className="space-y-10">
          <RevealItem>
            <Divider onDark />
          </RevealItem>
          <RevealGroup
            nested
            stagger={100}
            className="grid gap-10 md:grid-cols-2 xl:grid-cols-3"
          >
            <RevealItem>
              <div className="space-y-4">
                <h3 className="font-body text-base">{footerNav.nav.title}</h3>
                <ul className="space-y-2">
                  {footerNav.nav.links.map((link) => (
                    <li key={link}>
                      <button
                        type="button"
                        className="font-body text-sm text-on-dark/85 transition-colors hover:text-on-dark"
                      >
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="space-y-4">
                <h3 className="font-body text-base">{footerNav.products.title}</h3>
                <ul className="space-y-2">
                  {products.map((product) => (
                    <li key={product.slug}>
                      <Link
                        href={`/products/${product.slug}`}
                        className="font-body text-sm text-on-dark/85 transition-colors hover:text-on-dark"
                      >
                        {product.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="space-y-4">
                <h3 className="font-body text-base">
                  {footerNav.customerService.title}
                </h3>
                <div className="space-y-3 font-body text-sm text-on-dark/85">
                  <p>{footerNav.customerService.phone}</p>
                  <div>
                    <p className="text-base text-on-dark">General Inquiries:</p>
                    <p>{footerNav.customerService.general}</p>
                  </div>
                  <div>
                    <p className="text-base text-on-dark">
                      Additional Support Inquires:
                    </p>
                    <p>{footerNav.customerService.support}</p>
                  </div>
                </div>
              </div>
            </RevealItem>
          </RevealGroup>

          <RevealItem>
            <Divider onDark />
          </RevealItem>
          <RevealItem>
            <div className="flex flex-col gap-4 pb-10 text-sm sm:flex-row sm:items-center sm:justify-between">
              <p className="font-body text-sm">@2026 Okes Rights Reserved.</p>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {footerNav.legal.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="font-body text-sm text-on-dark/85 underline underline-offset-4 transition-colors hover:text-on-dark"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </RevealItem>
        </RevealGroup>
      </Container>

      <RevealGroup start="top 95%">
        <RevealItem
          aria-hidden
          className="w-full overflow-hidden px-[var(--space-page-x)] pb-4 pt-2"
        >
          <p className="select-none text-center font-display text-[clamp(4.5rem,22vw,18rem)] font-bold leading-none tracking-tight text-on-dark">
            OKES
          </p>
        </RevealItem>
      </RevealGroup>
    </Section>
  );
}
