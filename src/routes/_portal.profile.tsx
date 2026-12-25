import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { KeyRound, LogOut, Pencil, ShieldCheck, Smartphone } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { InfoRow, PageHeader, SectionCard, StatusBadge } from "@/components/portal/primitives";
import { customer, property } from "@/data/portal";

export const Route = createFileRoute("/_portal/profile")({
  head: () => ({
    meta: [
      { title: "My Profile — BuildIQ Properties" },
      {
        name: "description",
        content:
          "Manage your customer profile, contact details, notification preferences and account security settings.",
      },
      { property: "og:title", content: "My Profile — BuildIQ Properties" },
      {
        property: "og:description",
        content: "Your details, preferences and account security in one place.",
      },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      <PageHeader
        title="My Profile"
        description="Your registered details for BuildIQ Heights."
        action={
          <Button
            variant="outline"
            className="rounded-xl"
            onClick={() => toast.success("Profile editing opens in the live portal.")}
          >
            <Pencil className="size-4" /> Edit Profile
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <SectionCard>
          <div className="flex flex-col items-center text-center">
            <span className="flex size-20 items-center justify-center rounded-3xl bg-brand-deep text-xl font-extrabold text-brand-foreground">
              {customer.initials}
            </span>
            <h2 className="mt-4 text-lg font-bold">{customer.name}</h2>
            <p className="text-sm text-muted-foreground">{customer.customerId}</p>
            <div className="mt-3">
              <StatusBadge label="Verified customer" tone="success" />
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              {property.project} · {property.tower} — {property.unit}
            </p>
          </div>
        </SectionCard>

        <SectionCard title="Contact Details">
          <dl>
            <InfoRow label="Full name" value={customer.name} />
            <InfoRow label="Email" value={customer.email} />
            <InfoRow label="Phone" value={customer.phone} />
            <InfoRow label="Correspondence address" value={customer.address} />
            <InfoRow label="Emergency contact" value={customer.emergencyContact} />
            <InfoRow label="Preferred language" value={customer.language} />
          </dl>
        </SectionCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard title="Notification Preferences">
          <div className="space-y-4">
            {[
              ["Payment reminders", "Due dates and receipt confirmations", true],
              ["Construction updates", "Weekly progress and site photos", true],
              ["Document alerts", "New and verified documents", true],
              ["Announcements", "Developer news and events", false],
            ].map(([title, detail, on]) => (
              <div
                key={title as string}
                className="flex items-center justify-between gap-4 rounded-2xl border border-border p-4"
              >
                <div>
                  <Label className="text-sm font-semibold">{title as string}</Label>
                  <p className="text-xs text-muted-foreground">{detail as string}</p>
                </div>
                <Switch defaultChecked={on as boolean} aria-label={title as string} />
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Security">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-border p-4">
              <div className="flex items-center gap-3">
                <KeyRound className="size-5 text-brand" />
                <div>
                  <p className="text-sm font-semibold">Password</p>
                  <p className="text-xs text-muted-foreground">Last changed 4 months ago</p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl"
                onClick={() => toast.success("Password reset link sent to your email.")}
              >
                Change
              </Button>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-border p-4">
              <div className="flex items-center gap-3">
                <Smartphone className="size-5 text-brand" />
                <div>
                  <p className="text-sm font-semibold">Two-step verification (OTP)</p>
                  <p className="text-xs text-muted-foreground">
                    OTP on your registered mobile number
                  </p>
                </div>
              </div>
              <Switch defaultChecked aria-label="Two-step verification" />
            </div>
            <div className="flex items-start gap-3 rounded-2xl bg-brand-tint p-4">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-brand" />
              <p className="text-xs leading-relaxed text-muted-foreground">
                Your information is protected with secure access controls. Document downloads and
                logins are recorded in your audit log.
              </p>
            </div>
            <Button
              variant="outline"
              className="w-full rounded-xl text-danger"
              onClick={() => {
                toast.success("You have been signed out.");
                void navigate({ to: "/login" });
              }}
            >
              <LogOut className="size-4" /> Logout
            </Button>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
