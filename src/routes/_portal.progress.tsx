import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Building2, CalendarClock, Camera, Download, Eye, ImageIcon, Maximize2, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  MetricCard,
  PageHeader,
  ProgressBar,
  ProgressRing,
  SectionCard,
  StatusBadge,
  Timeline,
  toneForStatus,
} from "@/components/portal/primitives";
import { constructionStages, gallery, galleryCategories, milestones, towers } from "@/data/portal";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_portal/progress")({
  head: () => ({
    meta: [
      { title: "Project Construction Progress — BuildIQ Heights" },
      {
        name: "description",
        content:
          "Live construction progress at BuildIQ Heights: stage-wise completion, tower status, milestones and site photographs.",
      },
      { property: "og:title", content: "Project Construction Progress — BuildIQ Heights" },
      {
        property: "og:description",
        content: "Stage-wise and tower-wise construction progress with site photos.",
      },
    ],
  }),
  component: ProgressPage,
});

function ProgressPage() {
  const [selectedTower, setSelectedTower] = useState("B");
  const [galleryFilter, setGalleryFilter] = useState("All");
  const [previewPhoto, setPreviewPhoto] = useState<(typeof gallery)[0] | null>(null);
  const tower = towers.find((t) => t.id === selectedTower) ?? towers[1]!;
  const photos = gallery.filter((g) => galleryFilter === "All" || g.category === galleryFilter);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Project Construction Progress"
        description="BuildIQ Heights, Vesu — Surat. Live civil tracking updated weekly by site engineers."
        action={
          <Button asChild variant="outline" className="rounded-xl">
            <Link to="/updates" className="flex items-center gap-2">
              <Camera className="size-4" /> Live Photo Feed
            </Link>
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <SectionCard title="Overall Progress">
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            <ProgressRing value={72}>
              <span className="numeric text-3xl font-extrabold text-brand-deep">72%</span>
              <span className="text-xs text-muted-foreground">complete</span>
            </ProgressRing>
            <div className="space-y-3 text-sm">
              <p className="font-semibold text-success">+4% this month</p>
              <p className="text-muted-foreground">Expected possession</p>
              <p className="text-lg font-bold text-brand-deep">December 2027</p>
              <StatusBadge label="On Schedule" tone="success" />
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Construction Stages">
          <div className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {constructionStages.map((s) => (
              <div key={s.name}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-semibold">{s.name}</span>
                  <span className="numeric font-bold text-brand-deep">
                    {s.progress}% {s.progress === 100 && "✓"}
                  </span>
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
      </div>

      <SectionCard
        title="Tower Progress"
        description="Select a tower to see current site activity."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {towers.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedTower(t.id)}
              className={cn(
                "rounded-3xl border p-5 text-left transition-shadow hover:shadow-[var(--shadow-lift)]",
                selectedTower === t.id ? "border-brand bg-brand-tint" : "border-border bg-card",
              )}
              aria-pressed={selectedTower === t.id}
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm font-bold">
                  <Building2 className="size-4 text-brand" /> {t.name}
                </span>
                {t.yours && <StatusBadge label="Your tower" tone="brand" />}
              </div>
              <p className="numeric mt-3 text-3xl font-extrabold text-brand-deep">{t.progress}%</p>
              <ProgressBar value={t.progress} className="mt-3" label={`${t.name} progress`} />
              <p className="mt-3 text-xs text-muted-foreground">{t.activity}</p>
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 rounded-3xl bg-brand-tint p-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs text-muted-foreground">Current floor</p>
            <p className="text-sm font-bold">{tower.currentFloor}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Current activity</p>
            <p className="text-sm font-bold">{tower.activity}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Next milestone</p>
            <p className="text-sm font-bold">{tower.next}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Expected completion</p>
            <p className="text-sm font-bold">{tower.expected}</p>
            <div className="mt-2">
              <StatusBadge label={tower.status} tone={toneForStatus(tower.status)} />
            </div>
          </div>
        </div>
      </SectionCard>

      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          icon={TrendingUp}
          label="Stages completed"
          value="1 of 8"
          hint="Foundation completed"
          hintTone="success"
        />
        <MetricCard
          icon={Building2}
          label="Your tower (B)"
          value="82%"
          hint="12th floor electrical work"
          hintTone="brand"
        />
        <MetricCard
          icon={CalendarClock}
          label="Possession"
          value="Dec 2027"
          hint="On schedule"
          hintTone="success"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr] items-start">
        <div className="lg:sticky lg:top-6 space-y-5">
          <SectionCard
            title="Project Milestones"
            description="Key development targets & handover schedule."
          >
            <Timeline
              items={milestones.map((m) => ({ label: m.label, date: m.date, state: m.state }))}
            />

            <div className="mt-6 border-t border-border pt-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-muted-foreground">Milestones Completed</span>
                <span className="font-bold text-brand-deep">3 of 7 (43%)</span>
              </div>
              <ProgressBar value={43} label="Milestone progress" tone="brand" />

              <div className="mt-3 rounded-2xl bg-brand-tint border border-border/80 p-3.5 text-xs text-muted-foreground flex items-start gap-2.5">
                <div className="size-2 rounded-full bg-brand-sky mt-1.5 shrink-0 animate-pulse" />
                <p className="leading-relaxed">
                  <strong className="text-brand-deep font-bold">Current Stage: Brickwork</strong> is
                  in progress across Towers A & B. Site inspection signed off for lower floors.
                </p>
              </div>
            </div>
          </SectionCard>
        </div>

        <SectionCard
          title="Construction Photo Gallery"
          description="Real site photographs shared by the project team."
        >
          <div className="mb-5 flex flex-wrap gap-2">
            {galleryCategories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setGalleryFilter(c)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  galleryFilter === c
                    ? "border-brand bg-brand text-brand-foreground"
                    : "border-border bg-card text-muted-foreground hover:bg-brand-tint",
                )}
              >
                {c}
              </button>
            ))}
          </div>

          {photos.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-10 text-center">
              <ImageIcon className="mx-auto size-6 text-muted-foreground" />
              <p className="mt-3 text-sm font-semibold">No photos in this category yet</p>
              <p className="text-xs text-muted-foreground">
                New site photographs are uploaded every week.
              </p>
            </div>
          ) : (
            <div className="columns-1 gap-4 sm:columns-2 [&>*]:mb-4">
              {photos.map((p) => (
                <figure
                  key={p.id}
                  onClick={() => setPreviewPhoto(p)}
                  className="overflow-hidden rounded-2xl border border-border break-inside-avoid cursor-pointer group hover:border-[#18181B] transition-all bg-card"
                >
                  <div className="relative overflow-hidden aspect-[16/10] bg-[#F4F4F6]">
                    <img
                      src={p.image}
                      alt={p.caption}
                      loading="lazy"
                      width={1200}
                      height={800}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2.5 right-2.5 size-7 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center text-[#18181B] opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="size-3.5" />
                    </div>
                  </div>
                  <figcaption className="p-4">
                    <p className="text-sm font-bold text-[#18181B] group-hover:text-black">
                      {p.caption}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {p.tower} · {p.activity} · {formatDate(p.date)}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </SectionCard>
      </div>

      {/* Construction Photo Lightbox Dialog */}
      <Dialog open={!!previewPhoto} onOpenChange={(open) => !open && setPreviewPhoto(null)}>
        <DialogContent className="sm:max-w-2xl rounded-3xl bg-white border border-[#E8E8EC] p-4 sm:p-6 overflow-hidden">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-1">
              <span className="size-2 rounded-full bg-[#10B981]" />
              <span className="text-xs font-bold text-[#10B981] uppercase tracking-wider">
                Weekly Engineer Site Inspection Log
              </span>
            </div>
            <DialogTitle className="text-lg font-bold text-[#18181B]">
              {previewPhoto?.caption}
            </DialogTitle>
            <DialogDescription className="text-xs text-[#71717A]">
              {previewPhoto?.tower} • {previewPhoto?.activity} • Logged {previewPhoto && formatDate(previewPhoto.date)}
            </DialogDescription>
          </DialogHeader>

          {previewPhoto && (
            <div className="my-2 rounded-2xl overflow-hidden border border-[#E8E8EC] aspect-[16/10] bg-[#F4F4F6]">
              <img
                src={previewPhoto.image}
                alt={previewPhoto.caption}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-3 rounded-xl bg-[#F4F4F6] border border-[#E8E8EC] text-xs space-y-1">
            <div className="flex justify-between">
              <span className="text-[#71717A]">Supervising Engineer:</span>
              <span className="font-semibold text-[#18181B]">Vikram Chauhan (Lead Structural QA)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#71717A]">Site Location:</span>
              <span className="font-semibold text-[#18181B]">Tower B, Level 12–14 Slab Deck</span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button
              variant="outline"
              className="rounded-xl text-xs"
              onClick={() => setPreviewPhoto(null)}
            >
              Close
            </Button>
            <Button
              className="rounded-xl text-xs bg-[#18181B] text-white hover:bg-black gap-1.5"
              onClick={() => {
                toast.success(`Saved photo: ${previewPhoto?.caption}`);
                setPreviewPhoto(null);
              }}
            >
              <Download className="size-3.5" /> Save High-Res Photo
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
