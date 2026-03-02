import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AuthLanding() {
  return (
    <main>
      <section className="border-b border-border/60 bg-background">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
          <h1 className="text-2xl font-bold">Welcome</h1>
          <p className="mt-1 text-sm text-muted-foreground">Choose how you want to continue</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Card className="p-6">
              <h2 className="text-lg font-semibold">Student</h2>
              <p className="mt-1 text-sm text-muted-foreground">Login or sign up as a student</p>
              <div className="mt-4 flex gap-2">
                <Button asChild className="gold-gradient text-black hover:opacity-90">
                  <Link to="/auth/student?tab=login">Student Login</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/auth/student?tab=signup">Student Sign up</Link>
                </Button>
              </div>
            </Card>
            <Card className="p-6">
              <h2 className="text-lg font-semibold">Organizer</h2>
              <p className="mt-1 text-sm text-muted-foreground">Login or sign up as an organizer</p>
              <div className="mt-4 flex gap-2">
                <Button asChild className="gold-gradient text-black hover:opacity-90">
                  <Link to="/auth/organizer?tab=login">Organizer Login</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/auth/organizer?tab=signup">Organizer Sign up</Link>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
