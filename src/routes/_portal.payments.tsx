import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  BadgeIndianRupee,
  Banknote,
  CalendarClock,
  CheckCircle2,
  Copy,
  Download,
  Eye,
  Landmark,
  ShieldAlert,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  EmptyState,
  MetricCard,
  PageHeader,
  ProgressRing,
  SectionCard,
  StatusBadge,
  toneForStatus,
} from "@/components/portal/primitives";
import { bankAccount, booking, customer, financials, paymentChart, paymentTimeline, payments, property } from "@/data/portal";
import { formatDate, formatINR, formatINRShort } from "@/lib/format";

export const Route = createFileRoute("/_portal/payments")({
  head: () => ({
    meta: [
      { title: "Payments — BuildIQ Properties Customer Portal" },
      {
        name: "description",
        content:
          "Payment summary, installment schedule, complete payment history and downloadable receipts for your BuildIQ Heights unit.",
      },
      { property: "og:title", content: "Payments — BuildIQ Properties" },
      {
        property: "og:description",
        content: "See what you have paid, what is due and download every receipt.",
      },
    ],
  }),
  component: PaymentsPage,
});

function PaymentsPage() {
  const [tab, setTab] = useState("summary");
  const [previewReceipt, setPreviewReceipt] = useState<(typeof payments)[0] | null>(null);
  const history = payments.filter((p) => p.status === "Paid");
  const upcoming = payments.filter((p) => p.status === "Upcoming");

  return (
    <div className="space-y-8">
      <PageHeader
        title="Payments & Ledger"
        description="Verified installment schedule, financial ledger, receipts and RERA escrow bank details."
        action={
          <Button
            variant="outline"
            className="rounded-xl"
            onClick={() => setTab("escrow")}
          >
            <Landmark className="size-4" /> Escrow Account
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          icon={BadgeIndianRupee}
          label="Total Agreement Value"
          value={formatINRShort(financials.agreementValue)}
          hint="Booking value"
        />
        <MetricCard
          icon={Wallet}
          label="Amount Paid"
          value={formatINRShort(financials.paid)}
          hint="5 installments cleared"
          hintTone="success"
        />
        <MetricCard
          icon={Banknote}
          label="Outstanding Balance"
          value={formatINRShort(financials.outstanding)}
          hint="3 milestones remaining"
          hintTone="brand"
        />
        <MetricCard
          icon={CalendarClock}
          label="Next Installment"
          value={formatINRShort(financials.nextPayment)}
          hint={`Due ${formatDate(financials.nextDueDate)}`}
          hintTone="warning"
        />
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 rounded-2xl bg-brand-tint p-1.5">
          <TabsTrigger value="summary" className="rounded-xl px-4 py-2 text-sm">
            Summary
          </TabsTrigger>
          <TabsTrigger value="upcoming" className="rounded-xl px-4 py-2 text-sm">
            Upcoming Milestones
          </TabsTrigger>
          <TabsTrigger value="history" className="rounded-xl px-4 py-2 text-sm">
            Payment History
          </TabsTrigger>
          <TabsTrigger value="receipts" className="rounded-xl px-4 py-2 text-sm">
            Receipts ({history.length})
          </TabsTrigger>
          <TabsTrigger value="escrow" className="rounded-xl px-4 py-2 text-sm">
            Banking & Escrow
          </TabsTrigger>
        </TabsList>

        <TabsContent value="summary" className="mt-6 space-y-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            <SectionCard title="Payment Progress">
              <div className="flex flex-col items-center gap-6 sm:flex-row">
                <ProgressRing value={financials.paidPercent}>
                  <span className="numeric text-3xl font-extrabold text-brand-deep">
                    {financials.paidPercent}%
                  </span>
                  <span className="text-xs text-muted-foreground">paid</span>
                </ProgressRing>
                <div className="space-y-3 text-sm">
                  <p className="numeric text-lg font-bold text-success">
                    {formatINRShort(financials.paid)} paid
                  </p>
                  <p className="numeric text-lg font-bold text-brand-deep">
                    {formatINRShort(financials.outstanding)} remaining
                  </p>
                  <p className="text-muted-foreground">
                    Next: {formatINR(financials.nextPayment)} on{" "}
                    {formatDate(financials.nextDueDate)}
                  </p>
                </div>
              </div>
            </SectionCard>

            <SectionCard title="Payments Made" description="Amounts in ₹ Lakh.">
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={paymentChart} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                    <CartesianGrid vertical={false} stroke="var(--border)" />
                    <XAxis
                      dataKey="period"
                      tickLine={false}
                      axisLine={false}
                      fontSize={12}
                      stroke="var(--muted-foreground)"
                    />
                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      fontSize={12}
                      stroke="var(--muted-foreground)"
                    />
                    <Tooltip
                      cursor={{ fill: "var(--brand-tint)" }}
                      contentStyle={{
                        borderRadius: 16,
                        border: "1px solid var(--border)",
                        fontSize: 12,
                      }}
                      formatter={(v: number) => [`₹${v} L`, "Paid"]}
                    />
                    <Bar
                      dataKey="amount"
                      fill="var(--brand)"
                      radius={[8, 8, 0, 0]}
                      maxBarSize={38}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </SectionCard>
          </div>

          <SectionCard title="Payment Timeline" description="Construction-linked payment plan.">
            <ol className="grid gap-3 md:grid-cols-2">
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
            </ol>
          </SectionCard>
        </TabsContent>

        <TabsContent value="upcoming" className="mt-6 space-y-4">
          {upcoming.length === 0 ? (
            <EmptyState
              icon={CalendarClock}
              title="No upcoming payments"
              description="You are fully paid up for this stage."
            />
          ) : (
            upcoming.map((p, i) => (
              <SectionCard key={p.id}>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-brand-deep">Installment #{p.id}</p>
                    <p className="numeric mt-1 text-3xl font-extrabold text-brand-deep">
                      {formatINR(p.amount)}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {p.description} · Due {formatDate(p.date)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusBadge label={i === 0 ? "Due soon" : "Upcoming"} tone="warning" />
                    <Button
                      className="rounded-xl"
                      onClick={() => toast.success("Payment gateway will open in the live portal.")}
                    >
                      Pay Now
                    </Button>
                  </div>
                </div>
              </SectionCard>
            ))
          )}
        </TabsContent>

        <TabsContent value="history" className="mt-6">
          <SectionCard title="Payment History" padded={false}>
            <div className="mt-5 hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead className="border-y border-border bg-brand-tint/60 text-xs text-muted-foreground">
                  <tr>
                    {[
                      "Date",
                      "Description",
                      "Amount",
                      "Method",
                      "Transaction ID",
                      "Status",
                      "Receipt",
                    ].map((h) => (
                      <th key={h} className="px-6 py-3 font-semibold whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {payments.map((p) => (
                    <tr key={p.id} className="border-b border-border last:border-0">
                      <td className="px-6 py-4 whitespace-nowrap">{formatDate(p.date)}</td>
                      <td className="px-6 py-4">{p.description}</td>
                      <td className="numeric px-6 py-4 font-semibold whitespace-nowrap">
                        {formatINR(p.amount)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">{p.method}</td>
                      <td className="px-6 py-4 text-muted-foreground whitespace-nowrap">
                        {p.txnId}
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge label={p.status} tone={toneForStatus(p.status)} />
                      </td>
                      <td className="px-6 py-4">
                        {p.status === "Paid" ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="rounded-xl text-brand"
                            onClick={() => setPreviewReceipt(p)}
                          >
                            <Eye className="size-4" /> View Receipt
                          </Button>
                        ) : (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="rounded-xl text-muted-foreground hover:text-brand"
                            onClick={() =>
                              toast.info("Demand Letter generated on milestone trigger.")
                            }
                          >
                            <Download className="size-4" /> Demand Letter
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ul className="mt-5 space-y-3 p-5 md:hidden">
              {payments.map((p) => (
                <li
                  key={p.id}
                  onClick={() => p.status === "Paid" && setPreviewReceipt(p)}
                  className="rounded-2xl border border-border p-4 cursor-pointer hover:border-[#18181B]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">{p.description}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatDate(p.date)} · {p.method}
                      </p>
                    </div>
                    <StatusBadge label={p.status} tone={toneForStatus(p.status)} />
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <p className="numeric text-lg font-bold text-brand-deep">
                      {formatINR(p.amount)}
                    </p>
                    {p.status === "Paid" && (
                      <span className="text-xs text-brand underline font-medium">View Receipt</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </SectionCard>
        </TabsContent>

        <TabsContent value="receipts" className="mt-6">
          <SectionCard title="Receipts" description={`${history.length} verified receipts available for Unit 1204.`}>
            <ul className="grid gap-3 md:grid-cols-2">
              {history.map((p) => (
                <li
                  key={p.id}
                  onClick={() => setPreviewReceipt(p)}
                  className="flex items-center gap-3 rounded-2xl border border-border p-4 hover:border-[#18181B] transition-colors cursor-pointer group"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-brand-tint text-brand-deep">
                    <Download className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold group-hover:text-black">
                      Receipt — Installment #{p.id}
                    </p>
                    <p className="numeric text-xs text-muted-foreground">
                      {formatINR(p.amount)} · {formatDate(p.date)}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="rounded-xl text-brand"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreviewReceipt(p);
                    }}
                  >
                    <Eye className="size-4" />
                  </Button>
                </li>
              ))}
            </ul>
          </SectionCard>
        </TabsContent>

        {/* Banking & Escrow Tab */}
        <TabsContent value="escrow" className="mt-6 space-y-6">
          <SectionCard
            title="Official RERA Escrow Bank Account"
            description="Use only these verified banking details when transferring milestone installments via RTGS / NEFT / IMPS."
          >
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-2xl border border-warning bg-warning-tint p-4">
                <ShieldAlert className="mt-0.5 size-5 shrink-0 text-warning" />
                <div className="text-xs leading-relaxed text-warning-foreground">
                  <p className="font-bold">RERA Mandated Safe Escrow Account</p>
                  <p className="mt-0.5">
                    70% of funds deposited to this account are locked exclusively for the construction
                    of BuildIQ Heights as required by RERA Gujarat regulations. Never transfer to any
                    personal or third-party bank accounts.
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["Bank & Branch", bankAccount.bank, false],
                  ["Account Name", bankAccount.accountName, true],
                  ["Account Number (Masked)", bankAccount.accountNumber, true],
                  ["IFSC Code", bankAccount.ifsc, true],
                  ["Account Type", bankAccount.accountType, false],
                  ["RERA Registration Number", property.rera, true],
                ].map(([label, value, copyable]) => (
                  <div
                    key={label as string}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-[#E8E8EC] p-4 bg-white"
                  >
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">{label as string}</p>
                      <p className="numeric truncate text-sm font-bold text-[#18181B] mt-0.5">
                        {value as string}
                      </p>
                    </div>
                    {copyable && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-xl text-brand hover:bg-[#F4F4F6]"
                        aria-label={`Copy ${label as string}`}
                        onClick={() => {
                          void navigator.clipboard?.writeText(value as string);
                          toast.success(`${label as string} copied to clipboard.`);
                        }}
                      >
                        <Copy className="size-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </SectionCard>
        </TabsContent>
      </Tabs>

      {/* Verified Receipt Preview Dialog */}
      <Dialog open={!!previewReceipt} onOpenChange={(open) => !open && setPreviewReceipt(null)}>
        <DialogContent className="sm:max-w-md rounded-3xl bg-white border border-[#E8E8EC]">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-1">
              <ShieldCheck className="size-5 text-[#10B981]" />
              <span className="text-xs font-bold text-[#10B981] uppercase tracking-wider">
                Official Payment Receipt
              </span>
            </div>
            <DialogTitle className="text-lg font-bold text-[#18181B]">
              Receipt: {previewReceipt?.description}
            </DialogTitle>
            <DialogDescription className="text-xs text-[#71717A]">
              Installment #{previewReceipt?.id} • Transferred via {previewReceipt?.method}
            </DialogDescription>
          </DialogHeader>

          <div className="my-3 p-4 rounded-2xl bg-[#F4F4F6] border border-[#E8E8EC] space-y-2.5 text-xs">
            <div className="flex justify-between">
              <span className="text-[#71717A]">Cleared Amount:</span>
              <span className="font-extrabold text-base text-[#18181B] numeric tabular-nums">
                {previewReceipt && formatINR(previewReceipt.amount)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#71717A]">Date of Credit:</span>
              <span className="font-semibold text-[#18181B]">
                {previewReceipt && formatDate(previewReceipt.date)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#71717A]">Bank Transaction / UTR:</span>
              <span className="font-mono font-semibold text-[#18181B]">
                {previewReceipt?.txnId}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#71717A]">Unit Assigned:</span>
              <span className="font-semibold text-[#18181B]">
                Tower B — Unit 1204 ({customer.name})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#71717A]">RERA Escrow Stamp:</span>
              <span className="font-semibold text-[#10B981] flex items-center gap-1">
                <CheckCircle2 className="size-3.5" /> Reconciled & Audited
              </span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <Button
              variant="outline"
              className="rounded-xl text-xs"
              onClick={() => setPreviewReceipt(null)}
            >
              Close
            </Button>
            <Button
              className="rounded-xl text-xs bg-[#18181B] text-white hover:bg-black gap-1.5"
              onClick={() => {
                toast.success(`Downloaded Receipt #${previewReceipt?.id}`);
                setPreviewReceipt(null);
              }}
            >
              <Download className="size-3.5" />
              Download PDF Receipt
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
