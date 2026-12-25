import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Bell, FileText, Hammer, Megaphone, MessageSquareText, Wallet } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { EmptyState, PageHeader, SectionCard, StatusBadge } from "@/components/portal/primitives";
import { notifications } from "@/data/portal";
import type { NotificationCategory } from "@/data/portal";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_portal/notifications")({
  head: () => ({
    meta: [
      { title: "Notifications — BuildIQ Properties" },
      {
        name: "description",
        content:
          "Payment reminders, construction progress alerts, document verifications and query responses for your unit.",
      },
      { property: "og:title", content: "Notifications — BuildIQ Properties" },
      { property: "og:description", content: "Everything that changed on your property account." },
    ],
  }),
  component: NotificationsPage,
});

const icons: Record<NotificationCategory, LucideIcon> = {
  Payments: Wallet,
  Project: Hammer,
  Documents: FileText,
  Queries: MessageSquareText,
  Announcements: Megaphone,
};

const filters: (NotificationCategory | "All")[] = [
  "All",
  "Payments",
  "Project",
  "Documents",
  "Queries",
  "Announcements",
];

function NotificationsPage() {
  const [filter, setFilter] = useState<NotificationCategory | "All">("All");
  const list = notifications.filter((n) => filter === "All" || n.category === filter);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Notifications"
        description="Everything that changed on your property account."
      />

      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
              filter === f
                ? "border-brand bg-brand text-brand-foreground"
                : "border-border bg-card text-muted-foreground hover:bg-brand-tint",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <SectionCard>
        {list.length === 0 ? (
          <EmptyState
            icon={Bell}
            title="No notifications"
            description="You are all caught up for this category."
          />
        ) : (
          <ul className="space-y-3">
            {list.map((n) => {
              const Icon = icons[n.category];
              return (
                <li
                  key={n.id}
                  className={cn(
                    "flex items-start gap-4 rounded-2xl border p-4",
                    n.unread ? "border-brand-soft bg-brand-tint/60" : "border-border",
                  )}
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-card text-brand-deep">
                    <Icon className="size-4" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">{n.title}</p>
                    <p className="text-xs text-muted-foreground">{formatDate(n.time)}</p>
                  </div>
                  <StatusBadge label={n.category} tone={n.unread ? "brand" : "neutral"} />
                </li>
              );
            })}
          </ul>
        )}
      </SectionCard>
    </div>
  );
}
