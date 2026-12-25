import propertyHero from "@/assets/property-hero.jpg";
import updatePlastering from "@/assets/update-plastering.jpg";
import updateStructure from "@/assets/update-structure.jpg";
import updateAmenities from "@/assets/update-amenities.jpg";
import updateInterior from "@/assets/update-interior.jpg";

export const images = {
  propertyHero,
  updatePlastering,
  updateStructure,
  updateAmenities,
  updateInterior,
};

export const customer = {
  name: "Divyraj Vala",
  firstName: "Divyraj",
  customerId: "BIQ-CUST-100482",
  email: "divyraj.vala@example.com",
  phone: "+91 98250 41202",
  address: "402, Silver Arch, Ghod Dod Road, Surat, Gujarat 395007",
  emergencyContact: "Meera Vala \u2022 +91 98795 22310",
  initials: "DV",
  language: "English",
  relationshipManager: "Rohan Mehta",
  rmPhone: "+91 90999 21188",
};

export const property = {
  project: "BuildIQ Heights",
  developer: "BuildIQ Properties Pvt. Ltd.",
  location: "Vesu, Surat, Gujarat",
  tower: "Tower B",
  unit: "1204",
  floor: "12th Floor",
  configuration: "3 BHK",
  carpetArea: "1,485 sq.ft.",
  builtUpArea: "1,860 sq.ft.",
  parking: "2 Covered Car Parks (Level B1)",
  facing: "North-East",
  bookingDate: "2024-11-18",
  possessionDate: "2027-12-31",
  rera: "PR/GJ/SURAT/SURAT CITY/SUDA/RAA10248/EX1/2024",
  status: "Under Construction",
  image: propertyHero,
};

export const financials = {
  agreementValue: 14200000, // ₹1.42 Cr
  paid: 7240000,
  outstanding: 6960000,
  nextPayment: 850000,
  nextDueDate: "2026-10-15",
  paidPercent: 51,
};

export const booking = {
  id: "BIQ-BK-2024-1204",
  bookingAmount: 1420000,
  agreementValue: 14200000,
  status: "Confirmed",
  paymentStatus: "On Track",
  stages: [
    { label: "Enquiry", date: "2024-09-02", state: "complete" },
    { label: "Booking", date: "2024-11-18", state: "complete" },
    { label: "Agreement", date: "2025-01-24", state: "complete" },
    { label: "Registration", date: "2025-02-11", state: "complete" },
    { label: "Construction", date: "In progress", state: "current" },
    { label: "Possession", date: "Dec 2027", state: "upcoming" },
  ] as const,
};

export type PaymentStatus = "Paid" | "Pending" | "Overdue" | "Partially Paid" | "Upcoming";

export const payments: {
  id: string;
  date: string;
  description: string;
  amount: number;
  method: string;
  txnId: string;
  status: PaymentStatus;
}[] = [
  {
    id: "01",
    date: "2024-11-18",
    description: "Booking Amount",
    amount: 1420000,
    method: "NEFT",
    txnId: "TXN8841002391",
    status: "Paid",
  },
  {
    id: "02",
    date: "2025-01-24",
    description: "Installment #02 \u2014 On Agreement",
    amount: 2130000,
    method: "RTGS",
    txnId: "TXN8841118820",
    status: "Paid",
  },
  {
    id: "03",
    date: "2025-06-10",
    description: "Installment #03 \u2014 Foundation Stage",
    amount: 1420000,
    method: "Home Loan \u2014 HDFC",
    txnId: "TXN8842240117",
    status: "Paid",
  },
  {
    id: "04",
    date: "2025-12-05",
    description: "Installment #04 \u2014 Plinth Stage",
    amount: 1420000,
    method: "Home Loan \u2014 HDFC",
    txnId: "TXN8843390455",
    status: "Paid",
  },
  {
    id: "05",
    date: "2026-05-20",
    description: "Installment #05 \u2014 Structure Stage",
    amount: 850000,
    method: "NEFT",
    txnId: "TXN8844512098",
    status: "Paid",
  },
  {
    id: "06",
    date: "2026-10-15",
    description: "Installment #06 \u2014 Brickwork Stage",
    amount: 850000,
    method: "\u2014",
    txnId: "\u2014",
    status: "Upcoming",
  },
  {
    id: "07",
    date: "2027-03-10",
    description: "Installment #07 \u2014 Finishing Stage",
    amount: 2130000,
    method: "\u2014",
    txnId: "\u2014",
    status: "Upcoming",
  },
  {
    id: "08",
    date: "2027-12-01",
    description: "Installment #08 \u2014 On Possession",
    amount: 3980000,
    method: "\u2014",
    txnId: "\u2014",
    status: "Upcoming",
  },
];

