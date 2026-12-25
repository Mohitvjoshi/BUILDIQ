import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Download, FileText, MapPin, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  InfoRow,
  PageHeader,
  ProgressBar,
  SectionCard,
  StatusBadge,
  toneForStatus,
} from "@/components/portal/primitives";
import { constructionStages, documents, paymentTimeline, property } from "@/data/portal";
import { formatDate, formatINR } from "@/lib/format";

export const Route = createFileRoute("/_portal/property")({
  head: () => ({
    meta: [
      { title: "My Property — BuildIQ Heights, Tower B 1204" },
      {
        name: "description",
        content:
          "Complete details of your BuildIQ Heights unit: tower, floor, area, parking, RERA registration and possession date.",
      },
      { property: "og:title", content: "My Property — BuildIQ Properties" },
      {
        property: "og:description",
        content: "Every detail of your unit at BuildIQ Heights in one place.",
      },
    ],
  }),
  component: MyProperty,
});

function MyProperty() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="My Property"
        description="Comprehensive asset specifications, floor plan, and ownership records for Tower B — 1204."
        action={
          <Button
            variant="outline"
            className="rounded-xl"
            onClick={() =>
              toast.success("Downloaded Unit Specification Sheet (PDF)", {
                description: "Unit 1204, Tower B • BuildIQ Heights",
              })
            }
          >
            <Download className="size-4" /> Download Unit Sheet
          </Button>
        }
      />

      <section className="overflow-hidden rounded-4xl border border-border bg-card shadow-[var(--shadow-lift)]">
        <div className="relative">
          <img
            src={property.image}
            alt={`${property.project} exterior`}
            width={1600}
            height={1000}
            className="h-64 w-full object-cover sm:h-80"
          />
          <div className="absolute top-4 left-4">
            <StatusBadge label={property.status} tone="brand" />
          </div>
        </div>
        <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">{property.project}</h2>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="size-4" /> {property.location}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              ["Tower", property.tower],
              ["Unit", property.unit],
              ["Config", property.configuration],
              ["Carpet", property.carpetArea],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="text-xs text-muted-foreground">{k}</p>
                <p className="text-sm font-bold">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Tabs defaultValue="overview">
        <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 rounded-2xl bg-brand-tint p-1.5">
          {["overview", "details", "floor-plan", "documents", "progress", "payments"].map((t) => (
            <TabsTrigger key={t} value={t} className="rounded-xl px-4 py-2 text-sm capitalize">
              {t.replace("-", " ")}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <SectionCard title="Unit Summary">
              <dl>
                <InfoRow label="Project" value={property.project} />
                <InfoRow label="Developer" value={property.developer} />
                <InfoRow label="Tower & Unit" value={`${property.tower} — ${property.unit}`} />
                <InfoRow label="Floor" value={property.floor} />
                <InfoRow label="Configuration" value={property.configuration} />
                <InfoRow
                  label="Status"
                  value={<StatusBadge label={property.status} tone="brand" />}
                />
              </dl>
            </SectionCard>
            <SectionCard title="Key Dates">
              <dl>
                <InfoRow label="Booking date" value={formatDate(property.bookingDate)} />
                <InfoRow label="Agreement executed" value="24 Jan 2025" />
                <InfoRow label="Registration" value="11 Feb 2025" />
                <InfoRow label="Expected possession" value="December 2027" />
              </dl>
              <div className="mt-5 flex items-start gap-3 rounded-2xl bg-brand-tint p-4">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-brand" />
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Your unit records are access-controlled and visible only to your customer ID.
                </p>
              </div>
            </SectionCard>
          </div>
        </TabsContent>

        <TabsContent value="details" className="mt-6">
          <SectionCard title="Unit Specifications">
            <dl className="grid gap-x-10 md:grid-cols-2">
              <InfoRow label="Carpet area" value={property.carpetArea} />
              <InfoRow label="Built-up area" value={property.builtUpArea} />
              <InfoRow label="Parking" value={property.parking} />
              <InfoRow label="Facing" value={property.facing} />
              <InfoRow
                label="Flooring"
                value="Vitrified tiles / laminated wood in master bedroom"
              />
              <InfoRow label="Balconies" value="2" />
              <InfoRow label="RERA registration" value={property.rera} />
              <InfoRow label="Possession" value="December 2027" />
            </dl>
          </SectionCard>
        </TabsContent>

        <TabsContent value="floor-plan" className="mt-6">
          <SectionCard title="Floor Plan — 3 BHK, Unit 1204">
            <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
              <div className="rounded-3xl border border-dashed border-border bg-brand-tint/50 p-6">
                <svg
                  viewBox="0 0 400 300"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Schematic floor plan of unit 1204"
                >
                  <rect
                    x="10"
                    y="10"
                    width="380"
                    height="280"
                    fill="var(--card)"
                    stroke="var(--brand-deep)"
                    strokeWidth="3"
                    rx="6"
                  />
                  <rect
                    x="20"
                    y="20"
                    width="160"
                    height="130"
                    fill="var(--brand-tint)"
                    stroke="var(--brand-soft)"
                    strokeWidth="2"
                  />
                  <rect
                    x="190"
                    y="20"
                    width="190"
                    height="90"
                    fill="var(--brand-tint)"
                    stroke="var(--brand-soft)"
                    strokeWidth="2"
                  />
                  <rect
                    x="190"
                    y="120"
                    width="190"
                    height="80"
                    fill="var(--brand-tint)"
                    stroke="var(--brand-soft)"
                    strokeWidth="2"
                  />
                  <rect
                    x="20"
                    y="160"
                    width="160"
                    height="120"
                    fill="var(--brand-tint)"
                    stroke="var(--brand-soft)"
                    strokeWidth="2"
                  />
                  <rect
                    x="190"
                    y="210"
                    width="190"
                    height="70"
                    fill="var(--brand-tint)"
                    stroke="var(--brand-soft)"
                    strokeWidth="2"
                  />
                  <g fill="var(--brand-deep)" fontSize="12" fontWeight="700">
                    <text x="60" y="90">
                      Living / Dining
                    </text>
                    <text x="240" y="70">
                      Master Bedroom
                    </text>
                    <text x="255" y="165">
                      Bedroom 2
                    </text>
                    <text x="70" y="225">
                      Kitchen + Utility
                    </text>
                    <text x="255" y="250">
                      Bedroom 3
                    </text>
                  </g>
                </svg>
              </div>
              <dl>
                <InfoRow label="Living / Dining" value={"18'0\u2033 × 12'6\u2033"} />
                <InfoRow label="Master bedroom" value={"13'0\u2033 × 12'0\u2033"} />
                <InfoRow label="Bedroom 2" value={"12'0\u2033 × 11'0\u2033"} />
                <InfoRow label="Bedroom 3" value={"11'0\u2033 × 10'0\u2033"} />
                <InfoRow label="Kitchen" value={"10'6\u2033 × 8'0\u2033"} />
                <InfoRow label="Balconies" value="2 (living + master)" />
              </dl>
            </div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="documents" className="mt-6">
          <SectionCard
            title="Documents Linked to Unit 1204"
            action={
              <Button asChild variant="outline" size="sm" className="rounded-xl">
                <Link to="/documents">
                  Full Document Vault <ArrowUpRight className="size-3.5" />
                </Link>
              </Button>
            }
          >
            <ul className="space-y-3">
              {documents.slice(0, 6).map((d) => (
                <li
                  key={d.id}
                  className="flex items-center gap-3 rounded-2xl border border-border p-4"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-brand-tint text-brand-deep">
                    <FileText className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{d.name}</p>
                    <p className="text-xs text-muted-foreground">{formatDate(d.uploaded)}</p>
                  </div>
                  <StatusBadge label={d.status} tone={toneForStatus(d.status)} />
                </li>
              ))}
            </ul>
          </SectionCard>
        </TabsContent>

        <TabsContent value="progress" className="mt-6">
          <SectionCard
            title="Construction Progress Affecting Your Unit"
            action={
              <Button asChild variant="outline" size="sm" className="rounded-xl">
                <Link to="/progress">
                  Detailed Milestones <ArrowUpRight className="size-3.5" />
                </Link>
              </Button>
            }
          >
            <div className="space-y-5">
              {constructionStages.slice(0, 6).map((s) => (
                <div key={s.name}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-semibold">{s.name}</span>
                    <span className="numeric font-bold text-brand-deep">{s.progress}%</span>
                  </div>
                  <ProgressBar
                    value={s.progress}
                    tone={s.progress === 100 ? "success" : "brand"}
                    label={s.name}
                  />
                </div>
              ))}
            </div>
          </SectionCard>
        </TabsContent>

        <TabsContent value="payments" className="mt-6">
          <SectionCard
            title="Payment Schedule for This Unit"
            action={
              <Button asChild variant="outline" size="sm" className="rounded-xl">
                <Link to="/payments">
                  Full Ledger & Receipts <ArrowUpRight className="size-3.5" />
                </Link>
              </Button>
            }
          >
            <ul className="space-y-3">
              {paymentTimeline.map((p) => (
                <li
                  key={p.label}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-border p-4"
                >
                  <div>
                    <p className="text-sm font-semibold">{p.label}</p>
                    <p className="numeric text-xs text-muted-foreground">{formatINR(p.amount)}</p>
                  </div>
                  <StatusBadge
                    label={p.state === "paid" ? "Paid" : "Upcoming"}
                    tone={p.state === "paid" ? "success" : "warning"}
                  />
                </li>
              ))}
            </ul>
          </SectionCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}
