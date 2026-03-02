import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { EventItem, EventCard } from "./EventCard";

export default function PopularCarousel({ items }: { items: EventItem[] }) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const CARD_WIDTH = 260; // px
  const GAP = 16; // px
  const STEP = CARD_WIDTH + GAP; // one card per step

  const update = () => {
    const el = viewportRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanPrev(scrollLeft > 0);
    setCanNext(scrollLeft + clientWidth < scrollWidth - 1);
  };

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    update();
    const onScroll = () => update();
    el.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(() => update());
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, []);

  const scrollBy = (delta: number) => {
    const el = viewportRef.current;
    if (!el) return;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div
        ref={viewportRef}
        className="no-scrollbar overflow-x-auto"
      >
        <div className="flex gap-4 py-2">
          {items.map((ev) => (
            <div key={ev.id} className="shrink-0" style={{ width: CARD_WIDTH }}>
              <EventCard event={ev} variant="thumb" />
            </div>
          ))}
        </div>
      </div>

      <button
        aria-label="Previous"
        onClick={() => scrollBy(-STEP)}
        disabled={!canPrev}
        className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full border border-border/60 bg-background/80 p-2 text-foreground shadow hover:bg-accent/60 disabled:opacity-30"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        aria-label="Next"
        onClick={() => scrollBy(STEP)}
        disabled={!canNext}
        className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full border border-border/60 bg-background/80 p-2 text-foreground shadow hover:bg-accent/60 disabled:opacity-30"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}
