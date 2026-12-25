import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  InfoRow,
  PageHeader,
  SectionCard,
  StatusBadge,
  Timeline,
} from "@/components/portal/primitives";
import { booking, customer, property } from "@/data/portal";
import { formatDate, formatINR } from "@/lib/format";

export const Route = createFileRoute("/_portal/booking")({
  head: () => ({
    meta: [
      { title: "Booking Summary — BuildIQ Properties" },
      {
        name: "description",
        content:
          "Booking ID, agreement value, booking amount, registration status and your journey from enquiry to possession.",
      },
      { property: "og:title", content: "Booking Summary — BuildIQ Properties" },
      {
        property: "og:description",
        content: "Track your booking journey from enquiry to possession.",
      },
    ],
  }),
  component: BookingSummary,
});

function BookingSummary() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Booking Summary"
        description="Your booking record for BuildIQ Heights, Tower B — 1204."
        action={
          <Button variant="outline" className="rounded-xl">
            <Download className="size-4" /> Download booking sheet
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <SectionCard
          title="Booking Details"
          action={<StatusBadge label={booking.status} tone="success" />}
        >
          <dl>
            <InfoRow label="Booking ID" value={booking.id} />
            <InfoRow label="Project" value={property.project} />
            <InfoRow
              label="Unit"
              value={`${property.tower} — ${property.unit}, ${property.floor}`}
            />
            <InfoRow label="Customer name" value={customer.name} />
            <InfoRow label="Customer ID" value={customer.customerId} />
            <InfoRow label="Booking date" value={formatDate(property.bookingDate)} />
            <InfoRow label="Agreement value" value={formatINR(booking.agreementValue)} />
            <InfoRow label="Booking amount" value={formatINR(booking.bookingAmount)} />
            <InfoRow
              label="Payment status"
              value={<StatusBadge label={booking.paymentStatus} tone="success" />}
            />
            <InfoRow label="Expected possession" value="December 2027" />
          </dl>
        </SectionCard>

        <div className="space-y-6">
          <SectionCard title="Booking Journey" description="Your current stage is highlighted.">
            <Timeline
              items={booking.stages.map((s) => ({ label: s.label, date: s.date, state: s.state }))}
            />
          </SectionCard>

          <SectionCard title="Relationship Manager">
            <div className="flex items-center gap-4">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-deep text-sm font-bold text-brand-foreground">
                RM
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold">{customer.relationshipManager}</p>
                <p className="text-xs text-muted-foreground">Customer Relations — BuildIQ Heights</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button variant="outline" className="rounded-xl">
                <Phone className="size-4" /> {customer.rmPhone}
              </Button>
              <Button asChild className="rounded-xl">
                <Link to="/queries">Raise a query</Link>
              </Button>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
