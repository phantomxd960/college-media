import { Link, useLocation, useNavigate } from "react-router-dom";
import { Bell, ChevronDown, LogIn } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useFollowedColleges } from "@/lib/follow";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAuth } from "@/lib/auth";
import { useIdSet } from "@/lib/idSets";
import { EVENTS } from "@/data/events";
import { COLLEGES, collegeSlug } from "@/data/colleges";

/* -------------------- SMALL HELPERS -------------------- */

function PanelRow({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border/60 bg-card p-3">
      {children}
    </div>
  );
}

function FollowingPanel() {
  const { list } = useFollowedColleges();
  return (
    <div className="space-y-2">
      {list.length === 0 ? (
        <div className="text-sm text-muted-foreground">
          No colleges followed yet
        </div>
      ) : (
        list.map((c) => (
          <PanelRow key={c.slug}>
            <Link
              to={`/college/${c.slug}`}
              className="text-primary underline underline-offset-4"
            >
              {c.name}
            </Link>
          </PanelRow>
        ))
      )}
    </div>
  );
}

function SavedPanel() {
  const { ids, remove } = useIdSet("savedEvents");
  const items = EVENTS.filter((e) => ids.has(e.id));
  return (
    <div className="space-y-2">
      {items.length === 0 ? (
        <div className="text-sm text-muted-foreground">No saved events</div>
      ) : (
        items.map((e) => (
          <PanelRow key={e.id}>
            <div className="flex items-center gap-3">
              <img
                src={e.image}
                alt=""
                className="h-12 w-16 rounded object-cover"
              />
              <div className="flex-1">
                <Link
                  to={`/event/${e.id}`}
                  className="text-sm font-medium hover:underline"
                >
                  {e.title}
                </Link>
              </div>
              <button
                onClick={() => remove(e.id)}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Remove
              </button>
            </div>
          </PanelRow>
        ))
      )}
    </div>
  );
}

function NotificationsPanel() {
  const soon = EVENTS.filter((e) => {
    const t = new Date(e.dateTime).getTime();
    const d = (t - Date.now()) / (1000 * 60 * 60 * 24);
    return d > 0 && d <= 3;
  });
  return (
    <div className="space-y-2">
      {soon.length === 0 ? (
        <div className="text-sm text-muted-foreground">No notifications</div>
      ) : (
        soon.map((e) => (
          <PanelRow key={e.id}>
            <div className="text-sm">
              <span className="text-primary">Reminder:</span> {e.title} on{" "}
              {new Date(e.dateTime).toLocaleDateString()}
            </div>
          </PanelRow>
        ))
      )}
    </div>
  );
}

/* -------------------- HEADER -------------------- */

export default function Header() {
  const [query, setQuery] = useState("");
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [openSaved, setOpenSaved] = useState(false);

  const isAuthPage = location.pathname.startsWith("/auth");

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const eventMatches = EVENTS.filter((e) =>
      e.title.toLowerCase().includes(q)
    )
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
  }, [query]);

  const goToSuggestion = (item: any) => {
    if (item.kind === "event") navigate(`/event/${item.id}`);
    if (item.kind === "college") navigate(`/college/${item.slug}`);
    setQuery("");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4">
        
        {/* LOGO + NAME (ALWAYS VISIBLE) */}
        <Link to={user ? "/home" : "/"} className="flex items-center gap-3">
          <img src="/placeholder.svg" alt="Logo" className="h-8 w-8 rounded" />
          <span className="text-lg font-semibold tracking-wide">
            CampusConnect
          </span>
        </Link>

        {/* DESKTOP SEARCH (hidden on / and /auth*) */}
        {!isAuthPage && location.pathname !== "/" && (
          <div className="mx-auto hidden min-w-[280px] max-w-xl flex-1 sm:block">
            <div className="relative">
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search events or colleges"
                className="h-10 rounded-full bg-secondary px-4 text-sm"
              />
              {query && suggestions.length > 0 && (
                <div className="absolute left-0 right-0 top-[110%] z-40 rounded-xl border bg-card shadow">
                  <ul className="max-h-80 overflow-auto py-1">
                    {suggestions.map((s, i) => (
                      <li key={i}>
                        <button
                          onClick={() => goToSuggestion(s)}
                          className="flex w-full justify-between px-3 py-2 hover:bg-accent/60"
                        >
                          <span className="truncate">{s.label}</span>
                          {s.sub && (
                            <span className="text-xs text-muted-foreground">
                              {s.sub}
                            </span>
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {/* RIGHT SIDE */}
        <nav className="ml-auto flex items-center gap-2">
          {!user && !isAuthPage && (
            <Button asChild className="gold-bg text-black hover:opacity-90">
              <Link to="/auth">
                <LogIn className="mr-2" /> Login
              </Link>
            </Button>
          )}

          {user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>
                      {user.name.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden sm:inline">{user.name}</span>
                  <ChevronDown />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/profile">Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setOpenSaved(true)}>
                  Saved
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => {
                    logout();
                    navigate("/auth");
                  }}
                >
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </nav>
      </div>

      {/* MOBILE SEARCH (hidden on /auth*) */}
      {!isAuthPage && location.pathname !== "/" && (
        <div className="border-t px-4 pb-3 pt-2 sm:hidden">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search events or colleges"
            className="h-10 rounded-full bg-secondary px-4 text-sm"
          />
        </div>
      )}

      <Sheet open={openSaved} onOpenChange={setOpenSaved}>
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle>Saved</SheetTitle>
          </SheetHeader>
          <SavedPanel />
        </SheetContent>
      </Sheet>
    </header>
  );
}
