// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to change contact details, links and images.
// ─────────────────────────────────────────────────────────────
import fs from "node:fs";
import path from "node:path";

export const site = {
  name: "NISAMUDHEEN A",
  title: "Parking Operations Manager",
  url: "https://your-site.vercel.app", // [EDIT] your Vercel URL once deployed
  phoneDisplay: "+971 50 569 4025",
  phoneTel: "+971505694025",
  whatsapp: "971505694025",
  email: "nisamudheenap2024@gmail.com",
  linkedin: "", // [EDIT] paste your LinkedIn URL; leave empty to hide the icon
  employmentDates: "2025 – Present", // [EDIT]
  cvFile: "Nisamudheen-A-Parking-Operations-CV.pdf", // put this file in /public
};

// Optional images in /public/images. If a file is missing, an elegant
// placeholder is shown instead. Replace files without touching code.
export const imageFiles = {
  portrait: "portrait.jpg",
  hero: "hero.svg", // luxury hotel driveway / valet
  hospitality: "hospitality.svg",
  mall: "mall.jpg",
  commercial: "commercial.jpg",
  technology: "technology.jpg", // parking garage banner
  about: "about.jpg", // aerial car park
};

function exists(rel: string) {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", rel));
  } catch {
    return false;
  }
}

export function getImage(key: keyof typeof imageFiles): string | null {
  const rel = `images/${imageFiles[key]}`;
  return exists(rel) ? `/${rel}` : null;
}

export function cvAvailable(): boolean {
  return exists(site.cvFile);
}

export const stats = [
  { value: "Nearly 10 Years", label: "Industry Experience" },
  { value: "5–6", label: "Operational Sites" },
  { value: "ANPR", label: "Smart Parking Technology" },
  { value: "Multi-Sector", label: "Hospitality & Commercial Operations" },
];

export const responsibilities = [
  {
    icon: "Building2",
    title: "Multi-Site Operations Management",
    items: [
      "Daily parking operations management",
      "Coordination across approximately 5–6 active sites",
      "Shopping mall and luxury hotel parking operations",
      "Operational performance monitoring",
      "Site inspections and operational readiness",
      "Traffic and vehicle movement management",
    ],
  },
  {
    icon: "Users",
    title: "Team Leadership & Supervision",
    items: [
      "Direct supervision of parking attendants",
      "Daily team coordination and staff deployment",
      "Operational duty allocation",
      "Attendance and discipline monitoring",
      "Employee guidance and operational training",
      "Maintaining operational service standards",
    ],
  },
  {
    icon: "KeyRound",
    title: "Valet & Hospitality Operations",
    items: [
      "Valet parking operational coordination",
      "Vehicle movement and retrieval processes",
      "Guest arrival and departure management",
      "Driveway and queue management",
      "Self-parking operational support",
      "Premium hospitality parking environments",
    ],
  },
  {
    icon: "MessagesSquare",
    title: "Customer Service & Complaint Management",
    items: [
      "Primary operational contact for customer complaints and suggestions",
      "Customer issue investigation and resolution",
      "Parking access and payment-related concerns",
      "Service recovery and operational escalations",
      "Coordination with clients and site management",
      "Improving satisfaction through operational improvements",
    ],
  },
  {
    icon: "Wrench",
    title: "Parking Equipment & Technical Management",
    items: [
      "Automated barrier systems",
      "ANPR cameras and vehicle recognition",
      "Ticketless parking technology",
      "Parking access control equipment",
      "Equipment troubleshooting and maintenance coordination",
      "System performance monitoring and technical team coordination",
    ],
  },
  {
    icon: "Cpu",
    title: "Software & System Integration",
    items: [
      "Parking management software",
      "Vehicle identification systems",
      "Automated entry and exit processes",
      "Ticketless parking management",
      "Parkonic-related operational coordination",
      "Government-related parking system coordination",
      "Operational system troubleshooting and support",
    ],
  },
];

export const techCards = [
  {
    icon: "ScanLine",
    title: "ANPR Technology",
    text: "Automatic Number Plate Recognition and vehicle identification systems used for automated parking access and vehicle movement.",
  },
  {
    icon: "Construction",
    title: "Automated Barrier Systems",
    text: "Practical operational experience with automated entry and exit barriers, access control equipment, and barrier functionality.",
  },
  {
    icon: "Ticket",
    title: "Ticketless Parking",
    text: "Fully ticketless parking solutions supporting automated vehicle recognition and streamlined parking entry and exit.",
  },
  {
    icon: "MonitorCog",
    title: "Parking Management Software",
    text: "Operational familiarity with parking management platforms, system monitoring, vehicle records, and parking processes.",
  },
  {
    icon: "Network",
    title: "System Integration",
    text: "Experience coordinating parking operations involving integrated systems and third-party platforms, including Parkonic and relevant government-related parking services.",
  },
  {
    icon: "LifeBuoy",
    title: "Technical Support",
    text: "Equipment monitoring, operational troubleshooting, fault identification, maintenance coordination, and system support.",
  },
];

export const flow = [
  "Vehicle Arrival",
  "Number Plate Recognition",
  "System Validation",
  "Automated Barrier Access",
  "Parking Operation",
  "Vehicle Exit",
];

export const leadership = [
  "Operational leadership",
  "Direct staff supervision",
  "Multi-site coordination",
  "Problem-solving under pressure",
  "Customer complaint management",
  "Safety and compliance",
  "Technical and operational coordination",
  "Continuous improvement",
];

export const capabilities = [
  {
    icon: "Gauge",
    title: "Operational Control",
    text: "Understanding the complete parking operation, from staff deployment to vehicle movement and site performance.",
  },
  {
    icon: "Sparkles",
    title: "Guest Experience",
    text: "A customer-focused approach to valet operations, guest concerns, professional interaction, and service recovery.",
  },
  {
    icon: "Cpu",
    title: "Technical Knowledge",
    text: "Hands-on familiarity with ANPR technology, automated barriers, ticketless parking, and parking software.",
  },
  {
    icon: "Users",
    title: "Team Leadership",
    text: "Direct supervision, staff coordination, operational discipline, and performance monitoring.",
  },
  {
    icon: "Building2",
    title: "Multi-Site Experience",
    text: "Practical experience supporting different operational environments, including luxury hotels and major shopping malls.",
  },
];
