import { createFileRoute } from "@tanstack/react-router";
import { Copy, Landmark, ShieldAlert, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader, SectionCard } from "@/components/portal/primitives";
import { bankAccount, booking } from "@/data/portal";

export const Route = createFileRoute("/_portal/banking")({
  head: () => ({
    meta: [
      { title: "Banking & Payment Details — BuildIQ Properties" },
      {
        name: "description",
        content:
          "Verified escrow account details for BuildIQ Heights payments, with masked account information and safety guidance.",
      },
      { property: "og:title", content: "Banking & Payment Details — BuildIQ Properties" },
      {
        property: "og:description",
        content: "Verified RERA escrow account details for your installments.",
      },
    ],
  }),
  component: BankingPage,
});

function Field({ label, value, copyable }: { label: string; value: string; copyable?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-border p-4">
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="numeric truncate text-sm font-bold">{value}</p>
      </div>
      {copyable && (
        <Button
          variant="ghost"
          size="icon"
          className="rounded-xl text-brand"
          aria-label={`Copy ${label}`}
          onClick={() => {
            void navigator.clipboard?.writeText(value);
            toast.success(`${label} copied.`);
          }}
        >
          <Copy className="size-4" />
        </Button>
      )}
    </div>
  );
}

function BankingPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Banking & Payment Details"
        description="Use only these verified details when transferring your installments."
      />

      <div className="flex items-start gap-3 rounded-3xl border border-warning bg-warning-tint p-4">
        <ShieldAlert className="mt-0.5 size-5 shrink-0 text-warning-foreground" />
        <p className="text-sm text-warning-foreground">
          Always verify payment details before transferring funds. BuildIQ Properties will never
          request payment to a personal account.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <SectionCard
          title="Collection Account"
          description="RERA designated escrow account for BuildIQ Heights."
          action={
            <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-tint text-brand-deep">
              <Landmark className="size-5" />
            </span>
          }
        >
          <div className="space-y-3">
            <Field label="Account Name" value={bankAccount.accountName} copyable />
            <Field label="Bank" value={bankAccount.bank} />
            <Field label="Account Number" value={bankAccount.accountNumber} />
            <Field label="IFSC" value={bankAccount.ifsc} copyable />
            <Field label="Account Type" value={bankAccount.accountType} />
            <Field label="SWIFT (NRI payments)" value={bankAccount.swift} copyable />
          </div>
        </SectionCard>

        <SectionCard title="Payment Guidance">
          <ul className="space-y-4 text-sm text-muted-foreground">
            <li>
              Quote your Booking ID{" "}
              <span className="font-semibold text-foreground">{booking.id}</span> in the transfer
              remarks.
            </li>
            <li>Allow 1–2 working days for the receipt to appear under Documents.</li>
            <li>
              Home loan disbursements must be routed directly by your bank to the escrow account.
            </li>
            <li>For NRI payments, use NRE/NRO accounts as permitted under FEMA guidelines.</li>
          </ul>
          <div className="mt-6 flex items-start gap-3 rounded-2xl bg-brand-tint p-4">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-brand" />
            <p className="text-xs leading-relaxed text-muted-foreground">
              Account numbers are partially masked in the portal. Full details are shared only on
              your official demand letter.
            </p>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
