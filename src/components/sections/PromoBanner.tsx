import { Container } from "@/components/layout/Container";
import { promoText } from "@/data/footer";

export function PromoBanner() {
  return (
    <div className="bg-dark text-on-dark">
      <Container className="flex h-7 items-center justify-center">
        <p className="truncate text-center font-body text-xs leading-4">
          {promoText}
        </p>
      </Container>
    </div>
  );
}
