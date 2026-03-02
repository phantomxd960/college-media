import { CalendarDays, MapPin, Ticket, Trophy, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useMemo } from "react";

export type EventType = "Workshops" | "Sports" | "Cultural" | "Tech";
export interface EventItem {
  id: string;
  title: string;
  description: string;
  dateTime: string; // ISO string
  college: string;
  location: string;
  type: EventType;
  fee: { kind: "Free" } | { kind: "Paid"; amount: number };
  image: string;
  registrationUrl?: string;
  gallery?: string[];
}

const typeIcon: Record<EventType, JSX.Element> = {
  Workshops: <Wrench className="h-3.5 w-3.5" />,
  Sports: <Trophy className="h-3.5 w-3.5" />,
  Cultural: <Ticket className="h-3.5 w-3.5" />,
  Tech: <Ticket className="h-3.5 w-3.5" />,
};

import { Link, useNavigate } from "react-router-dom";
import { collegeSlug } from "@/data/colleges";
import { getMergedCollege } from "@/lib/collegesStore";

export function EventCard({ event, className, variant = "default" }: { event: EventItem; className?: string; variant?: "default" | "thumb" }) {
  const date = new Date(event.dateTime);
  const feeLabel = event.fee.kind === "Free" ? "Free" : `Paid • ₹${event.fee.amount}`;
  const navigate = useNavigate();

  const displayedLocation = useMemo(() => {
    const c = getMergedCollege(collegeSlug(event.college));
    return c?.location || event.location;
  }, [event.college, event.location]);

  return (
    <Card
      role="button"
      tabIndex={0}
      onClick={() => navigate(`/event/${event.id}`)}
      onKeyDown={(e) => { if (e.key === 'Enter') navigate(`/event/${event.id}`); }}
      className={cn(
        "group relative cursor-pointer overflow-hidden rounded-xl border-border/60 bg-card transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_0_1px_hsl(var(--ring))]",
        className,
      )}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute left-3 top-3 flex gap-2">
          <Badge className="bg-primary text-primary-foreground/90">
            <span className="mr-1 inline-flex">{typeIcon[event.type]}</span>
            {event.type}
          </Badge>
          <Badge variant="secondary" className="bg-secondary/70">
            {feeLabel}
          </Badge>
        </div>
        {variant === "thumb" && (
          <div className="absolute bottom-3 left-3 right-3 line-clamp-1 rounded-md bg-black/50 px-2 py-1 text-xs font-medium">
            {event.title}
          </div>
        )}
      </div>

      {variant === "default" && (
        <div className="space-y-2 p-4">
          <h3 className="line-clamp-2 text-base font-semibold tracking-wide">
            {event.title}
          </h3>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
            <div className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4 text-primary" />
              {date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
              <span className="mx-1">•</span>
              {date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
            </div>
            <div className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-primary" />
              {displayedLocation}
            </div>
          </div>
          <div className="text-xs text-muted-foreground">
            <Link to={`/college/${collegeSlug(event.college)}`} onClick={(e) => e.stopPropagation()} className="text-primary underline underline-offset-4 hover:opacity-90">
              {event.college}
            </Link>
          </div>
        </div>
      )}
    </Card>
  );
}
