import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MessageCircle,
  MessageSquareText,
  Phone,
  Plus,
  Send,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { toast } from "sonner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageHeader, SectionCard, StatusBadge, toneForStatus } from "@/components/portal/primitives";
import { customer, queries, queryCategories } from "@/data/portal";

export const Route = createFileRoute("/_portal/support")({
  head: () => ({
    meta: [
      { title: "Help & Support — BuildIQ Properties" },
      {
        name: "description",
        content:
          "Contact the BuildIQ Heights customer team by message, email or WhatsApp, and find answers to common questions.",
      },
      { property: "og:title", content: "Help & Support — BuildIQ Properties" },
      {
        property: "og:description",
        content: "Reach the BuildIQ customer team through your preferred channel.",
      },
    ],
  }),
  component: SupportPage,
});

const faqs = [
  {
    q: "When will my payment receipt appear?",
    a: "Receipts are generated within 1–2 working days of funds clearing and appear under Documents → Payment Receipts.",
  },
  {
    q: "How often is construction progress updated?",
    a: "The site engineering team publishes progress and photographs every week, usually on Monday afternoon.",
  },
  {
    q: "Can I schedule an in-person site visit?",
    a: "Yes. Site visits can be scheduled for Tower B between 10 AM and 5 PM on Saturdays with safety gear provided.",
  },
  {
    q: "How do I change my registered email or phone?",
    a: "Update it on My Profile. Changes to registered contact details are verified by the customer team via OTP.",
  },
];

