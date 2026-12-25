import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Building2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useSplash } from "@/components/portal/SplashScreen";
import loginVisual from "@/assets/login-visual.jpg";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — BuildIQ Customer Portal" },
      {
        name: "description",
        content:
          "Secure sign in to the BuildIQ customer portal to view your property, payments, documents and construction progress.",
      },
      { property: "og:title", content: "Sign in — BuildIQ" },
      { property: "og:description", content: "Everything about your property, in one place." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const { triggerSplash } = useSplash();
  const [mode, setMode] = useState<"password" | "otp">("password");

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <img
          src={loginVisual}
          alt="BuildIQ Heights residential tower at dusk"
          width={1000}
          height={1400}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-deep/55" />
        <div className="absolute inset-0 flex flex-col justify-between p-12">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-card text-brand-deep">
              <Building2 className="size-5" />
            </span>
            <span className="leading-tight text-card">
              <span className="block text-sm font-extrabold tracking-tight">BUILDIQ</span>
              <span className="block text-[11px] tracking-[0.2em]">PROPERTIES</span>
            </span>
          </div>
          <div className="max-w-md text-card">
            <h1 className="text-4xl font-extrabold tracking-tight text-card">
              Everything about your property, in one place.
            </h1>
            <p className="mt-4 text-sm/relaxed opacity-90">
              Your Property. Your Progress. Your Everything. Track payments, documents and live
              construction progress from a single secure portal.
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center px-6 py-12 sm:px-12">
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-3 lg:hidden">
            <span className="flex size-10 items-center justify-center rounded-2xl bg-brand-deep text-brand-foreground">
              <Building2 className="size-5" />
            </span>
            <span className="text-sm font-extrabold tracking-tight text-brand-deep">
              BUILDIQ PROPERTIES
            </span>
          </div>

          <h2 className="mt-8 text-2xl font-extrabold tracking-tight lg:mt-0">Welcome back</h2>
          <p className="mt-2 text-sm text-muted-foreground">Sign in to your customer portal.</p>

          <form
            className="mt-8 space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Signed in securely.");
              triggerSplash(() => {
                void navigate({ to: "/" });
              });
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="identifier">Email or Customer ID</Label>
              <Input
                id="identifier"
                required
                placeholder="divyraj.vala@example.com"
                className="rounded-xl"
                autoComplete="username"
              />
            </div>

            {mode === "password" ? (
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  className="rounded-xl"
                  autoComplete="current-password"
                />
              </div>
            ) : (
              <div className="space-y-2">
                <Label htmlFor="otp">One-time password</Label>
                <Input
                  id="otp"
                  inputMode="numeric"
                  required
                  placeholder="6-digit code"
                  className="rounded-xl"
                />
                <p className="text-xs text-muted-foreground">
                  We will send a code to your registered mobile number.
                </p>
              </div>
            )}

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-muted-foreground">
                <Checkbox id="remember" /> Remember me
              </label>
              <button
                type="button"
                className="text-sm font-semibold text-brand"
                onClick={() => toast.success("Reset link sent if the account exists.")}
              >
                Forgot password?
              </button>
            </div>

            <Button type="submit" className="w-full rounded-xl">
              {mode === "password" ? "Login" : "Verify & Login"}
            </Button>

            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="h-px flex-1 bg-border" /> OR{" "}
              <span className="h-px flex-1 bg-border" />
            </div>

            <Button
              type="button"
              variant="outline"
              className="w-full rounded-xl"
              onClick={() => setMode(mode === "password" ? "otp" : "password")}
            >
              {mode === "password" ? "Continue with OTP" : "Use password instead"}
            </Button>
          </form>

          <p className="mt-8 flex items-start gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand" />
            Your information is protected with secure access controls and session management.
          </p>

          <p className="mt-4 text-sm text-muted-foreground">
            Need help accessing your account?{" "}
            <Link to="/support" className="font-semibold text-brand">
              Contact support
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
