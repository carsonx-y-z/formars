import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { NavMenu } from "@/components/navigation/NavMenu";
import { Logo } from "@/components/ui/Logo";
import { getAllProducts } from "@/data/products";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  onDark?: boolean;
  className?: string;
};

export function SiteHeader({ onDark = true, className }: SiteHeaderProps) {
  const products = getAllProducts();

  return (
    <header className={cn("absolute inset-x-0 top-0 z-20", className)}>
      <Container className="flex h-14 items-center justify-between md:h-16">
        <Link href="/" className="transition-opacity hover:opacity-80">
          <Logo onDark={onDark} />
        </Link>
        <NavMenu products={products} onDark={onDark} />
      </Container>
    </header>
  );
}