export const paymentTimeline = [
  { label: "Booking Amount", amount: 1420000, state: "paid" },
  { label: "Foundation Stage", amount: 1420000, state: "paid" },
  { label: "Plinth Stage", amount: 1420000, state: "paid" },
  { label: "Structure Stage", amount: 850000, state: "paid" },
  { label: "Brickwork Stage", amount: 850000, state: "upcoming" },
  { label: "Finishing Stage", amount: 2130000, state: "upcoming" },
  { label: "Possession", amount: 3980000, state: "upcoming" },
] as const;

export const paymentChart = [
  { period: "Q4 24", amount: 14.2 },
  { period: "Q1 25", amount: 21.3 },
  { period: "Q2 25", amount: 14.2 },
  { period: "Q4 25", amount: 14.2 },
  { period: "Q2 26", amount: 8.5 },
  { period: "Q4 26", amount: 8.5 },
];

export type DocStatus = "Verified" | "Pending Verification" | "Action Required";

export const documents: {
  id: string;
  name: string;
  category: string;
  type: string;
  uploaded: string;
  size: string;
  status: DocStatus;
}[] = [
  {
    id: "D1",
    name: "Booking Application Form",
    category: "Booking Documents",
    type: "PDF",
    uploaded: "2024-11-18",
    size: "412 KB",
    status: "Verified",
  },
  {
    id: "D2",
    name: "Allotment Letter \u2014 Tower B 1204",
    category: "Booking Documents",
    type: "PDF",
    uploaded: "2024-11-22",
    size: "268 KB",
    status: "Verified",
  },
  {
    id: "D3",
    name: "Agreement for Sale",
    category: "Agreement",
    type: "PDF",
    uploaded: "2025-01-24",
    size: "3.1 MB",
    status: "Verified",
  },
  {
    id: "D4",
    name: "Sale Deed (Draft)",
    category: "Sale Deed",
    type: "PDF",
    uploaded: "2025-02-02",
    size: "1.8 MB",
    status: "Pending Verification",
  },
  {
    id: "D5",
    name: "Registration Receipt",
    category: "Registration",
    type: "PDF",
    uploaded: "2025-02-11",
    size: "190 KB",
    status: "Verified",
  },
  {
    id: "D6",
    name: "Payment Receipt \u2014 Installment #05",
    category: "Payment Receipts",
    type: "PDF",
    uploaded: "2026-05-20",
    size: "142 KB",
    status: "Verified",
  },
  {
    id: "D7",
    name: "Payment Receipt \u2014 Installment #04",
    category: "Payment Receipts",
    type: "PDF",
    uploaded: "2025-12-05",
    size: "138 KB",
    status: "Verified",
  },
  {
    id: "D8",
    name: "Bank NOC \u2014 HDFC Home Loan",
    category: "NOC",
    type: "PDF",
    uploaded: "2025-06-14",
    size: "220 KB",
    status: "Verified",
  },
  {
    id: "D9",
    name: "KYC \u2014 Address Proof",
    category: "Other",
    type: "JPG",
    uploaded: "2024-11-18",
    size: "980 KB",
    status: "Action Required",
  },
  {
    id: "D10",
    name: "Property Tax Assessment",
    category: "Tax Documents",
    type: "PDF",
    uploaded: "2026-04-08",
    size: "310 KB",
    status: "Verified",
  },
];

