import { useMemo, useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getAllEvents, getEventById } from "@/lib/eventsStore";
import { Badge } from "@/components/ui/badge";
import { increment } from "@/lib/stats";
import { Button } from "@/components/ui/button";
import {
  CalendarDays,
  MapPin,
  ArrowLeft,
  ExternalLink,
  Star,
  Share2,
  Bookmark,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { EventItem } from "@/components/EventCard";
import PopularCarousel from "@/components/PopularCarousel";
import { collegeSlug } from "@/data/colleges";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { addReview, getReviewsByEvent } from "@/data/reviews";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth";

function useEvent(id: string | undefined) {
  return useMemo(() => (id ? getEventById(id) : undefined), [id]);
}

function useStoredSet(key: string) {
  const [set, setSet] = useState<Set<string>>(new Set());
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setSet(new Set(JSON.parse(raw)));
    } catch {}
  }, [key]);
  const save = (next: Set<string>) => {
    setSet(next);
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(next)));
    } catch {}
  };
  const toggle = (id: string) => {
    const next = new Set(set);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    save(next);
  };
  const has = (id: string) => set.has(id);
  return { has, toggle };
}

function RatingStars({
  value,
  set,
}: {
  value: number;
  set?: (n: number) => void;
}) {
  return (
    <div className="inline-flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => set && set(n)}
          className="text-yellow-400"
        >
          <Star
            className={cn("h-4 w-4", n <= value ? "fill-yellow-400" : "")}
          />
        </button>
      ))}
    </div>
  );
}

