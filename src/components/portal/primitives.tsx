import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function SectionCard({
  title,
  description,
  action,
  className,
  children,
  padded = true,
}: {
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
  padded?: boolean;
}) {
  return (
    <section
      className={cn(
        "rounded-3xl border border-border bg-card shadow-[var(--shadow-soft)]",
        padded && "p-5 sm:p-6",
        className,
      )}
    >
      {(title || action) && (
        <header
          className={cn("flex items-start justify-between gap-4", !padded && "p-5 sm:p-6 pb-0")}
        >
          <div>
            {title && <h2 className="text-lg font-bold tracking-tight">{title}</h2>}
            {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
          </div>
          {action}
        </header>
      )}
      <div className={cn(title && "mt-5", !padded && !title && "")}>{children}</div>
    </section>
  );
}

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h1>
        {description && (
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}

type Tone = "brand" | "success" | "warning" | "danger" | "neutral";

const toneClasses: Record<Tone, string> = {
  brand: "bg-brand-tint text-brand-deep",
  success: "bg-success-tint text-success",
  warning: "bg-warning-tint text-warning-foreground",
  danger: "bg-danger-tint text-danger",
  neutral: "bg-muted text-muted-foreground",
};

export function StatusBadge({ label, tone = "neutral" }: { label: string; tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap",
        toneClasses[tone],
      )}
    >
      <span className="size-1.5 rounded-full bg-current opacity-70" aria-hidden />
      {label}
    </span>
  );
}

export function toneForStatus(status: string): Tone {
  switch (status) {
    case "Paid":
    case "Verified":
    case "Resolved":
    case "Confirmed":
    case "On Schedule":
    case "Completed":
      return "success";
    case "Pending":
    case "Upcoming":
    case "Pending Verification":
    case "In Progress":
    case "Partially Paid":
    case "Waiting for Customer":
    case "Minor Delay":
      return "warning";
    case "Overdue":
    case "Action Required":
      return "danger";
    case "Open":
    case "Under Construction":
      return "brand";
    default:
      return "neutral";
  }
}

export function ProgressBar({
  value,
  className,
  tone = "brand",
  label,
}: {
  value: number;
  className?: string;
  tone?: "brand" | "success";
  label?: string;
}) {
  return (
    <div
      className={cn("h-2 w-full overflow-hidden rounded-full bg-brand-tint", className)}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div
        className={cn(
          "h-full rounded-full transition-all",
          tone === "brand" ? "bg-brand" : "bg-success",
        )}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}

export function ProgressRing({
  value,
  size = 148,
  stroke = 14,
  children,
}: {
  value: number;
  size?: number;
  stroke?: number;
  children?: ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--brand-tint)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--brand)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (c * value) / 100}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {children}
      </div>
    </div>
  );
}

export function MetricCard({
  icon: Icon,
  label,
  value,
  hint,
  hintTone = "muted",
  footer,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  hint?: string;
  hintTone?: "muted" | "success" | "warning" | "brand";
  footer?: ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-[var(--shadow-soft)] transition-shadow hover:shadow-[var(--shadow-lift)]">
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-2xl bg-brand-tint text-brand-deep">
          <Icon className="size-5" strokeWidth={1.75} />
        </span>
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
      </div>
      <p className="numeric mt-4 text-3xl font-extrabold text-brand-deep sm:text-[2.1rem]">
        {value}
      </p>
      {hint && (
        <p
          className={cn(
            "mt-1.5 text-sm font-medium",
            hintTone === "muted" && "text-muted-foreground",
            hintTone === "success" && "text-success",
            hintTone === "warning" && "text-warning-foreground",
            hintTone === "brand" && "text-brand",
          )}
        >
          {hint}
        </p>
      )}
      {footer && <div className="mt-4">{footer}</div>}
    </div>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-brand-tint/40 px-6 py-14 text-center">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-card text-brand">
        <Icon className="size-6" strokeWidth={1.5} />
      </span>
      <h3 className="mt-4 text-base font-bold">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function InfoRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 border-b border-border py-3 last:border-0 sm:flex-row sm:items-center sm:justify-between">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-sm font-semibold text-foreground sm:text-right">{value}</dd>
    </div>
  );
}

export function Timeline({
  items,
}: {
  items: readonly {
    label: string;
    date?: string;
    state: "complete" | "current" | "upcoming" | string;
    detail?: string;
  }[];
}) {
  return (
    <ol className="relative space-y-6 pl-8">
      <span className="absolute top-2 bottom-2 left-[11px] w-px bg-border" aria-hidden />
      {items.map((item) => (
        <li key={item.label} className="relative">
          <span
            className={cn(
              "absolute top-0.5 -left-8 flex size-6 items-center justify-center rounded-full border-2",
              item.state === "complete" && "border-success bg-success text-success-foreground",
              item.state === "current" && "border-brand bg-card text-brand",
              item.state === "upcoming" && "border-border bg-card",
            )}
          >
            {item.state === "complete" ? (
              <svg viewBox="0 0 20 20" className="size-3.5 fill-current" aria-hidden>
                <path d="M7.6 13.4 4.2 10l-1.2 1.2 4.6 4.6 9-9L15.4 5.6z" />
              </svg>
            ) : (
              <span
                className={cn(
                  "size-2 rounded-full",
                  item.state === "current" ? "bg-brand" : "bg-border",
                )}
              />
            )}
          </span>
          <p className="text-sm font-bold text-brand-deep">{item.label}</p>
          {item.date && <p className="text-sm text-muted-foreground">{item.date}</p>}
          {item.detail && <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>}
        </li>
      ))}
    </ol>
  );
}

export function SkeletonBlock({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-2xl bg-muted", className)} />;
}