export const documentCategories = [
  "All",
  "Booking Documents",
  "Agreement",
  "Sale Deed",
  "Registration",
  "Payment Receipts",
  "NOC",
  "Tax Documents",
  "Other",
];

export const certificates = [
  {
    id: "C1",
    name: "Payment Certificate FY 2025-26",
    project: "BuildIQ Heights",
    issued: "2026-04-12",
    status: "Verified",
  },
  {
    id: "C2",
    name: "Bank NOC Certificate",
    project: "BuildIQ Heights",
    issued: "2025-06-14",
    status: "Verified",
  },
  {
    id: "C3",
    name: "Interest Certificate (Home Loan)",
    project: "BuildIQ Heights",
    issued: "2026-04-05",
    status: "Verified",
  },
  {
    id: "C4",
    name: "Completion Certificate",
    project: "BuildIQ Heights",
    issued: "Expected Q4 2027",
    status: "Pending Verification",
  },
  {
    id: "C5",
    name: "Possession Certificate",
    project: "BuildIQ Heights",
    issued: "Expected Dec 2027",
    status: "Pending Verification",
  },
];

export const constructionStages = [
  { name: "Foundation", progress: 100 },
  { name: "Structure", progress: 88 },
  { name: "Brickwork", progress: 72 },
  { name: "Electrical", progress: 54 },
  { name: "Plumbing", progress: 48 },
  { name: "Plastering", progress: 31 },
  { name: "Finishing", progress: 12 },
  { name: "External Development", progress: 18 },
];

export const towers = [
  {
    id: "A",
    name: "Tower A",
    progress: 76,
    currentFloor: "14th floor",
    activity: "14th floor slab casting",
    next: "15th floor shuttering",
    expected: "January 2027",
    status: "On Schedule",
  },
  {
    id: "B",
    name: "Tower B",
    progress: 82,
    currentFloor: "12th floor",
    activity: "12th floor electrical work",
    next: "13th floor plastering",
    expected: "November 2026",
    status: "On Schedule",
    yours: true,
  },
  {
    id: "C",
    name: "Tower C",
    progress: 69,
    currentFloor: "11th floor",
    activity: "11th floor brickwork",
    next: "12th floor slab",
    expected: "March 2027",
    status: "Minor Delay",
  },
];

export const milestones = [
  { label: "Project Started", date: "March 2024", state: "complete" },
  { label: "Foundation Completed", date: "August 2025", state: "complete" },
  { label: "Structure Completed", date: "June 2026", state: "complete" },
  { label: "Brickwork", date: "In progress", state: "current" },
  { label: "Electrical & Plumbing", date: "Q1 2027", state: "upcoming" },
  { label: "Finishing", date: "Q3 2027", state: "upcoming" },
  { label: "Possession", date: "December 2027", state: "upcoming" },
] as const;

export const updates = [
  {
    id: "U1",
    title: "Tower B \u2014 External Plastering Progress",
    date: "2026-09-08",
    tower: "Tower B",
    activity: "Plastering",
    description:
      "External plastering work has progressed to the 12th floor. Internal plastering for floors 8 to 10 has been completed and handed over for electrical conduit inspection.",
    image: updatePlastering,
  },
  {
    id: "U2",
    title: "Tower A \u2014 14th Floor Slab Casting Completed",
    date: "2026-08-27",
    tower: "Tower A",
    activity: "Structure",
    description:
      "The 14th floor slab has been cast successfully and curing is underway. Shuttering for the 15th floor begins next week.",
    image: updateStructure,
  },
  {
    id: "U3",
    title: "Clubhouse & Pool Deck Finishing Begins",
    date: "2026-08-14",
    tower: "Amenities",
    activity: "Finishing",
    description:
      "Finishing work at the clubhouse has begun, including deck flooring, pool tiling and landscape bedding around the amenity zone.",
    image: updateAmenities,
  },
  {
    id: "U4",
    title: "Tower B \u2014 Electrical & Plumbing Rough-in",
    date: "2026-07-30",
    tower: "Tower B",
    activity: "Electrical",
    description:
      "Concealed electrical conduits and plumbing lines have been installed for units on floors 9 through 12, including unit 1204.",
    image: updateInterior,
  },
];

