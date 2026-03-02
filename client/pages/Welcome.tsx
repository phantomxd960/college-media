import { Link, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Users, MapPin } from "lucide-react";
import { useAuth } from "@/lib/auth";

export default function Welcome() {
  const { user } = useAuth();
  if (user) return <Navigate to="/home" replace />;
  return (
    <main>
      {/* Hero Section */}
      <section className="relative border-b border-border/60 bg-gradient-to-b from-background to-black/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
              Welcome to{" "}
              <span className="gold-text">
                CampusConnect
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground sm:text-xl">
              Your gateway to discovering, joining, and organizing college
              events. Connect with your campus community and never miss an
              exciting opportunity.
            </p>
            <div className="mt-10">
              <Button
                  asChild
                  size="lg"
                  className="gold-bg text-black hover:opacity-90 text-lg px-8 py-6"
                >
                <Link to="/auth">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-b border-border/60 bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need for campus events
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Calendar className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mt-4 text-xl font-semibold">Discover Events</h3>
              <p className="mt-2 text-muted-foreground">
                Find workshops, cultural fests, sports tournaments, and tech
                meetups happening across campus.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mt-4 text-xl font-semibold">Connect & Join</h3>
              <p className="mt-2 text-muted-foreground">
                Register for events, follow your favorite colleges, and stay
                updated with notifications.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <MapPin className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mt-4 text-xl font-semibold">Organize Events</h3>
              <p className="mt-2 text-muted-foreground">
                Create and manage your own events, build your committee's
                presence, and reach more students.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-b from-background to-black/50">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            Ready to get started?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Join thousands of students and organizers already using
            CampusConnect.
          </p>
          <div className="mt-8">
            <Button
              asChild
              size="lg"
              className="gold-gradient text-black hover:opacity-90 text-lg px-8 py-6"
            >
              <Link to="/auth">
                Sign Up Now <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