function SupportPage() {
  const [ticketDialogOpen, setTicketDialogOpen] = useState(false);
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketCategory, setTicketCategory] = useState("Payments");
  const [ticketMessage, setTicketMessage] = useState("");

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject || !ticketMessage) {
      toast.error("Please fill in subject and message.");
      return;
    }
    toast.success("Query Ticket Submitted", {
      description: `Ticket ID BIQ-TKT-${Math.floor(1000 + Math.random() * 9000)} assigned. RM Rohan Mehta notified.`,
    });
    setTicketSubject("");
    setTicketMessage("");
    setTicketDialogOpen(false);
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Help & Relationship Desk"
        description="Direct communication with your dedicated Relationship Manager and customer success team."
        action={
          <Dialog open={ticketDialogOpen} onOpenChange={setTicketDialogOpen}>
            <DialogTrigger asChild>
              <Button className="rounded-xl bg-[#18181B] text-white hover:bg-black gap-2">
                <Plus className="size-4" /> Raise Query Ticket
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md rounded-3xl bg-white border border-[#E8E8EC]">
              <DialogHeader>
                <DialogTitle className="text-lg font-bold text-[#18181B]">
                  Raise a Formal Query
                </DialogTitle>
                <DialogDescription className="text-xs text-[#71717A]">
                  Tracked ticket assigned directly to Rohan Mehta and senior site supervisors.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleCreateTicket} className="space-y-4 pt-2">
                <div className="space-y-1.5">
                  <Label htmlFor="category" className="text-xs font-semibold">
                    Category
                  </Label>
                  <Select value={ticketCategory} onValueChange={setTicketCategory}>
                    <SelectTrigger id="category" className="rounded-xl">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {queryCategories.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="subject" className="text-xs font-semibold">
                    Subject
                  </Label>
                  <Input
                    id="subject"
                    required
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    placeholder="e.g. Schedule Tower B Site Inspection"
                    className="rounded-xl"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="message" className="text-xs font-semibold">
                    Description
                  </Label>
                  <Textarea
                    id="message"
                    required
                    value={ticketMessage}
                    onChange={(e) => setTicketMessage(e.target.value)}
                    placeholder="Please specify any unit reference or details..."
                    rows={3}
                    className="rounded-xl resize-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="rounded-xl text-xs"
                    onClick={() => setTicketDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="rounded-xl text-xs bg-[#18181B] text-white hover:bg-black gap-1.5"
                  >
                    <Send className="size-3.5" /> Submit Ticket
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        }
      />

      {/* 3 Direct Primary Contact Channels */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* WhatsApp Channel */}
        <div className="rounded-3xl border border-[#E8E8EC] bg-white p-6 shadow-xs flex flex-col justify-between hover:border-[#18181B] transition-colors">
          <div>
            <div className="flex items-center justify-between">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-[#D7F5DC] text-[#15803D]">
                <MessageCircle className="size-5" />
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#15803D] bg-[#D7F5DC] px-2 py-0.5 rounded-full">
                Instant Chat
              </span>
            </div>
            <h2 className="mt-4 text-base font-bold text-[#18181B]">WhatsApp Concierge</h2>
            <p className="mt-1 text-xs text-[#71717A] leading-relaxed">
              Connect directly with Rohan Mehta on WhatsApp for quick photo updates and routine inquiries.
            </p>
          </div>
          <a
            href={`https://wa.me/919099921188?text=Hello%20Rohan,%20I%20am%20${encodeURIComponent(customer.name)}%20(Unit%201204,%20Tower%20B).%20I%20have%20an%20inquiry.`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#18181B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-black transition-colors"
          >
            <MessageCircle className="size-4" /> Message on WhatsApp
          </a>
        </div>

        {/* Direct Call Channel */}
        <div className="rounded-3xl border border-[#E8E8EC] bg-white p-6 shadow-xs flex flex-col justify-between hover:border-[#18181B] transition-colors">
          <div>
            <div className="flex items-center justify-between">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-[#ECECEE] text-[#18181B]">
                <Phone className="size-5" />
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#71717A] bg-[#F4F4F6] px-2 py-0.5 rounded-full">
                9 AM – 7 PM IST
              </span>
            </div>
            <h2 className="mt-4 text-base font-bold text-[#18181B]">Direct RM Helpline</h2>
            <p className="mt-1 text-xs text-[#71717A] leading-relaxed">
              Dedicated line for urgent legal, escrow, or registration queries regarding Tower B.
            </p>
          </div>
          <a
            href="tel:+919099921188"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8E8EC] bg-[#F4F4F6] hover:bg-[#E5E5EA] px-4 py-2.5 text-xs font-semibold text-[#18181B] transition-colors"
          >
            <Phone className="size-4" /> {customer.rmPhone}
          </a>
        </div>

        {/* Email & Ticket Desk */}
        <div className="rounded-3xl border border-[#E8E8EC] bg-white p-6 shadow-xs flex flex-col justify-between hover:border-[#18181B] transition-colors">
          <div>
            <div className="flex items-center justify-between">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-[#ECECEE] text-[#18181B]">
                <Mail className="size-5" />
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#71717A] bg-[#F4F4F6] px-2 py-0.5 rounded-full">
                Formal Record
              </span>
            </div>
            <h2 className="mt-4 text-base font-bold text-[#18181B]">Support Email</h2>
            <p className="mt-1 text-xs text-[#71717A] leading-relaxed">
              care@buildiq.in — audited customer records with written resolution within 24 business hours.
            </p>
          </div>
          <a
            href="mailto:care@buildiq.in?subject=BuildIQ%20Heights%20Unit%201204%20Inquiry"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8E8EC] bg-[#F4F4F6] hover:bg-[#E5E5EA] px-4 py-2.5 text-xs font-semibold text-[#18181B] transition-colors"
          >
            <Mail className="size-4" /> Compose Email
          </a>
        </div>
      </div>

      {/* Relationship Manager Spotlight & Active Queries Section */}
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        {/* Tracked Active Queries Table */}
        <SectionCard
          title="Active & Recent Queries"
          description="Formal query tickets raised against Tower B — Unit 1204."
          action={
            <Link
              to="/queries"
              className="text-xs font-semibold text-[#18181B] hover:underline flex items-center gap-1"
            >
              Full Query Desk <ExternalLink className="size-3" />
            </Link>
          }
        >
          <div className="divide-y divide-[#E8E8EC]">
            {queries.map((q) => (
              <div key={q.id} className="py-3.5 flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#18181B] truncate">{q.subject}</span>
                    <span className="text-[10px] text-[#71717A] bg-[#F4F4F6] px-2 py-0.5 rounded">
                      {q.category}
                    </span>
                  </div>
                  <p className="text-xs text-[#71717A] mt-1 line-clamp-1">
                    {q.thread[q.thread.length - 1]?.message}
                  </p>
                  <p className="text-[10px] text-[#A1A1AA] mt-0.5">
                    Updated: {q.thread[q.thread.length - 1]?.date ?? q.created}
                  </p>
                </div>
                <StatusBadge label={q.status} tone={toneForStatus(q.status)} />
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Relationship Manager Card */}
        <div className="flex flex-col gap-4">
          <SectionCard title="Your Relationship Manager">
            <div className="flex items-center gap-4">
              <span className="flex size-14 items-center justify-center rounded-2xl bg-[#18181B] text-base font-bold text-white shadow-xs">
                RM
              </span>
              <div>
                <p className="text-base font-extrabold text-[#18181B]">
                  {customer.relationshipManager}
                </p>
                <p className="text-xs text-[#71717A] mt-0.5">
                  Senior Customer Officer • BuildIQ Heights
                </p>
                <div className="flex items-center gap-1.5 mt-1 text-[11px] text-[#10B981] font-semibold">
                  <span className="size-2 rounded-full bg-[#10B981] animate-pulse" />
                  Available Now (Office Hours)
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-2 text-xs">
              <div className="p-3 rounded-xl bg-[#F4F4F6] border border-[#E8E8EC] flex justify-between">
                <span className="text-[#71717A]">Office Location:</span>
                <span className="font-semibold text-[#18181B]">BuildIQ Experience Centre, Vesu</span>
              </div>
              <div className="p-3 rounded-xl bg-[#F4F4F6] border border-[#E8E8EC] flex justify-between">
                <span className="text-[#71717A]">Average Response:</span>
                <span className="font-semibold text-[#18181B]">&lt; 15 mins (WhatsApp)</span>
              </div>
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-2xl bg-[#D7F5DC]/40 border border-[#D7F5DC] p-3.5">
              <ShieldCheck className="mt-0.5 size-4.5 shrink-0 text-[#15803D]" />
              <p className="text-xs leading-relaxed text-[#15803D]">
                BuildIQ executives never request OTPs, passwords, or offline cash payments. Always verify
                the official RERA Escrow account before initiating transfers.
              </p>
            </div>
          </SectionCard>

          {/* Quick FAQ Accordion */}
          <SectionCard title="Frequently Asked Questions">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`item-${i}`} className="border-b border-[#E8E8EC]">
                  <AccordionTrigger className="text-left text-xs font-semibold text-[#18181B] hover:no-underline py-2.5">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-xs text-[#71717A] leading-relaxed">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