export const galleryCategories = [
  "All",
  "Site",
  "Tower A",
  "Tower B",
  "Tower C",
  "Amenities",
  "Electrical",
  "Finishing",
];

export const gallery = [
  {
    id: "G1",
    image: updatePlastering,
    caption: "External plastering \u2014 12th floor",
    tower: "Tower B",
    category: "Tower B",
    activity: "Plastering",
    date: "2026-09-08",
  },
  {
    id: "G2",
    image: updateStructure,
    caption: "Slab casting completed",
    tower: "Tower A",
    category: "Tower A",
    activity: "Structure",
    date: "2026-08-27",
  },
  {
    id: "G3",
    image: updateAmenities,
    caption: "Clubhouse & pool deck",
    tower: "Amenities",
    category: "Amenities",
    activity: "Finishing",
    date: "2026-08-14",
  },
  {
    id: "G4",
    image: updateInterior,
    caption: "Concealed electrical rough-in",
    tower: "Tower B",
    category: "Electrical",
    activity: "Electrical",
    date: "2026-07-30",
  },
  {
    id: "G5",
    image: updateStructure,
    caption: "Tower C structure works",
    tower: "Tower C",
    category: "Tower C",
    activity: "Structure",
    date: "2026-07-12",
  },
  {
    id: "G6",
    image: updateAmenities,
    caption: "Landscape & site development",
    tower: "Site",
    category: "Site",
    activity: "External",
    date: "2026-06-28",
  },
];

export const bankAccount = {
  accountName: "BuildIQ Properties Pvt. Ltd. \u2014 BuildIQ Heights Escrow",
  bank: "HDFC Bank, Vesu Branch, Surat",
  accountNumber: "XXXX XXXX 4821",
  ifsc: "HDFC0001234",
  accountType: "RERA Designated Escrow Account",
  swift: "HDFCINBB",
};

export type QueryStatus = "Open" | "In Progress" | "Waiting for Customer" | "Resolved";

export const queries: {
  id: string;
  subject: string;
  category: string;
  created: string;
  priority: "Low" | "Medium" | "High";
  team: string;
  status: QueryStatus;
  thread: { from: "customer" | "team"; author: string; date: string; message: string }[];
}[] = [
  {
    id: "BIQ1024",
    subject: "Latest construction update for Tower B",
    category: "Construction",
    created: "2026-09-04",
    priority: "Medium",
    team: "Project Team",
    status: "In Progress",
    thread: [
      {
        from: "customer",
        author: "Divyraj Vala",
        date: "2026-09-04",
        message:
          "Please provide the latest construction update for Tower B, especially for the 12th floor.",
      },
      {
        from: "team",
        author: "Project Team",
        date: "2026-09-08",
        message:
          "Our project team has uploaded the latest Tower B update with site photographs. External plastering has reached the 12th floor.",
      },
    ],
  },
  {
    id: "BIQ1019",
    subject: "Payment receipt for Installment #05 not visible",
    category: "Payment",
    created: "2026-08-22",
    priority: "High",
    team: "Finance Team",
    status: "Open",
    thread: [
      {
        from: "customer",
        author: "Divyraj Vala",
        date: "2026-08-22",
        message:
          "I have paid installment #05 by NEFT but the receipt is not showing in my documents.",
      },
    ],
  },
  {
    id: "BIQ1011",
    subject: "Request for revised floor plan of unit 1204",
    category: "Documents",
    created: "2026-07-15",
    priority: "Low",
    team: "Documentation Team",
    status: "Resolved",
    thread: [
      {
        from: "customer",
        author: "Divyraj Vala",
        date: "2026-07-15",
        message: "Could you share the revised floor plan for unit 1204?",
      },
      {
        from: "team",
        author: "Documentation Team",
        date: "2026-07-17",
        message:
          "The revised floor plan has been added to your Documents section under Booking Documents.",
      },
      {
        from: "customer",
        author: "Divyraj Vala",
        date: "2026-07-18",
        message: "Received, thank you.",
      },
    ],
  },
];

