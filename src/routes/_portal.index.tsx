import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState, useEffect } from "react";
import {
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Download,
  Eye,
  FileText,
  Layers,
  Maximize2,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
} from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

import { customer, documents, financials, property, towers } from "@/data/portal";
import { formatINR, formatINRShort, greeting } from "@/lib/format";
import { cn } from "@/lib/utils";

import prop1Img from "@/assets/property-hero.jpg";
import prop2Img from "@/assets/update-structure.jpg";
import prop3Img from "@/assets/update-amenities.jpg";
import propThumb1Img from "@/assets/prop-thumb-1.png";
import propThumb2Img from "@/assets/prop-thumb-2.png";
import heroBuildingImg from "@/assets/hero-building-clean.png";

export const Route = createFileRoute("/_portal/")({
  head: () => ({
    meta: [
      { title: "Home — BuildIQ Customer Portal" },
      {
        name: "description",
        content:
          "Track your BuildIQ Heights property, booking status, payments, documents and live construction progress in one secure customer portal.",
      },
    ],
  }),
  component: DashboardView,
});

function MiniSparkline({ heights }: { heights: number[] }) {
  return (
    <div className="flex items-end gap-1 h-8">
      {heights.map((h, i) => (
        <div
          key={i}
          className="w-1 rounded-full bg-[#E5E5EA] transition-all duration-300 hover:bg-[#18181B]"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
}

function DashboardView() {
  // Set after load: server (UTC) and browser time differ
  const [hello, setHello] = useState("Welcome");
  useEffect(() => setHello(greeting()), []);
  const [towerFilter, setTowerFilter] = useState("Tower B");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [searchQuery, setSearchQuery] = useState("");
  const [previewDoc, setPreviewDoc] = useState<(typeof rawTableRows)[0] | null>(null);

  const propertyCards = [
    {
      id: 1,
      image: prop1Img,
      badge: "• Finishing Stage",
      statusText: "Your Residence",
      title: `${property.tower} • Unit ${property.unit}`,
      address: `${property.project}, ${property.location}`,
      highlight: "Handover Dec 2027",
      specs: `${property.carpetArea} Carpet • ${property.configuration} • ${property.floor} • 2 Parking`,
      link: "/property",
    },
    {
      id: 2,
      image: prop2Img,
      badge: "• Structure 88%",
      statusText: "Tower B Core",
      title: "Tower B • Slab 14 Poured",
      address: "Civil Works Active • Elevation Phase",
      highlight: "14/16 Slabs Cast",
      specs: "RERA Registered • Monitored Weekly by Site Civil Team",
      link: "/progress",
    },
    {
      id: 3,
      image: prop3Img,
      badge: "• Amenity Zone",
      statusText: "Community Space",
      title: "Clubhouse & Sky Lounge",
      address: `Amenity Zone, ${property.project}`,
      highlight: "Included with Unit",
      specs: "12,000 sq.ft. • Infinity Pool • Gym • Terrace Garden",
      link: "/progress",
    },
  ];

  const rawTableRows = [
    {
      id: 1,
      thumbnail: propThumb1Img,
      name: documents[1]?.name ?? "Allotment Letter — Tower B 1204",
      category: "Booking Documents",
      address: "Booking Documents • Uploaded 2024-11-22",
      type: "PDF (268 KB)",
      team: "Documentation Team",
      cost: formatINR(financials.agreementValue),
      views: "1,251 views",
      status: "Verified",
      statusColor: "bg-[#D7F5DC] text-[#15803D]",
      link: "/documents",
    },
    {
      id: 2,
      thumbnail: propThumb2Img,
      name: documents[2]?.name ?? "Agreement for Sale",
      category: "Agreement",
      address: "Agreement for Sale • Uploaded 2025-01-24",
      type: "PDF (3.1 MB)",
      team: "Legal & Escrow",
      cost: formatINR(financials.paid),
      views: "842 views",
      status: "Verified",
      statusColor: "bg-[#D7F5DC] text-[#15803D]",
      link: "/documents",
    },
    {
      id: 3,
      thumbnail: propThumb1Img,
      name: documents[3]?.name ?? "Sale Deed (Draft)",
      category: "Sale Deed",
      address: "Sale Deed • Uploaded 2025-02-02",
      type: "PDF (1.8 MB)",
      team: "Documentation",
      cost: formatINR(financials.outstanding),
      views: "310 views",
      status: "Pending",
      statusColor: "bg-[#FEEBD0] text-[#B45309]",
      link: "/documents",
    },
    {
      id: 4,
      thumbnail: propThumb2Img,
      name: "RERA Registration Certificate",
      category: "Legal & Compliance",
      address: "RERA Gujarat • Registered Nov 2024",
      type: "PDF (512 KB)",
      team: "RERA Compliance",
      cost: "RERA Authorized",
      views: "2,410 views",
      status: "Verified",
      statusColor: "bg-[#D7F5DC] text-[#15803D]",
      link: "/documents",
    },
    {
      id: 5,
      thumbnail: propThumb1Img,
      name: "Demand Letter — 5th Slab Milestone",
      category: "Receipts",
      address: "Finance Team • Due Nov 15, 2025",
      type: "PDF (184 KB)",
      team: "Accounts & Billing",
      cost: formatINR(financials.nextPayment),
      views: "98 views",
      status: "Upcoming",
      statusColor: "bg-[#FEEBD0] text-[#B45309]",
      link: "/payments",
    },
  ];

  // Dynamic Filtering for Dashboard Table
  const tableRows = useMemo(() => {
    return rawTableRows.filter((row) => {
      const matchCategory =
        categoryFilter === "All Categories" || row.category.toLowerCase().includes(categoryFilter.toLowerCase());
      const matchStatus =
        statusFilter === "All Statuses" || row.status.toLowerCase() === statusFilter.toLowerCase();
      const matchSearch =
        !searchQuery.trim() ||
        row.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        row.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        row.team.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchStatus && matchSearch;
    });
  }, [categoryFilter, statusFilter, searchQuery]);

  return (
    <div className="flex flex-col gap-6 sm:gap-7">
      {/* 1. TOP HERO & KEY METRICS HEADER */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pt-1 pb-0 -mb-2.5">
        {/* Left Metrics & Segmented Bar (6 cols) */}
        <div className="lg:col-span-6 flex flex-col gap-5 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-[#10B981] animate-pulse" />
              <p className="text-xs font-semibold tracking-wider text-[#71717A] uppercase">
                {hello}, {customer.firstName} • {property.project}
              </p>
            </div>
            <div className="flex items-baseline gap-10 sm:gap-14 mt-2">
              {/* Total Paid */}
              <div>
                <p className="text-xs text-[#71717A] font-normal mb-1">Total Paid</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#18181B] numeric tabular-nums">
                  {formatINR(financials.paid)}
                </h2>
              </div>

              {/* Outstanding Balance */}
              <div>
                <p className="text-xs text-[#71717A] font-normal mb-1">Outstanding Balance</p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#18181B] numeric tabular-nums">
                  {formatINR(financials.outstanding)}
                </h2>
              </div>
            </div>
          </div>

          {/* Unified Progress Bar with Milestone Linking */}
          <div className="space-y-1.5 max-w-md w-full">
            <div className="flex items-center justify-between text-[11px] text-[#71717A] font-medium">
              <span className="text-[#18181B] font-semibold">51% Paid (5 Installments Cleared)</span>
              <span>Next Due: 15 Nov 2025</span>
            </div>
            <div className="h-4 w-full rounded-full overflow-hidden flex bg-[#F4F4F6] border border-[#E8E8EC] shadow-xs">
              {/* Total Paid (Black) */}
              <div
                className="h-full bg-[#18181B] shrink-0 transition-all duration-500"
                style={{ width: `${financials.paidPercent}%` }}
                title={`Total Paid: ${financials.paidPercent}%`}
              />
              {/* Remaining Outstanding (Gold & White Striped) */}
              <div
                className="h-full flex-1 striped-bar"
                title={`Remaining Outstanding: ${100 - financials.paidPercent}%`}
              />
            </div>
            <p className="text-[10px] text-[#71717A]">
              Covers foundation up to 12th slab milestone • Escrow verified
            </p>
          </div>
        </div>

        {/* Right Building Hero Visual */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end items-end relative">
          <div className="relative w-full max-w-[560px] h-[195px] sm:h-[230px] flex items-end justify-center lg:justify-end select-none">
            <div className="absolute top-2 right-4 z-10 hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-xs border border-[#E8E8EC] text-[11px] font-semibold text-[#18181B] shadow-xs">
              <span className="size-1.5 rounded-full bg-[#10B981]" />
              <span>Tower B • Slab 14 Active</span>
            </div>
            <img
              src={heroBuildingImg}
              alt={`${property.project} ${property.tower}`}
              className="w-full h-full object-contain object-bottom filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.05)]"
            />
          </div>
        </div>
      </section>

      {/* 2. MIDDLE WIDGETS GRID */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Column: Booking Value & Progress Cards (3 cols) */}
        <div className="lg:col-span-3 flex flex-col gap-4 justify-between h-full">
          {/* Agreement / Booking Value Card */}
          <Link
            to="/booking"
            className="flex-1 bg-white rounded-[24px] p-5 border border-[#E8E8EC] shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col justify-between hover:border-[#18181B] transition-all group min-h-[140px]"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#18181B]">Booking Value</span>
              <span className="text-[#A1A1AA] group-hover:text-[#18181B] transition-colors">
                <ArrowUpRight className="size-4.5" />
              </span>
            </div>

            <div className="flex items-end justify-between mt-3">
              <div>
                <h3 className="text-2xl sm:text-[26px] font-extrabold text-[#18181B] tracking-tight numeric tabular-nums">
                  {formatINR(financials.agreementValue)}
                </h3>
                <p className="text-xs text-[#71717A] font-normal mt-0.5">
                  Booking confirmed • Unit {property.unit}
                </p>
              </div>
              <MiniSparkline heights={[40, 60, 50, 80, 65, 55, 90, 70, 85, 60]} />
            </div>
          </Link>

          {/* Project Progress Card */}
          <Link
            to="/progress"
            className="flex-1 bg-white rounded-[24px] p-5 border border-[#E8E8EC] shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col justify-between hover:border-[#18181B] transition-all group min-h-[140px]"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#18181B]">Overall Progress</span>
              <span className="text-[#A1A1AA] group-hover:text-[#18181B] transition-colors">
                <ArrowUpRight className="size-4.5" />
              </span>
            </div>

            <div className="flex items-end justify-between mt-3">
              <div>
                <h3 className="text-2xl sm:text-[26px] font-extrabold text-[#18181B] tracking-tight numeric tabular-nums">
                  72%
                </h3>
                <p className="text-xs text-[#71717A] font-normal mt-0.5">
                  +4% this month • Tower B 82%
                </p>
              </div>
              <MiniSparkline heights={[30, 45, 55, 65, 70, 75, 80, 82, 90, 88]} />
            </div>
          </Link>
        </div>

        {/* Center Card: Construction Stages (3 cols) */}
        <div className="lg:col-span-3 bg-white rounded-[24px] p-5 border border-[#E8E8EC] shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#18181B]">Construction Stages</span>
              <span className="text-xs text-[#18181B] bg-[#F4F4F6] px-2.5 py-1 rounded-lg border border-[#E8E8EC] font-medium">
                Tower B (Yours)
              </span>
            </div>

            <div className="mt-2">
              <h3 className="text-2xl sm:text-[26px] font-extrabold text-[#18181B] tracking-tight numeric tabular-nums">
                82% Done
              </h3>
              <p className="text-xs text-[#71717A] font-normal mt-0.5">Expected Handover: Dec 2027</p>
            </div>
          </div>

          {/* Breakdown Horizontal Stage Chart */}
          <div className="mt-4 flex flex-col gap-3 relative">
            {/* Stage 1: Foundation (100%) */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-[#71717A] w-20 shrink-0">Foundation</span>
              <div className="flex-1 relative h-6.5 bg-[#F4F4F6] rounded-full overflow-hidden flex items-center p-0.5 border border-[#E8E8EC]">
                <div className="h-full rounded-full bg-[#18181B]" style={{ width: "100%" }} />
                <span className="absolute right-1 text-white text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#18181B] shadow-xs">
                  100%
                </span>
              </div>
            </div>

            {/* Stage 2: Structure (88%) */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-[#71717A] w-20 shrink-0">Structure</span>
              <div className="flex-1 relative h-6.5 bg-[#F4F4F6] rounded-full overflow-hidden flex items-center p-0.5 border border-[#E8E8EC]">
                <div className="h-full rounded-full bg-[#18181B]" style={{ width: "88%" }} />
                <span
                  className="absolute text-white text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#18181B] shadow-xs"
                  style={{ right: "calc(12% + 2px)" }}
                >
                  88%
                </span>
              </div>
            </div>

            {/* Stage 3: Brickwork (72%) */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-[#71717A] w-20 shrink-0">Brickwork</span>
              <div className="flex-1 relative h-6.5 bg-[#F4F4F6] rounded-full overflow-hidden flex items-center p-0.5 border border-[#E8E8EC]">
                <div className="h-full rounded-full bg-[#DEB17E]" style={{ width: "72%" }} />
                <span
                  className="absolute text-white text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#DEB17E] shadow-xs"
                  style={{ right: "calc(28% + 2px)" }}
                >
                  72%
                </span>
              </div>
            </div>

            {/* Stage 4: Electrical (54%) */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-[#71717A] w-20 shrink-0">Electrical</span>
              <div className="flex-1 relative h-6.5 bg-[#F4F4F6] rounded-full overflow-hidden flex items-center p-0.5 border border-[#E8E8EC]">
                <div className="h-full rounded-full bg-[#DEB17E]" style={{ width: "54%" }} />
                <span
                  className="absolute text-white text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#DEB17E] shadow-xs"
                  style={{ right: "calc(46% + 2px)" }}
                >
                  54%
                </span>
              </div>
            </div>

            {/* X-Axis scale */}
            <div className="flex items-center justify-between text-[10px] text-[#A1A1AA] pt-2 border-t border-[#E8E8EC] font-mono pl-23">
              <span>0%</span>
              <span>20%</span>
              <span>40%</span>
              <span>60%</span>
              <span>80%</span>
              <span>100%</span>
            </div>
          </div>
        </div>

        {/* Right Card: My Unit & Tower Milestones (6 cols) */}
        <div className="md:col-span-2 lg:col-span-6 bg-white rounded-[24px] p-5 border border-[#E8E8EC] shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col justify-between h-full">
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-base font-bold text-[#18181B]">My Asset & Tower Milestones</span>
              <p className="text-xs text-[#71717A]">Your unit and linked community infrastructure</p>
            </div>
            <Link
              to="/property"
              className="text-[#A1A1AA] hover:text-[#18181B] transition-colors"
              aria-label="Expand Properties"
            >
              <Maximize2 className="size-4" />
            </Link>
          </div>

          {/* 3 Side-by-side Property Showcase Cards (Non-commercial, strictly owner intelligence) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {propertyCards.map((card) => (
              <div
                key={card.id}
                className="group flex flex-col rounded-2xl bg-[#FFFFFF] border border-[#E8E8EC] p-2 hover:border-[#18181B] transition-all duration-200 shadow-xs"
              >
                {/* Image Container with Floating Action Overlay */}
                <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-[#F4F4F6]">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 flex items-center gap-1.5 z-10">
                    <Link
                      to={card.link}
                      className="flex items-center justify-center size-7 rounded-full bg-[#18181B] text-white hover:bg-black shadow-xs transition-colors"
                      aria-label="Open Property details"
                    >
                      <ArrowUpRight className="size-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Details */}
                <div className="pt-2 px-1 flex flex-col gap-1">
                  {/* Tag & Status */}
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="flex items-center gap-1 text-[#71717A] font-medium">
                      <span className="size-1.5 rounded-full bg-[#10B981]" />
                      {card.badge}
                    </span>
                    <span className="text-[10px] text-[#18181B] font-semibold bg-[#F4F4F6] px-1.5 py-0.5 rounded-md">
                      {card.statusText}
                    </span>
                  </div>

                  {/* Title & Highlight */}
                  <div className="flex items-start justify-between gap-1 mt-0.5">
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs font-bold text-[#18181B] truncate leading-tight">
                        {card.title}
                      </h4>
                      <p className="text-[9px] text-[#71717A] truncate leading-tight mt-0.5">
                        {card.address}
                      </p>
                    </div>
                  </div>

                  {/* Specs Footer */}
                  <p className="text-[8px] text-[#71717A] truncate mt-1 pt-1 border-t border-[#E8E8EC]">
                    {card.specs}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BOTTOM ROW: DATA TABLE & MAP */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Filtered Data Table Card (8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-[24px] p-5 border border-[#E8E8EC] shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col justify-between">
          {/* Functional Filter Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pb-4 border-b border-[#E8E8EC]">
            {/* Filter Pills with Working State */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Category Filter */}
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="text-xs text-[#18181B] bg-[#F4F4F6] hover:bg-[#E5E5EA] px-3 py-1.5 rounded-full border border-[#E8E8EC] transition-colors font-medium cursor-pointer outline-none"
              >
                <option value="All Categories">All Documents</option>
                <option value="Booking Documents">Booking</option>
                <option value="Agreement">Agreement</option>
                <option value="Legal & Compliance">Legal & RERA</option>
                <option value="Receipts">Receipts</option>
              </select>

              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="text-xs text-[#18181B] bg-[#F4F4F6] hover:bg-[#E5E5EA] px-3 py-1.5 rounded-full border border-[#E8E8EC] transition-colors font-medium cursor-pointer outline-none"
              >
                <option value="All Statuses">All Statuses</option>
                <option value="Verified">Verified Only</option>
                <option value="Pending">Pending</option>
                <option value="Upcoming">Upcoming</option>
              </select>

              {(categoryFilter !== "All Categories" || statusFilter !== "All Statuses" || searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setCategoryFilter("All Categories");
                    setStatusFilter("All Statuses");
                    setSearchQuery("");
                  }}
                  className="text-[11px] text-[#71717A] hover:text-[#18181B] underline px-1"
                >
                  Reset
                </button>
              )}
            </div>

            {/* Search and Action Icons */}
            <div className="flex items-center gap-2">
              <div className="relative flex items-center">
                <Search className="absolute left-2.5 size-3.5 text-[#71717A]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter documents..."
                  className="bg-[#F4F4F6] border border-[#E8E8EC] rounded-full pl-8 pr-3 py-1.5 text-xs text-[#18181B] placeholder:text-[#71717A] outline-none focus:border-[#18181B] w-32 sm:w-44 transition-all"
                />
              </div>

              <Link
                to="/documents"
                className="flex items-center justify-center size-8 rounded-full bg-[#F4F4F6] hover:bg-[#E5E5EA] border border-[#E8E8EC] text-[#18181B] transition-colors"
                aria-label="Open Document Library"
                title="Open Document Library"
              >
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto pt-2">
            {tableRows.length > 0 ? (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="text-[11px] text-[#71717A] font-medium border-b border-[#E8E8EC]">
                    <th className="pb-3 font-medium">Document / Milestone</th>
                    <th className="pb-3 font-medium">Category</th>
                    <th className="pb-3 font-medium">Assigned Team</th>
                    <th className="pb-3 font-medium">Amount / Reference</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium text-right">Preview</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E8EC]">
                  {tableRows.map((row) => (
                    <tr
                      key={row.id}
                      onClick={() => setPreviewDoc(row)}
                      className="hover:bg-[#F4F4F6]/80 transition-colors group cursor-pointer"
                    >
                      {/* Document / Milestone & Thumbnail */}
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={row.thumbnail}
                            alt={row.name}
                            className="size-9 rounded-lg object-cover bg-[#F4F4F6] shrink-0 border border-[#E8E8EC]"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#18181B] truncate leading-tight group-hover:text-black">
                              {row.name}
                            </p>
                            <p className="text-[10px] text-[#71717A] truncate leading-tight mt-0.5">
                              {row.address}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="py-3 pr-4 text-xs font-medium text-[#18181B]">{row.type}</td>

                      {/* Assigned Team */}
                      <td className="py-3 pr-4 text-xs font-medium text-[#71717A]">{row.team}</td>

                      {/* Cost / Amount */}
                      <td className="py-3 pr-4 text-xs font-bold text-[#18181B] numeric tabular-nums">
                        {row.cost}
                      </td>

                      {/* Status */}
                      <td className="py-3 pr-4">
                        <span
                          className={`inline-block text-[11px] font-semibold px-3 py-0.5 rounded-full ${row.statusColor}`}
                        >
                          {row.status}
                        </span>
                      </td>

                      {/* Action */}
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setPreviewDoc(row);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-[#18181B] bg-[#ECECEE] hover:bg-[#18181B] hover:text-white transition-colors"
                          aria-label="Preview document"
                        >
                          <Eye className="size-3.5" />
                          <span>View</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="text-center py-8">
                <p className="text-xs text-[#71717A]">No documents match the active filters.</p>
                <button
                  type="button"
                  onClick={() => {
                    setCategoryFilter("All Categories");
                    setStatusFilter("All Statuses");
                    setSearchQuery("");
                  }}
                  className="mt-2 text-xs font-semibold text-[#18181B] underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Location & Project Map Preview Card (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-[24px] p-5 border border-[#E8E8EC] shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col justify-between relative overflow-hidden min-h-[220px]">
          <div className="flex items-center justify-between mb-2 z-10">
            <div>
              <span className="text-base font-bold text-[#18181B]">Project Location Map</span>
              <p className="text-xs text-[#71717A]">Vesu, Surat • Prime Location</p>
            </div>
            <Link
              to="/property"
              className="text-[#A1A1AA] hover:text-[#18181B] transition-colors"
              aria-label="Expand Map"
            >
              <Maximize2 className="size-4" />
            </Link>
          </div>

          {/* Architectural Map Canvas */}
          <div className="relative flex-1 rounded-2xl bg-[#F4F4F6] border border-[#E8E8EC] overflow-hidden flex flex-col justify-between p-4 my-2">
            <div className="flex items-center justify-between z-10">
              <span className="px-2.5 py-1 rounded-full bg-white text-[11px] font-semibold text-[#18181B] shadow-xs">
                📍 BuildIQ Heights • Tower B
              </span>
              <span className="text-[10px] text-[#71717A] bg-white/80 px-2 py-0.5 rounded-md">
                Geo: 21.1418° N, 72.7689° E
              </span>
            </div>

            <div className="flex items-end justify-between z-10 pt-8">
              <div className="text-[11px] text-[#71717A]">
                <p className="font-semibold text-[#18181B]">Nearby Key Transit:</p>
                <p>• Surat Airport: 6.2 km (12 mins)</p>
                <p>• Surat Diamond Bourse: 8.5 km</p>
              </div>
              <Link
                to="/property"
                className="px-3 py-1.5 rounded-full bg-[#18181B] text-white text-xs font-semibold hover:bg-black transition-colors"
              >
                View Site Plan
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Document Preview Modal */}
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
              Category: {previewDoc?.category} • Linked to Unit 1204, Tower B
            </DialogDescription>
          </DialogHeader>

          <div className="my-3 p-4 rounded-2xl bg-[#F4F4F6] border border-[#E8E8EC] space-y-2.5 text-xs">
            <div className="flex justify-between">
              <span className="text-[#71717A]">Format & File Size:</span>
              <span className="font-semibold text-[#18181B]">{previewDoc?.type}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#71717A]">Issued By:</span>
              <span className="font-semibold text-[#18181B]">{previewDoc?.team}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#71717A]">Associated Amount:</span>
              <span className="font-semibold text-[#18181B]">{previewDoc?.cost}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#71717A]">RERA Status:</span>
              <span className="font-semibold text-[#10B981]">RERA Validated & Escrow Locked</span>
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
              Download Verified Copy
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
