import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <Container className="flex h-14 items-center justify-between md:h-16">
        <Logo />
        <Button showDot className="hidden h-11 px-6 sm:inline-flex">
          Get Started
        </Button>
      </Container>
    </header>
  );
}