function EventReviews({ event }: { event: EventItem }) {
  const [text, setText] = useState("");
  const [rating, setRating] = useState(0);
  const [list, setList] = useState(() => getReviewsByEvent(event.id));
  const { user } = useAuth();

  const canSubmit = rating > 0 && text.trim();

  const submit = () => {
    if (!user) {
      toast("Please login to review");
      return;
    }
    if (!canSubmit) {
      toast("Please select a rating and write a short review.");
      return;
    }
    const r = addReview({
      eventId: event.id,
      collegeSlug: collegeSlug(event.college),
      reviewerName: user.name,
      reviewerCollege: user.college,
      text,
      rating,
    });
    setList((l) => [r, ...l]);
    setText("");
    setRating(0);
    toast("Thanks for your review!");
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h2 className="mb-3 text-lg font-semibold tracking-wide">
        Share your experience
      </h2>
      <div className="rounded-xl border border-border/60 bg-card p-4">
        <div className="mb-2 text-sm">How was it?</div>
        <RatingStars value={rating} set={setRating} />
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write your review..."
          className="mt-3"
        />
        <div className="mt-3">
          <Button
            onClick={submit}
            disabled={!canSubmit}
            className="gold-gradient text-black disabled:opacity-60"
          >
            Submit Review
          </Button>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {list.length === 0 ? (
          <div className="text-sm text-muted-foreground">
            No reviews yet. Be the first!
          </div>
        ) : (
          list.map((r) => (
            <div
              key={r.id}
              className="rounded-lg border border-border/60 bg-card p-3"
            >
              <div className="mb-1">
                <RatingStars value={r.rating} />
              </div>
              <div className="text-sm text-foreground/90">{r.text}</div>
              <div className="mt-1 text-xs text-muted-foreground">
                — {r.reviewerName}, {r.reviewerCollege}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {new Date(r.createdAt).toLocaleString()}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default function EventDetail() {
  const params = useParams();
  const navigate = useNavigate();
  const event = useEvent(params.id);
  const saved = useStoredSet("savedEvents");
  const registered = useStoredSet("registeredEvents");
  const { user } = useAuth();

  if (!event) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
          <ArrowLeft className="mr-2" /> Back
        </Button>
        <div className="rounded-xl border border-border/60 bg-card p-8 text-center">
          <h1 className="text-2xl font-semibold">Event not found</h1>
          <p className="mt-2 text-muted-foreground">
            The event you are looking for does not exist.
          </p>
          <Link to="/" className="mt-4 inline-block text-primary underline">
            Go home
          </Link>
        </div>
      </main>
    );
  }

  useEffect(() => { increment(event.id, 'views', 1); }, [event.id]);

  const date = new Date(event.dateTime);
  const feeLabel =
    event.fee.kind === "Free" ? "Free" : `Paid • ₹${event.fee.amount}`;

  const onSave = () => {
    if (!user) {
      toast("Please login to save");
      return;
    }
    const adding = !saved.has(event.id);
    saved.toggle(event.id);
    if (adding) increment(event.id, 'saved', 1);
    toast(!adding ? "Removed from Saved" : "Saved to your list");
  };

  const onRegister = () => {
    if (!user) {
      toast("Please login to register");
      return;
    }
    if (event.registrationUrl) {
      window.open(event.registrationUrl, "_blank", "noopener,noreferrer");
      return;
    }
    const adding = !registered.has(event.id);
    registered.toggle(event.id);
    if (adding) increment(event.id, 'registered', 1);
    toast(
      !adding ? "Registration cancelled" : "Registered successfully",
    );
  };

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const gallery = event.gallery ?? [];
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const openLightbox = (index: number) => {
    if (!gallery.length) return;
    setGalleryIndex(index);
    setLightboxOpen(true);
  };
  const closeLightbox = () => { setLightboxOpen(false); setGalleryIndex(null); };
  const canPrev = galleryIndex !== null && galleryIndex > 0;
  const canNext = galleryIndex !== null && galleryIndex < gallery.length - 1;
  const prev = () => { if (canPrev && galleryIndex !== null) setGalleryIndex(galleryIndex - 1); };
  const next = () => { if (canNext && galleryIndex !== null) setGalleryIndex(galleryIndex + 1); };

  return (
    <main>
      <section className="border-b border-border/60 bg-background">
        <div className="mx-auto max-w-5xl px-4 py-6">
          <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4">
            <ArrowLeft className="mr-2" /> Back
          </Button>
          <div className="grid gap-6 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={event.image}
                  alt={event.title}
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="absolute left-3 top-3 flex gap-2">
                  <Badge className="bg-primary text-primary-foreground/90">
                    {event.type}
                  </Badge>
                  <Badge variant="secondary" className="bg-secondary/70">
                    {feeLabel}
                  </Badge>
                </div>
              </div>
              {event.gallery && event.gallery.length ? (
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {event.gallery.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt=""
                      onClick={() => openLightbox(i)}
                      className="aspect-[16/9] w-full cursor-pointer rounded-md object-cover"
                    />
                  ))}
                </div>
              ) : null}
            </div>
            <div className="lg:col-span-2">
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {event.title}
              </h1>
              <div className="mt-3 space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-primary" />
                  {date.toLocaleDateString(undefined, {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                  <span className="mx-1">•</span>
                  {date.toLocaleTimeString(undefined, {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" /> {event.location} —{" "}
                  <Link
                    to={`/college/${collegeSlug(event.college)}`}
                    className="text-primary underline underline-offset-4 hover:opacity-90"
                  >
                    {event.college}
                  </Link>
                </div>
              </div>
              <p className="mt-4 text-sm leading-7 text-foreground/90">
                {event.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={onSave}
                  className={cn(
                    "rounded-full",
                    saved.has(event.id)
                      ? "text-primary [&_path]:fill-current"
                      : "",
                  )}
                  aria-label={saved.has(event.id) ? "Saved" : "Save"}
                >
                  <Bookmark className="h-4 w-4" />
                </Button>
                {new Date(event.dateTime).getTime() > Date.now() ? (
                  <Button
                    onClick={onRegister}
                    className="gold-gradient rounded-full px-6 text-black"
                  >
                    {event.registrationUrl ? (
                      <>
                        Register <ExternalLink className="ml-2 h-4 w-4" />
                      </>
                    ) : (
                      <>Register</>
                    )}
                  </Button>
                ) : null}
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => {
                    if (!user) {
                      toast("Please login to share");
                      return;
                    }
                    increment(event.id, 'shared', 1);
                    if (navigator.share) {
                      navigator.share({
                        title: event.title,
                        url: window.location.href,
                      });
                    } else {
                      navigator.clipboard.writeText(window.location.href);
                      toast("Link copied");
                    }
                  }}
                  className="rounded-full"
                  aria-label="Share"
                >
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {new Date(event.dateTime).getTime() <= Date.now() && (
        <section className="border-t border-border/60 bg-background">
          <EventReviews event={event} />
        </section>
      )}

      <section className="border-t border-border/60 bg-background">
        <div className="mx-auto max-w-5xl px-4 py-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold tracking-wide">
              More like this
            </h2>
          </div>
          <PopularCarousel
            items={getAllEvents().filter(
              (e) =>
                (e.type === event.type || e.college === event.college) &&
                e.id !== event.id,
            )}
          />
        </div>
      </section>
      <Dialog open={lightboxOpen} onOpenChange={(o) => (o ? setLightboxOpen(true) : closeLightbox())}>
        <DialogContent className="max-w-4xl bg-transparent p-0 shadow-none">
          <DialogTitle className="sr-only">Image preview for {event.title}</DialogTitle>
          {galleryIndex !== null ? (
            <div className="relative">
              <img src={gallery[galleryIndex]} alt="Preview" className="max-h-[80vh] w-full object-contain" />
              <button
                aria-label="Previous image"
                onClick={prev}
                disabled={!canPrev}
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-border/60 bg-background/80 p-2 text-foreground shadow hover:bg-accent/60 disabled:opacity-30"
              >
                ‹
              </button>
              <button
                aria-label="Next image"
                onClick={next}
                disabled={!canNext}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-border/60 bg-background/80 p-2 text-foreground shadow hover:bg-accent/60 disabled:opacity-30"
              >
                ›
              </button>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </main>
  );
}
