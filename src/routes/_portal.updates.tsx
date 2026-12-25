import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { EmptyState, PageHeader, SectionCard, StatusBadge } from "@/components/portal/primitives";
import { announcements, updates } from "@/data/portal";
import { formatDate } from "@/lib/format";

export const Route = createFileRoute("/_portal/updates")({
  head: () => ({
    meta: [
      { title: "Project Updates & Announcements — BuildIQ Heights" },
      {
        name: "description",
        content:
          "Latest construction updates, site photographs and developer announcements for BuildIQ Heights, Surat.",
      },
      { property: "og:title", content: "Project Updates — BuildIQ Heights" },
      {
        property: "og:description",
        content: "Weekly construction updates and developer announcements.",
      },
    ],
  }),
  component: UpdatesPage,
});

function UpdatesPage() {
  const [openId, setOpenId] = useState<string | null>(null);
  const active = updates.find((u) => u.id === openId);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Updates"
        description="Construction updates and announcements from the BuildIQ Heights project team."
      />

      <SectionCard title="Latest Project Updates">
        {updates.length === 0 ? (
          <EmptyState
            icon={Megaphone}
            title="No new project updates"
            description="Updates are published every week by the site team."
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {updates.map((u) => (
              <article
                key={u.id}
                className="overflow-hidden rounded-3xl border border-border bg-card"
              >
                <img
                  src={u.image}
                  alt={u.title}
                  loading="lazy"
                  width={1200}
                  height={800}
                  className="h-44 w-full object-cover"
                />
                <div className="p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge label={u.tower} tone="brand" />
                    <span className="text-xs text-muted-foreground">
                      {u.activity} · {formatDate(u.date)}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-bold">{u.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{u.description}</p>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="mt-3 rounded-xl px-0 text-brand"
                    onClick={() => setOpenId(u.id)}
                  >
                    View Update <ArrowRight className="size-4" />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        )}
      </SectionCard>

      <SectionCard title="Developer Updates" description="Announcements from BuildIQ Properties.">
        <div className="grid gap-5 md:grid-cols-3">
          {announcements.map((a) => (
            <article key={a.id} className="overflow-hidden rounded-3xl border border-border">
              <img
                src={a.image}
                alt={a.title}
                loading="lazy"
                width={1200}
                height={800}
                className="h-36 w-full object-cover"
              />
              <div className="p-5">
                <p className="text-xs text-muted-foreground">{formatDate(a.date)}</p>
                <h3 className="mt-1 text-sm font-bold">{a.title}</h3>
                <p className="mt-2 text-xs text-muted-foreground">{a.description}</p>
              </div>
            </article>
          ))}
        </div>
      </SectionCard>

      <Dialog open={!!active} onOpenChange={(o) => !o && setOpenId(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl sm:max-w-2xl">
          {active && (
            <>
              <DialogHeader>
                <DialogTitle>{active.title}</DialogTitle>
              </DialogHeader>
              <img
                src={active.image}
                alt={active.title}
                loading="lazy"
                width={1200}
                height={800}
                className="w-full rounded-2xl object-cover"
              />
              <p className="text-xs text-muted-foreground">
                {active.tower} · {active.activity} · {formatDate(active.date)}
              </p>
              <p className="text-sm leading-relaxed text-foreground">{active.description}</p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
