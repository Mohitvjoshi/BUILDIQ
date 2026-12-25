import { createFileRoute, Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import {
  Bell,
  Building2,
  Calendar,
  ChevronRight,
  FileText,
  Hammer,
  HelpCircle,
  Home,
  Menu,
  MessageSquare,
  RotateCw,
  Search,
  Sparkles,
  User,
  Wallet,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { BuildIQAIPanel } from "@/components/portal/BuildIQAI";
import { useSplash } from "@/components/portal/SplashScreen";
import { customer, documents, financials, notifications, property } from "@/data/portal";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_portal")({
  component: PortalLayout,
});

function BrandLogo() {
  return (
    <div className="flex items-center justify-center size-8.5 rounded-full bg-[#18181B] text-white shadow-xs shrink-0">
      <Building2 className="size-4 text-white" strokeWidth={2.4} />
    </div>
  );
}

function PortalLayout() {
  const navigate = useNavigate();
  const { triggerSplash } = useSplash();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [syncing, setSyncing] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const unread = notifications.filter((n) => n.unread).length;

  const isHome = pathname === "/";
  const isProperty = pathname === "/property" || pathname === "/booking";
  const isPayments = pathname === "/payments" || pathname === "/banking";
  const isDocuments = pathname === "/documents";
  const isProgress = pathname === "/progress" || pathname === "/updates";
  const isSupport = pathname === "/support" || pathname === "/queries";

  // Refined 6 core high-level architectural workspaces
  const navLinks = [
    { to: "/", label: "Home", active: isHome, icon: Home },
    { to: "/property", label: "My Property", active: isProperty, icon: Building2 },
    { to: "/payments", label: "Payments", active: isPayments, icon: Wallet },
    { to: "/progress", label: "Progress", active: isProgress, icon: Hammer },
    { to: "/documents", label: "Documents", active: isDocuments, icon: FileText },
    { to: "/support", label: "Support & RM", active: isSupport, icon: HelpCircle },
  ] as const;

  const searchResults = searchQuery.trim()
    ? [
        ...documents
          .filter((d) => d.name.toLowerCase().includes(searchQuery.toLowerCase()))
          .map((d) => ({
            title: d.name,
            subtitle: `${d.category} • ${d.status}`,
            to: "/documents" as const,
            tag: "Document",
          })),
        ...(property.unit.includes(searchQuery) || property.tower.toLowerCase().includes(searchQuery.toLowerCase())
          ? [
              {
                title: `${property.tower} • Unit ${property.unit}`,
                subtitle: `${property.carpetArea} • ${property.configuration}`,
                to: "/property" as const,
                tag: "Property",
              },
            ]
          : []),
        ...("payments".includes(searchQuery.toLowerCase()) || "receipt".includes(searchQuery.toLowerCase())
          ? [
              {
                title: "Payment History & Receipts",
                subtitle: `Paid: ₹72.4 L • Outstanding: ₹69.6 L`,
                to: "/payments" as const,
                tag: "Ledger",
              },
            ]
          : []),
        ...("rohan".includes(searchQuery.toLowerCase()) || "manager".includes(searchQuery.toLowerCase())
          ? [
              {
                title: `Relationship Manager: ${customer.relationshipManager}`,
                subtitle: customer.rmPhone,
                to: "/support" as const,
                tag: "Contact",
              },
            ]
          : []),
      ].slice(0, 5)
    : [];

  const handleSync = () => {
    setSyncing(true);
    triggerSplash(() => {
      setSyncing(false);
      toast.success("Ledger & Site logs up to date", {
        description: "Synced with BuildIQ SiteIQ Engineering Core",
      });
    });
  };

  return (
    <div className="min-h-screen bg-[#F4F4F6] flex flex-col font-sans antialiased selection:bg-[#18181B] selection:text-white pb-20 lg:pb-0">
      <div className="w-full max-w-[1700px] mx-auto p-4 sm:p-6 md:p-8 flex flex-col flex-1">
        {/* Top Navigation Bar */}
        <header className="flex items-center justify-between gap-4 pb-6 flex-wrap lg:flex-nowrap">
          {/* Left: Brand Identity */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-[#18181B] hover:opacity-90 transition-opacity select-none group shrink-0 text-left"
          >
            <BrandLogo />
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-[#18181B] leading-none">
                BuildIQ
              </span>
              <span className="text-[10px] font-semibold tracking-wider text-[#71717A] uppercase mt-0.5">
                Owner Portal
              </span>
            </div>
          </Link>

          {/* Center: Streamlined Floating Pill Buttons */}
          <nav className="hidden lg:flex items-center gap-2 max-w-full overflow-x-auto no-scrollbar py-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "px-5 py-2.5 rounded-full text-xs xl:text-[13px] font-semibold transition-all duration-200 whitespace-nowrap",
                  link.active
                    ? "bg-[#18181B] text-white shadow-xs"
                    : "bg-[#ECECEE] text-[#18181B] hover:bg-[#E2E2E8]",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right: Actions, AI Concierge, and User Profile */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Direct AI Assistant Trigger */}
            <BuildIQAIPanel
              trigger={
                <button
                  type="button"
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#18181B] text-white hover:bg-black transition-all shadow-xs text-xs font-semibold group cursor-pointer"
                  aria-label="Ask BuildIQ AI"
                  title="Ask BuildIQ AI Assistant"
                >
                  <Sparkles className="size-3.5 text-[#DEB17E] group-hover:rotate-12 transition-transform duration-300" />
                  <span className="hidden sm:inline">BuildIQ AI</span>
                </button>
              }
            />

            {/* Quick Live Sync */}
            <button
              type="button"
              onClick={handleSync}
              disabled={syncing}
              className="flex items-center justify-center size-9.5 rounded-full bg-[#ECECEE] text-[#18181B] hover:bg-[#E2E2E8] transition-all duration-150 cursor-pointer"
              aria-label="Sync site updates"
              title="Sync site updates"
            >
              <RotateCw className={cn("size-4 text-[#18181B] transition-transform duration-500", syncing && "animate-spin")} strokeWidth={2} />
            </button>

            {/* Global Search Popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setSearchOpen(!searchOpen)}
                className="flex items-center justify-center size-9.5 rounded-full bg-[#ECECEE] text-[#18181B] hover:bg-[#E2E2E8] transition-all duration-150 cursor-pointer"
                aria-label="Search portal"
              >
                <Search className="size-4" strokeWidth={2} />
              </button>

              {searchOpen && (
                <div className="absolute right-0 top-12 z-50 w-80 sm:w-96 rounded-2xl bg-white p-3 shadow-2xl border border-[#E8E8EC] animate-in fade-in slide-in-from-top-2">
                  <div className="relative flex items-center mb-2">
                    <Search className="absolute left-3 size-4 text-[#71717A]" />
                    <input
                      type="text"
                      autoFocus
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search docs, ledger, unit specs, RM..."
                      className="w-full rounded-xl bg-[#F4F4F6] pl-9 pr-3 py-2 text-xs outline-none focus:ring-1 focus:ring-[#18181B] text-[#18181B] placeholder:text-[#71717A]"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="absolute right-2 text-xs text-[#71717A] hover:text-[#18181B]"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  {searchResults.length > 0 ? (
                    <div className="flex flex-col gap-1 mt-1 divide-y divide-[#F4F4F6]">
                      {searchResults.map((item, idx) => (
                        <Link
                          key={idx}
                          to={item.to}
                          onClick={() => {
                            setSearchOpen(false);
                            setSearchQuery("");
                          }}
                          className="p-2 hover:bg-[#F4F4F6] rounded-xl flex items-center justify-between transition-colors group"
                        >
                          <div className="min-w-0 pr-2">
                            <p className="text-xs font-bold text-[#18181B] truncate group-hover:text-black">
                              {item.title}
                            </p>
                            <p className="text-[10px] text-[#71717A] truncate mt-0.5">
                              {item.subtitle}
                            </p>
                          </div>
                          <span className="text-[9px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-[#ECECEE] text-[#18181B] shrink-0">
                            {item.tag}
                          </span>
                        </Link>
                      ))}
                    </div>
                  ) : searchQuery ? (
                    <p className="text-xs text-[#71717A] text-center py-4">No matching records found.</p>
                  ) : (
                    <div className="py-2 text-[11px] text-[#71717A] flex flex-col gap-1.5">
                      <p className="font-semibold text-[#18181B]">Quick Shortcuts:</p>
                      <Link
                        to="/documents"
                        onClick={() => setSearchOpen(false)}
                        className="text-xs hover:text-[#18181B] hover:underline"
                      >
                        • View Agreement for Sale
                      </Link>
                      <Link
                        to="/payments"
                        onClick={() => setSearchOpen(false)}
                        className="text-xs hover:text-[#18181B] hover:underline"
                      >
                        • Latest Paid Installment Receipts
                      </Link>
                      <Link
                        to="/support"
                        onClick={() => setSearchOpen(false)}
                        className="text-xs hover:text-[#18181B] hover:underline"
                      >
                        • Contact Relationship Manager
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Notification Bell */}
            <Link
              to="/notifications"
              className="relative flex items-center justify-center size-9.5 rounded-full bg-[#ECECEE] text-[#18181B] hover:bg-[#E2E2E8] transition-all duration-150"
              aria-label="Notifications"
            >
              <Bell className="size-4" strokeWidth={2} />
              {unread > 0 && (
                <span className="absolute top-2 right-2 size-2 rounded-full bg-[#DEB17E] ring-2 ring-[#ECECEE]" />
              )}
            </Link>

            {/* User Profile Avatar */}
            <Link
              to="/profile"
              className="flex items-center justify-center size-9.5 rounded-full bg-[#18181B] text-white text-xs font-bold shadow-xs hover:scale-105 transition-transform shrink-0 ring-1 ring-black/10"
              aria-label="Profile"
              title={`${customer.name} (${customer.customerId})`}
            >
              {customer.initials}
            </Link>

            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden flex items-center justify-center size-9.5 rounded-full bg-[#ECECEE] text-[#18181B]"
              aria-label="Open Navigation"
            >
              {mobileMenuOpen ? <X className="size-4.5" /> : <Menu className="size-4.5" />}
            </button>
          </div>
        </header>

        {/* Mobile Dropdown Nav */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white rounded-2xl p-4 shadow-xl border border-[#E8E8EC] mb-6 flex flex-col gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between",
                    link.active
                      ? "bg-[#18181B] text-white"
                      : "text-[#27272A] hover:bg-[#F4F4F6] hover:text-[#18181B]",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="size-4" />
                    {link.label}
                  </span>
                  <ChevronRight className="size-4 opacity-50" />
                </Link>
              );
            })}
            <hr className="my-1 border-[#E8E8EC]" />
            <Link
              to="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg text-[#27272A] hover:bg-[#F4F4F6] flex items-center gap-2 text-xs font-semibold"
            >
              <User className="size-4" /> Profile & KYC Details
            </Link>
          </div>
        )}

        {/* Main Content View */}
        <main className="flex-1 flex flex-col">
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar (Thumb ergonomic for phones & tablets) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E8E8EC] px-3 py-2 shadow-lg flex items-center justify-around">
        {navLinks.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl transition-colors",
                item.active ? "text-[#18181B] font-bold" : "text-[#71717A] hover:text-[#18181B]",
              )}
            >
              <Icon className={cn("size-4.5", item.active && "stroke-[2.5]")} />
              <span className="text-[10px] leading-none">{item.label.split(" ")[0]}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
