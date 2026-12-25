import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, Clock, MessageSquareText, Paperclip, Plus, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  EmptyState,
  MetricCard,
  PageHeader,
  SectionCard,
  StatusBadge,
  toneForStatus,
} from "@/components/portal/primitives";
import { queries, queryCategories } from "@/data/portal";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_portal/queries")({
  head: () => ({
    meta: [
      { title: "Help & Queries — BuildIQ Properties" },
      {
        name: "description",
        content:
          "Raise a query with the BuildIQ Heights team and track ticket status, replies and resolutions in one place.",
      },
      { property: "og:title", content: "Help & Queries — BuildIQ Properties" },
      {
        property: "og:description",
        content: "Talk to the customer support team about payments, documents and construction.",
      },
    ],
  }),
  component: QueriesPage,
});

function QueriesPage() {
  const [selectedId, setSelectedId] = useState(queries[0]!.id);
  const [reply, setReply] = useState("");
  const selected = queries.find((q) => q.id === selectedId)!;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Help & Queries"
        description="Raise a request with the BuildIQ Heights customer team and follow its progress."
        action={<NewQueryDialog />}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          icon={MessageSquareText}
          label="Open Queries"
          value="2"
          hint="Awaiting first response"
          hintTone="brand"
        />
        <MetricCard
          icon={Clock}
          label="In Progress"
          value="1"
          hint="Being handled by project team"
          hintTone="warning"
        />
        <MetricCard
          icon={CheckCircle2}
          label="Resolved"
          value="18"
          hint="Lifetime resolved tickets"
          hintTone="success"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.3fr]">
        <SectionCard title="My Queries">
          {queries.length === 0 ? (
            <EmptyState
              icon={MessageSquareText}
              title="No queries found"
              description="Raise a query and the team will respond within 24 hours."
            />
          ) : (
            <ul className="space-y-3">
              {queries.map((q) => (
                <li key={q.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(q.id)}
                    className={cn(
                      "w-full rounded-2xl border p-4 text-left transition-colors",
                      selectedId === q.id
                        ? "border-brand bg-brand-tint"
                        : "border-border hover:bg-brand-tint/60",
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-semibold">{q.subject}</p>
                      <StatusBadge label={q.status} tone={toneForStatus(q.status)} />
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      #{q.id} · {q.category} · {formatDate(q.created)}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </SectionCard>

        <SectionCard title={`Ticket #${selected.id}`} description={selected.subject}>
          <dl className="grid grid-cols-2 gap-4 rounded-2xl bg-brand-tint p-4 sm:grid-cols-4">
            <div>
              <dt className="text-xs text-muted-foreground">Category</dt>
              <dd className="text-sm font-bold">{selected.category}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Created</dt>
              <dd className="text-sm font-bold">{formatDate(selected.created)}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Priority</dt>
              <dd className="text-sm font-bold">{selected.priority}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Assigned team</dt>
              <dd className="text-sm font-bold">{selected.team}</dd>
            </div>
          </dl>

          <ol className="mt-6 space-y-4">
            {selected.thread.map((m, i) => (
              <li
                key={i}
                className={cn("flex", m.from === "customer" ? "justify-end" : "justify-start")}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-3",
                    m.from === "customer"
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-card",
                  )}
                >
                  <p className="text-xs font-semibold opacity-80">
                    {m.author} · {formatDate(m.date)}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed">{m.message}</p>
                </div>
              </li>
            ))}
          </ol>

          {selected.status === "Resolved" ? (
            <div className="mt-6 rounded-2xl border border-border bg-success-tint p-4 text-sm text-foreground">
              This query has been resolved. Raise a new query if you need further help.
            </div>
          ) : (
            <form
              className="mt-6 space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                if (!reply.trim()) return;
                toast.success("Your reply has been sent to the support team.");
                setReply("");
              }}
            >
              <Label htmlFor="reply">Reply</Label>
              <Textarea
                id="reply"
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                rows={3}
                placeholder="Type your message to the support team..."
                className="rounded-2xl"
              />
              <div className="flex flex-wrap gap-2">
                <Button type="submit" className="rounded-xl">
                  <Send className="size-4" /> Send Reply
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-xl"
                  onClick={() => toast.success("Attachment picker opens in the live portal.")}
                >
                  <Paperclip className="size-4" /> Attach
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  className="rounded-xl"
                  onClick={() => toast.success(`Query #${selected.id} closed.`)}
                >
                  Close Query
                </Button>
              </div>
            </form>
          )}
        </SectionCard>
      </div>
    </div>
  );
}

function NewQueryDialog() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="rounded-xl">
          <Plus className="size-4" /> Raise New Query
        </Button>
      </DialogTrigger>
      <DialogContent className="rounded-3xl sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Raise a new query</DialogTitle>
          <DialogDescription>
            Our team typically responds within 24 working hours.
          </DialogDescription>
        </DialogHeader>
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setOpen(false);
            toast.success("Query submitted. You will receive a ticket ID shortly.");
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              required
              placeholder="Brief summary of your query"
              className="rounded-xl"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select defaultValue="Payment">
              <SelectTrigger id="category" className="w-full rounded-xl">
                <SelectValue placeholder="Select a category" />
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
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              required
              rows={4}
              placeholder="Describe your query in detail"
              className="rounded-2xl"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="attachment">Attachment (optional)</Label>
            <Input id="attachment" type="file" className="rounded-xl" />
          </div>
          <Button type="submit" className="w-full rounded-xl">
            Submit Query
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
