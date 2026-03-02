import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { setAuth } from "@/lib/auth";

export default function StudentAuthPage() {
  const [params, setParams] = useSearchParams();
  const tabParam = params.get("tab") ?? "login";
  const [tab, setTab] = useState(tabParam as "login" | "signup");

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  // ========================
  // LOGIN
  // ========================
  const onLogin = async () => {
    try {
      const res = await fetch("http://localhost:8081/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        return toast.error(data.message || "Login failed");
      }

      setAuth(data.token, {
        id: data.user.id,
        name: data.user.name,
        email: data.user.email,
        role: data.user.role,
      });

      toast.success("Login successful");
      navigate("/home");
    } catch {
      toast.error("Server error");
    }
  };

  // ========================
  // SIGNUP
  // ========================
  const onSignup = async () => {
    if (!name || !email || !password) {
      return toast.error("Fill all fields");
    }

    try {
      const res = await fetch("http://localhost:8081/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          role: "STUDENT",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        return toast.error(data.message || "Signup failed");
      }

      toast.success("Account created! You can login now.");
      setTab("login");
    } catch {
      toast.error("Server error");
    }
  };

  return (
    <main>
      <section className="border-b border-border/60 bg-background">
        <div className="mx-auto max-w-2xl px-4 py-8">
          <h1 className="mb-4 text-2xl font-bold">Student</h1>

          <Tabs
            value={tab}
            onValueChange={(v) => {
              setTab(v as any);
              setParams({ tab: v });
            }}
          >
            <TabsList>
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Sign up</TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="mt-4 space-y-3">
              <div>
                <Label>Email</Label>
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <Label>Password</Label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <Button
                onClick={onLogin}
                className="gold-gradient text-black hover:opacity-90"
              >
                Login
              </Button>
            </TabsContent>

            <TabsContent value="signup" className="mt-4 space-y-3">
              <div>
                <Label>Full Name</Label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <Label>Email</Label>
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <Label>Password</Label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <Button
                onClick={onSignup}
                className="gold-gradient text-black hover:opacity-90"
              >
                Create Student Account
              </Button>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </main>
  );
}
