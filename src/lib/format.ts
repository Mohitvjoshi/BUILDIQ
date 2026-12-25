export function formatINR(amount: number): string {
  return "\u20B9" + new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(amount);
}

/** Short Indian format: 1.42 Cr / 72.4 L / 85,000 */
export function formatINRShort(amount: number): string {
  if (amount >= 1_00_00_000) return `\u20B9${(amount / 1_00_00_000).toFixed(2)} Cr`;
  if (amount >= 1_00_000) return `\u20B9${(amount / 1_00_000).toFixed(1)} L`;
  return formatINR(amount);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}
