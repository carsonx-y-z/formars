import { IconButton } from "@/components/ui/IconButton";

type CarouselControlsProps = {
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
};

function ChevronLeft() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M10 3L5 8L10 13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M6 3L11 8L6 13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CarouselControls({
  onPrev,
  onNext,
  canPrev,
  canNext,
}: CarouselControlsProps) {
  return (
    <div className="flex items-center gap-2">
      <IconButton onClick={onPrev} disabled={!canPrev} aria-label="Previous slide">
        <ChevronLeft />
      </IconButton>
      <IconButton onClick={onNext} disabled={!canNext} aria-label="Next slide">
        <ChevronRight />
      </IconButton>
    </div>
  );
}
