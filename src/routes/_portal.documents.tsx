import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Award, CheckCircle2, Download, Eye, FileText, Lock, Search, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  PageHeader,
  SectionCard,
  StatusBadge,
  toneForStatus,
} from "@/components/portal/primitives";
import { certificates, customer, documentCategories, documents, property, type DocStatus } from "@/data/portal";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_portal/documents")({
  head: () => ({
    meta: [
      { title: "Documents & Certificates — BuildIQ Properties" },
      {
        name: "description",
        content:
          "Secure library of your agreement, sale deed, registration, receipts, NOCs, tax documents and certificates.",
      },
      { property: "og:title", content: "Documents & Certificates — BuildIQ Properties" },
      {
        property: "og:description",
        content: "Every ownership document for your unit, securely in one library.",
      },
    ],
  }),
  component: DocumentsPage,
});

function DocumentsPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [previewDoc, setPreviewDoc] = useState<(typeof documents)[0] | null>(null);

  const filtered = useMemo(
    () =>
      documents.filter(
        (d) =>
          (category === "All" || d.category === category) &&
          d.name.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [category, query],
  );

  return (
    <div className="space-y-8">
      <PageHeader
        title="Documents"
        description="All ownership documents linked to Tower B — 1204, access-controlled to your customer ID."
      />

      <div className="flex items-start gap-3 rounded-3xl border border-border bg-brand-tint p-4">
        <ShieldCheck className="mt-0.5 size-5 shrink-0 text-brand" />
        <p className="text-sm text-muted-foreground">
          Documents are stored with encrypted, access-controlled links. Downloads are logged for
          your security.
        </p>
      </div>

      <Tabs defaultValue="documents">
        <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 rounded-2xl bg-brand-tint p-1.5">
          <TabsTrigger value="documents" className="rounded-xl px-4 py-2 text-sm">
            Document Library
          </TabsTrigger>
          <TabsTrigger value="certificates" className="rounded-xl px-4 py-2 text-sm">
            Certificates
          </TabsTrigger>
        </TabsList>

        <TabsContent value="documents" className="mt-6 space-y-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full max-w-sm">
              <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="rounded-xl bg-card pl-9"
                placeholder="Search documents"
                aria-label="Search documents"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {documentCategories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                    category === c
                      ? "border-brand bg-brand text-brand-foreground"
                      : "border-border bg-card text-muted-foreground hover:bg-brand-tint",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              icon={FileText}
              title="No documents found"
              description="Try a different category or search term."
              action={
                <Button
                  variant="outline"
                  className="rounded-xl"
                  onClick={() => {
                    setCategory("All");
                    setQuery("");
                  }}
                >
                  Clear filters
                </Button>
              }
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((d) => (
                <article
                  key={d.id}
                  className="flex flex-col rounded-3xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-tint text-brand-deep">
                      <FileText className="size-5" strokeWidth={1.75} />
                    </span>
                    <StatusBadge label={d.status} tone={toneForStatus(d.status)} />
                  </div>
                  <h3 className="mt-4 text-sm font-bold">{d.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {d.category} · {d.type} · {d.size}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Uploaded {formatDate(d.uploaded)}
                  </p>
                  <div className="mt-4 flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-xl"
                      onClick={() => setPreviewDoc(d)}
                    >
                      <Eye className="size-4" /> Preview
                    </Button>
                    <Button
                      size="sm"
                      className="rounded-xl"
                      onClick={() => toast.success(`${d.name} downloaded.`)}
                    >
                      <Download className="size-4" /> Download
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="certificates" className="mt-6">
          <SectionCard
            title="Certificates"
            description="Issued by BuildIQ Properties for your unit."
          >
            <ul className="grid gap-4 md:grid-cols-2">
              {certificates.map((c) => (
                <li
                  key={c.id}
                  className="flex items-start gap-4 rounded-2xl border border-border p-5"
                >
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-tint text-brand-deep">
                    <Award className="size-5" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold">{c.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {c.project} · Issued {c.issued}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <StatusBadge label={c.status} tone={toneForStatus(c.status)} />
                      {c.status === "Verified" ? (
                        <>
                          <Button
                            variant="outline"
                            size="sm"
                            className="rounded-xl"
                            onClick={() =>
                              setPreviewDoc({
                                id: c.id,
                                name: c.name,
                                category: "Certificates",
                                type: "PDF Document",
                                size: "340 KB",
                                uploaded: c.issued,
                                status: (c.status === "Verified" ? "Verified" : "Pending Verification") as DocStatus,
                              })
                            }
                          >
                            View
                          </Button>
                          <Button
                            size="sm"
                            className="rounded-xl"
                            onClick={() => toast.success(`${c.name} downloaded.`)}
                          >
                            <Download className="size-4" /> Download
                          </Button>
                        </>
                      ) : (
                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Lock className="size-3.5" /> Available after issuance
                        </span>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </SectionCard>
        </TabsContent>
      </Tabs>

      {/* Verified Document Preview Dialog */}
      <Dialog open={!!previewDoc} onOpenChange={(open) => !open && setPreviewDoc(null)}>
        <DialogContent className="sm:max-w-md rounded-3xl bg-white border border-[#E8E8EC]">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-1">
              <ShieldCheck className="size-5 text-[#10B981]" />
              <span className="text-xs font-bold text-[#10B981] uppercase tracking-wider">
                Officially Verified Document
              </span>
            </div>
            <DialogTitle className="text-lg font-bold text-[#18181B]">
              {previewDoc?.name}
            </DialogTitle>
            <DialogDescription className="text-xs text-[#71717A]">
              Category: {previewDoc?.category} • Linked to Unit {property.unit}, {property.tower}
            </DialogDescription>
          </DialogHeader>

          <div className="my-3 p-4 rounded-2xl bg-[#F4F4F6] border border-[#E8E8EC] space-y-2.5 text-xs">
            <div className="flex justify-between">
              <span className="text-[#71717A]">Format & File Size:</span>
              <span className="font-semibold text-[#18181B]">
                {previewDoc?.type} ({previewDoc?.size})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#71717A]">Owner / Customer:</span>
              <span className="font-semibold text-[#18181B]">
                {customer.name} ({customer.customerId})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#71717A]">RERA Project ID:</span>
              <span className="font-semibold text-[#18181B] truncate max-w-[200px]">
                {property.rera}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#71717A]">Security Check:</span>
              <span className="font-semibold text-[#10B981] flex items-center gap-1">
                <CheckCircle2 className="size-3.5" /> SHA-256 Validated
              </span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <Button
              variant="outline"
              className="rounded-xl text-xs"
              onClick={() => setPreviewDoc(null)}
            >
              Close
            </Button>
            <Button
              className="rounded-xl text-xs bg-[#18181B] text-white hover:bg-black gap-1.5"
              onClick={() => {
                toast.success(`Downloaded ${previewDoc?.name}`);
                setPreviewDoc(null);
              }}
            >
              <Download className="size-3.5" />
              Download Copy
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
