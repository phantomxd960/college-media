import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { collegeSlug } from "@/data/colleges";
import { getMergedCollege } from "@/lib/collegesStore";
import { getAllEvents } from "@/lib/eventsStore";
import { Button } from "@/components/ui/button";
import { MapPin, Star, Share2 } from "lucide-react";
import { EventCard } from "@/components/EventCard";
import { useFollowedColleges, toggleFollow } from "@/lib/follow";
import {
  getReviewsForCollege,
  getAverageRatingForCollege,
  getAverageRatingForEvent,
} from "@/data/reviews";
import { useAuth } from "@/lib/auth";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

export default function CollegePage() {
  const { slug } = useParams();
  const college = slug ? getMergedCollege(slug) : undefined;
  const { user } = useAuth();

  const now = Date.now();
  const [allEvents, setAllEvents] = useState(getAllEvents());
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key === "events.custom.v1" || e.key === "events.deleted.v1" || e.key === "college.overrides.v1") {
        setAllEvents(getAllEvents());
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  const events = useMemo(
    () => allEvents.filter((e) => college && e.college && (collegeSlug(e.college) === college.slug)),
    [college, allEvents],
  );
  const current = events.filter((e) => new Date(e.dateTime).getTime() >= now);
  const past = events.filter((e) => new Date(e.dateTime).getTime() < now);

  if (!college) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10 text-center">
        <h1 className="text-2xl font-semibold">College not found</h1>
        <Link to="/" className="mt-3 inline-block text-primary underline">
          Go home
        </Link>
      </main>
    );
  }

  const { list } = useFollowedColleges();
  const isFollowing = list.some((c) => c.slug === college.slug);
  const reviews = getReviewsForCollege(college.slug);
  const avg = getAverageRatingForCollege(college.slug);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxList, setLightboxList] = useState<string[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const openLightbox = (list: string[], index: number) => {
    if (!list.length) return;
    setLightboxList(list);
    setLightboxIndex(index);
    setLightboxOpen(true);
  };
  const closeLightbox = () => { setLightboxOpen(false); setLightboxIndex(null); setLightboxList([]); };
  const canPrev = lightboxIndex !== null && lightboxIndex > 0;
  const canNext = lightboxIndex !== null && lightboxIndex < lightboxList.length - 1;
  const prev = () => { if (canPrev && lightboxIndex !== null) setLightboxIndex(lightboxIndex - 1); };
  const next = () => { if (canNext && lightboxIndex !== null) setLightboxIndex(lightboxIndex + 1); };

  return (
    <main>
      <section className="border-b border-border/60 bg-background">
        <div className="mx-auto max-w-5xl px-4 py-6">
          <div className="overflow-hidden rounded-xl">
            <img
              src={college.image}
              alt={college.name}
              className="aspect-[16/6] w-full object-cover"
            />
          </div>
          <div className="mt-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">
                  {college.name}
                </h1>
                <div className="mt-2 inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary" /> {college.location}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  onClick={() =>
                    toggleFollow({ slug: college.slug, name: college.name })
                  }
                  className={"rounded-full px-4 " + (isFollowing ? "gold-gradient text-black hover:opacity-90" : "")}
                  variant={isFollowing ? undefined : "outline"}
                >
                  {isFollowing ? "Following" : "Follow"}
                </Button>
                <Button
                  variant="outline"
                  className="rounded-full px-3"
                  onClick={() => {
                    if (!user) {
                      toast("Please login to share");
                      return;
                    }
                    if (navigator.share) {
                      navigator.share({
                        title: college.name,
                        url: window.location.href,
                      });
                    } else {
                      navigator.clipboard.writeText(window.location.href);
                      toast("Link copied");
                    }
                  }}
                >
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-foreground/90">
              {college.description}
            </p>

            <div className="mt-4 flex items-center gap-2 text-sm">
              <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
              <span>{avg ? avg.toFixed(1) : "No ratings yet"}</span>
              {avg ? (
                <span className="text-muted-foreground">
                  ({reviews.length} reviews)
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-4 py-8">
          <h2 className="mb-4 text-xl font-semibold">Current Events</h2>
          {current.length === 0 ? (
            <div className="rounded-xl border border-border/60 bg-card p-6 text-sm text-muted-foreground">
              No current events.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {current.map((e) => (
                <EventCard key={e.id} event={e} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-4 pb-12">
          <h2 className="mb-4 text-xl font-semibold">Past Events</h2>
          {past.length === 0 ? (
            <div className="rounded-xl border border-border/60 bg-card p-6 text-sm text-muted-foreground">
              No past events.
            </div>
          ) : (
            <div className="space-y-6">
              {past.map((e) => (
                <div
                  key={e.id}
                  className="rounded-xl border border-border/60 bg-card p-4"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={e.image}
                      alt=""
                      className="h-20 w-32 rounded-md object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <Link
                        to={`/event/${e.id}`}
                        className="text-sm font-semibold hover:underline"
                      >
                        {e.title}
                      </Link>
                      <div className="mt-1 text-xs text-muted-foreground">
                        Overall experience:{" "}
                        {getAverageRatingForEvent(e.id)?.toFixed(1) ??
                          "No ratings yet"}
                      </div>
                      <p className="mt-2 line-clamp-2 text-sm text-foreground/90">
                        {e.description}
                      </p>
                    </div>
                  </div>
                  {e.gallery && e.gallery.length ? (
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {e.gallery.slice(0, 3).map((src, i) => (
                        <img
                          key={i}
                          src={src}
                          alt=""
                          onClick={() => openLightbox(e.gallery!, i)}
                          className="aspect-[16/10] w-full cursor-pointer rounded-md object-cover"
                        />
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      <Dialog open={lightboxOpen} onOpenChange={(o) => (o ? setLightboxOpen(true) : closeLightbox())}>
        <DialogContent className="max-w-4xl bg-transparent p-0 shadow-none">
          <DialogTitle className="sr-only">Image preview</DialogTitle>
          {lightboxIndex !== null ? (
            <div className="relative">
              <img src={lightboxList[lightboxIndex]} alt="Preview" className="max-h-[80vh] w-full object-contain" />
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