export const queryCategories = [
  "Payment",
  "Booking",
  "Documents",
  "Construction",
  "Possession",
  "Maintenance",
  "Other",
];

export type NotificationCategory =
  "Payments" | "Project" | "Documents" | "Queries" | "Announcements";

export const notifications: {
  id: string;
  category: NotificationCategory;
  title: string;
  time: string;
  unread: boolean;
}[] = [
  {
    id: "N1",
    category: "Payments",
    title: "Payment of \u20B98.5 L is due in 7 days.",
    time: "2026-09-08",
    unread: true,
  },
  {
    id: "N2",
    category: "Project",
    title: "Tower B construction progress updated to 82%.",
    time: "2026-09-08",
    unread: true,
  },
  {
    id: "N3",
    category: "Documents",
    title: "New payment receipt available for Installment #05.",
    time: "2026-09-02",
    unread: true,
  },
  {
    id: "N4",
    category: "Documents",
    title: "Your Agreement document has been verified.",
    time: "2026-08-28",
    unread: false,
  },
  {
    id: "N5",
    category: "Queries",
    title: "New response received on Query #BIQ1024.",
    time: "2026-08-26",
    unread: false,
  },
  {
    id: "N6",
    category: "Project",
    title: "Project milestone completed: Structure works.",
    time: "2026-06-30",
    unread: false,
  },
];

export const announcements = [
  {
    id: "A1",
    title: "Structure milestone completed across Tower A & B",
    date: "2026-08-30",
    description:
      "Both towers have completed their primary structural milestone ahead of the revised schedule.",
    image: updateStructure,
  },
  {
    id: "A2",
    title: "New amenity announced: Rooftop Sky Lounge",
    date: "2026-08-05",
    description:
      "BuildIQ Heights will feature a rooftop sky lounge on Tower B at no additional cost to existing buyers.",
    image: updateAmenities,
  },
  {
    id: "A3",
    title: "Customer site visit day \u2014 12 October 2026",
    date: "2026-07-20",
    description:
      "Registered buyers are invited for a guided site walkthrough. Slots can be requested through Help & Queries.",
    image: updatePlastering,
  },
];

export const aiSuggestions = [
  "When is my next payment due?",
  "How much have I paid so far?",
  "What is the current construction progress?",
  "When is possession expected?",
  "What documents are available?",
  "What's the latest update for Tower B?",
];

export function askBuildIQAI(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("next payment") || q.includes("due"))
    return "Your next installment (#06 \u2014 Brickwork Stage) of \u20B98,50,000 is due on 15 October 2026. You can pay it from the Payments page.";
  if (q.includes("paid") || q.includes("how much have i"))
    return "You have paid \u20B972.4 Lakh of your \u20B91.42 Cr agreement value \u2014 that is 51% of the total, across 5 installments.";
  if (q.includes("outstanding") || q.includes("owe"))
    return "Your outstanding balance is \u20B969.6 Lakh, scheduled across 3 remaining installments up to possession.";
  if (q.includes("progress") || q.includes("construction"))
    return "BuildIQ Heights is 72% complete overall. Your Tower B is at 82% \u2014 currently 12th floor electrical work, with 13th floor plastering next.";
  if (q.includes("possession"))
    return "Possession for Tower B, unit 1204 is expected in December 2027. The project is currently on schedule.";
  if (q.includes("receipt"))
    return "You have 5 payment receipts available. The latest is Installment #05 dated 20 May 2026 \u2014 open Documents \u2192 Payment Receipts to download it.";
  if (q.includes("document"))
    return "You have 10 documents on file, including your Agreement for Sale, Registration Receipt, Bank NOC and 5 payment receipts. One item (KYC \u2014 Address Proof) needs action.";
  if (q.includes("tower b"))
    return "Latest Tower B update (8 September 2026): external plastering has progressed to the 12th floor and internal plastering for floors 8\u201310 is complete.";
  return "I can help with your property, booking, payments, documents and construction progress. Try asking about your next payment, outstanding amount or Tower B progress.";
}

