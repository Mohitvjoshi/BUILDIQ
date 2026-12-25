import { useState } from "react";
import { Send, ShieldCheck, Sparkle } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { aiSuggestions, askBuildIQAI } from "@/data/portal";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Msg = { role: "user" | "ai"; text: string };

export function BuildIQAIPanel({ trigger }: { trigger: ReactNode }) {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "ai",
      text: "Hello Divyraj. I can answer questions about your unit at BuildIQ Heights \u2014 payments, documents and construction progress.",
    },
  ]);
  const [draft, setDraft] = useState("");

  function send(text: string) {
    const question = text.trim();
    if (!question) return;
    setMessages((m) => [
      ...m,
      { role: "user", text: question },
      { role: "ai", text: askBuildIQAI(question) },
    ]);
    setDraft("");
  }

  return (
    <Sheet>
      <SheetTrigger asChild>{trigger}</SheetTrigger>
      <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border px-5 py-4">
          <SheetTitle className="flex items-center gap-2 text-base">
            <span className="flex size-8 items-center justify-center rounded-xl bg-brand text-brand-foreground">
              <Sparkle className="size-4" strokeWidth={2} />
            </span>
            BuildIQ AI
          </SheetTitle>
          <p className="text-xs text-muted-foreground">
            Answers based only on your authorised portal data.
          </p>
        </SheetHeader>

        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
          {messages.map((m, i) => (
            <div
              key={i}
              className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}
            >
              <p
                className={cn(
                  "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                  m.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-brand-tint text-foreground",
                )}
              >
                {m.text}
              </p>
            </div>
          ))}

          <div className="pt-2">
            <p className="text-xs font-semibold text-muted-foreground">Suggested questions</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {aiSuggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-brand-deep transition-colors hover:bg-brand-tint"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <form
          className="border-t border-border p-4"
          onSubmit={(e) => {
            e.preventDefault();
            send(draft);
          }}
        >
          <div className="flex items-center gap-2">
            <Input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask about your property..."
              aria-label="Ask AI Assistant"
              className="rounded-xl"
            />
            <Button type="submit" size="icon" className="rounded-xl" aria-label="Send question">
              <Send className="size-4" />
            </Button>
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <ShieldCheck className="size-3.5" /> AI Assistant can only access data linked to your
            customer ID.
          </p>
        </form>
      </SheetContent>
    </Sheet>
  );
}

