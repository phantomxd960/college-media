import { useEffect, useMemo, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, Eraser, Search } from "lucide-react";
import PopularCarousel from "@/components/PopularCarousel";
import { EventCard, type EventType } from "@/components/EventCard";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";
import { COLLEGES } from "@/data/colleges";

export default function Index() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const resultsRef = useRef<HTMLDivElement | null>(null);
  const [location, setLocation] = useState<string>("all");
  const [fee, setFee] = useState<string>("all");
  const [college, setCollege] = useState<string>("all");
  const [type, setType] = useState<EventType | "all">("all");
  const [date, setDate] = useState<Date | undefined>(undefined);

  const [events, setEvents] = useState<any[]>([]);

  // 🔥 Fetch real events from backend
  useEffect(() => {
    fetch("http://localhost:8081/api/events")
      .then((res) => res.json())
      .then((data) => {
        const mapped = data.map((e: any) => ({
          id: e.id.toString(),
          title: e.title,
          college: e.college?.name ?? "Unknown",
          location: e.location,
          dateTime: e.date,
          type: "Tech", // temporary until schema expanded
          fee: { kind: "Free" }, // temporary
          imageUrl: e.imageUrl,
        }));
        setEvents(mapped);
      })
      .catch((err) => console.error("Failed to fetch events", err));
  }, []);

  const locations = useMemo(
    () => Array.from(new Set(events.map((e) => e.location).filter(Boolean))),
    [events]
  );

  const colleges = useMemo(
    () => Array.from(new Set(events.map((e) => e.college).filter(Boolean))),
    [events]
  );

  const popular = useMemo(() => {
    const now = Date.now();
    return events
      .filter((e) => new Date(e.dateTime).getTime() >= now)
      .slice(0, 6);
  }, [events]);

  const suggestions = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    const eventMatches = events
      .filter((e) => e.title.toLowerCase().includes(q))
      .slice(0, 5)
      .map((e) => ({
        kind: "event" as const,
        label: e.title,
        sub: e.college,
        id: e.id,
      }));

    const collegeMatches = Object.values(COLLEGES)
      .filter((c) => c.name.toLowerCase().includes(q))
      .slice(0, 5)
      .map((c) => ({
        kind: "college" as const,
        label: c.name,
        sub: c.location,
        slug: c.slug,
      }));

    return [...eventMatches, ...collegeMatches];
  }, [search, events]);

  const goToSuggestion = (item: any) => {
    if (item.kind === "event" && item.id) navigate(`/event/${item.id}`);
    if (item.kind === "college" && item.slug)
      navigate(`/college/${item.slug}`);
  };

  const scrollToResults = () => {
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const filtered = useMemo(() => {
    const now = Date.now();
    return events.filter((e) => {
      if (new Date(e.dateTime).getTime() < now) return false;
      if (search && !e.title.toLowerCase().includes(search.toLowerCase()))
        return false;
      if (location !== "all" && e.location !== location) return false;
      if (college !== "all" && e.college !== college) return false;
      if (type !== "all" && e.type !== type) return false;
      if (fee === "free" && e.fee.kind !== "Free") return false;
      if (fee === "paid" && e.fee.kind !== "Paid") return false;
      if (date) {
        const d = new Date(e.dateTime);
        if (
          d.getFullYear() !== date.getFullYear() ||
          d.getMonth() !== date.getMonth() ||
          d.getDate() !== date.getDate()
        )
          return false;
      }
      return true;
    });
  }, [events, search, location, college, type, fee, date]);

  const reset = () => {
    setSearch("");
    setLocation("all");
    setFee("all");
    setCollege("all");
    setType("all");
    setDate(undefined);
  };

  return (
    <main>
      <section className="relative border-b border-border/60 bg-gradient-to-b from-background to-black/50">
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-12 sm:pb-14 sm:pt-16">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Discover & Join College Events Near You
            </h1>
            <p className="mt-3 text-muted-foreground">
              Explore workshops, sports, cultural fests, and tech meetups across campuses.
            </p>
            <div className="mx-auto mt-6 max-w-2xl">
              <div className="relative flex items-center gap-2">
                <Search className="pointer-events-none absolute left-4 h-5 w-5 text-muted-foreground" />
                <div className="relative w-full">
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") scrollToResults();
                    }}
                    placeholder="Search events or colleges"
                    className="h-12 w-full rounded-full border-border bg-secondary pl-12 text-base"
                  />
                </div>
                <Button onClick={scrollToResults} className="h-12 rounded-full px-6">
                  Search
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <div className="mb-2 text-sm font-semibold tracking-wide text-muted-foreground">
              Popular this week
            </div>
            <PopularCarousel items={popular} />
          </div>
        </div>
      </section>

      <section>
        <div ref={resultsRef} className="mx-auto max-w-7xl px-4 py-8 sm:py-10">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold tracking-wide">
              Upcoming Events
            </h2>
            <div className="text-sm text-muted-foreground">
              {filtered.length} results
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
