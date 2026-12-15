import devangPortrait from "../assets/devang-portrait.webp";
import devangCasual from "../assets/devang-casual.webp";
import healthcareCover from "../assets/healthcare-cover.webp";
import healthcareAdmin from "../assets/healthcare-admin.webp";
import healthcareOrg from "../assets/healthcare-org.webp";
import healthcareOrders from "../assets/healthcare-orders.webp";
import healthcareInvoices from "../assets/healthcare-invoices.webp";
import carepulseCover from "../assets/carepulse-cover.webp";
import roboticsCover from "../assets/robotics-cover.webp";
import fintechCover from "../assets/fintech-cover.webp";
import alignproCover from "../assets/alignpro-cover.webp";
import basketballCover from "../assets/basketball-cover.webp";
import healthiqCover from "../assets/healthiq-cover.webp";
import digifixHero from "../assets/digifix-hero.webp";
import digifixWiring from "../assets/digifix-wiring.webp";
import digifixLogo from "../assets/digifix-logo.svg";

export type ProjectCategory = "SaaS & Dashboards" | "Web Design" | "Front-End";

export interface PaletteSwatch {
  name: string;
  hex: string;
  role: string;
  darkText?: boolean;
}

export interface ProjectScreen {
  src: string;
  label: string;
  caption: string;
  isTall?: boolean;
}

export interface ProjectLink {
  label: string;
  href: string;
  primary?: boolean;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  domain: string;
  duration?: string;
  role: string;
  featured?: boolean;
  badge?: string;
  cover?: string;
  coverAlt: string;
  customPreview?: "digifix";
  summary: string;
  overview: string;
  highlights: string[];
  deliverables: string[];
  tools: string[];
  screens?: ProjectScreen[];
  pageGroups?: { group: string; pages: string[] }[];
  palette?: PaletteSwatch[];
  note?: string;
  links: ProjectLink[];
}

export interface LabItem {
  name: string;
  description: string;
  kind: "Figma Prototype" | "Figma File" | "Open Source" | "Live Lab";
  stack: string;
  links: { label: string; href: string }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  duration?: string;
  location: string;
  current?: boolean;
  recognition?: string;
  summary: string;
  focus: string[];
}

export interface WritingPost {
  id: string;
  date: string;
  topic: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  bullets?: string[];
  closing: string[];
  url: string;
}

export const PROFILE = {
  name: "Devang Tank",
  role: "Product Designer & UI/UX Designer",
  secondaryRole: "HTML & CSS Front-End Developer",
  location: "Vadodara, Gujarat, India",
  shortLocation: "Vadodara, India",
  timezone: "Asia/Kolkata",
  availability: "Available for full-time, remote & freelance",
  email: "devangtank00@gmail.com",
  phone: "+91 78787 44403",
  phoneHref: "tel:+917878744403",
  whatsappHref: "https://api.whatsapp.com/send?phone=917878744403",
  portrait: devangPortrait,
  portraitAlt: "Black-and-white portrait of Devang Tank, Product Designer based in Vadodara, India",
  casualPortrait: devangCasual,
  casualPortraitAlt: "Casual portrait of Devang Tank wearing an olive jacket against a stone wall",
  followersExact: "15,299",
  links: {
    linkedin: "https://www.linkedin.com/in/devang-tank/",
    upwork: "https://www.upwork.com/freelancers/~01b8d69b4a021e845b",
    fiverr: "https://www.fiverr.com/tankdev",
    behance: "https://www.behance.net/devang-tank",
    dribbble: "https://dribbble.com/devangtank",
    github: "https://github.com/tankdev4",
    linktree: "https://linktr.ee/devangtank",
    resume:
      "https://www.figma.com/proto/eI6BxcUe4O6rSeEkvCdNDa/CV---Resume--Devang-?node-id=1-2&t=jpaG7V8qisUjavYv-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1",
  },
  stats: [
    { value: "9+", label: "Years in design", detail: "Designing since 2015" },
    { value: "15.3K", label: "LinkedIn followers", detail: "15,299 followers · 500+ connections" },
    { value: "6", label: "Teams & studios", detail: "Vadodara & Rajkot, Gujarat" },
    { value: "4+", label: "Core industries", detail: "SaaS, Healthcare, eCommerce, Enterprise" },
  ],
  industries: ["SaaS", "B2B / B2C", "Healthcare", "eCommerce", "Enterprise", "Design Systems"],
  quote:
    "Design thinking comes first. Technology and AI help us take great ideas further — not replacing the fundamentals, but expanding what designers can create, explore, and deliver.",
};

export interface FreelancePlatform {
  id: "upwork" | "fiverr";
  name: string;
  handle: string;
  displayUrl: string;
  href: string;
  cta: string;
  engagement: string;
  summary: string;
  tags: string[];
}

export const FREELANCE_PLATFORMS: FreelancePlatform[] = [
  {
    id: "upwork",
    name: "Upwork",
    handle: "Freelancer · ~01b8d69b4a021e845b",
    displayUrl: "upwork.com/freelancers/~01b8d69b4a021e845b",
    href: "https://www.upwork.com/freelancers/~01b8d69b4a021e845b",
    cta: "Hire on Upwork",
    engagement: "Hourly & Fixed-Price",
    summary:
      "Best for ongoing product design, SaaS dashboards, healthcare & CRM platforms, scalable Figma design systems, and responsive HTML/CSS implementation.",
    tags: ["SaaS & Dashboards", "Design Systems", "Web & Mobile UI", "HTML / CSS"],
  },
  {
    id: "fiverr",
    name: "Fiverr",
    handle: "@tankdev",
    displayUrl: "fiverr.com/tankdev",
    href: "https://www.fiverr.com/tankdev",
    cta: "Hire on Fiverr",
    engagement: "Project-Based Gigs",
    summary:
      "Best for focused, scoped deliverables — responsive website UI/UX, landing pages, interactive Figma prototypes, HTML email templates, and ad or social creatives.",
    tags: ["Website UI/UX", "Figma Prototypes", "HTML Emails", "Ad & Social Design"],
  },
];

export const DIGIFIX_ASSETS = {
  hero: digifixHero,
  wiring: digifixWiring,
  logo: digifixLogo,
};

export const PROJECTS: Project[] = [
  {
    id: "healthcare-saas",
    index: "01",
    title: "Healthcare SaaS Platform",
    subtitle: "Patient, Practice & Pharmacy Management",
    category: "SaaS & Dashboards",
    domain: "Healthcare · B2B SaaS",
    duration: "4 weeks",
    role: "UI/UX & Product Designer",
    featured: true,
    badge: "5 screens",
    cover: healthcareCover,
    coverAlt: "Healthcare SaaS super admin dashboard displayed on an aluminum studio monitor",
    summary:
      "Multi-organization admin platform bringing practices, providers, prescription orders, pharmacy dispensing, and invoicing into one calm, scannable workspace.",
    overview:
      "Designed for operations teams managing clinical organizations at scale. The interface organizes dense healthcare workflows — organizations, practices, providers, staff, medications, pharmacies, Rx Pad, and marketplace access — into a consistent navigation hierarchy with clear data tables, status semantics, and inline alerts.",
    highlights: [
      "Super Admin dashboard pairing KPI summaries (orders, unpaid invoices, organizations, API orders, revenue) with patient survey trends, financial breakdowns, and order-stage charts.",
      "Organization detail view with tabbed sub-navigation (Practices, Medications, Staff, Orders, API Tokens, Invoices, Payment Methods, Credits) and a prominent credit-limit usage alert banner.",
      "Order management workspace separating patient-specific medication scripts from marketplace orders, complete with sortable columns, status tags, filtering, CSV export, and column controls.",
      "Invoice and batch billing view tracking processed vs. unprocessed totals, payment methods, and quick row-level actions.",
    ],
    deliverables: [
      "Information Architecture",
      "Dashboard & Data Tables",
      "Multi-Screen UI Design",
      "Status & Alert Patterns",
      "Reusable Component System",
    ],
    tools: ["Figma", "Design Systems", "UI/UX Design", "Data Visualization"],
    screens: [
      {
        src: healthcareCover,
        label: "Overview",
        caption: "Super Admin workspace framed on desktop with quick operations, KPIs, and Rx Pad access.",
      },
      {
        src: healthcareAdmin,
        label: "Admin Analytics",
        caption: "Full Super Admin view with patient survey, financial overview, invoice and order-stage breakdowns, and recent orders.",
        isTall: true,
      },
      {
        src: healthcareOrg,
        label: "Organization",
        caption: "Organization profile featuring credit-limit threshold warning, 9-tab sub-navigation, and quick actions.",
      },
      {
        src: healthcareOrders,
        label: "Orders",
        caption: "Medication script order management with patient-specific and marketplace tabs, filters, and CSV export.",
      },
      {
        src: healthcareInvoices,
        label: "Invoices",
        caption: "Billing workspace covering invoices and batches, volume summaries, payment methods, and status pills.",
      },
    ],
    palette: [
      { name: "Clinical Cobalt", hex: "#1D5BD6", role: "Primary actions & banner" },
      { name: "Sky Pulse", hex: "#38BDF8", role: "Analytics & trend lines", darkText: true },
      { name: "Mint Status", hex: "#16A34A", role: "Completed & active states" },
      { name: "Canvas Mist", hex: "#F4F6FA", role: "Workspace surface", darkText: true },
    ],
    note: "Shown with anonymized placeholder branding and sample operational records.",
    links: [
      {
        label: "View on Behance",
        href: "https://www.behance.net/gallery/257144919/Healthcare-Dashboard-UIUX-Design-Patient-SaaS",
        primary: true,
      },
    ],
  },
  {
    id: "digifix",
    index: "02",
    title: "DigiFix",
    subtitle: "Electricity Services Website & HTML Template",
    category: "Front-End",
    domain: "Home & Industrial Services",
    duration: "24 HTML pages",
    role: "UI/UX Designer & Front-End Developer",
    badge: "Featured on LinkedIn",
    customPreview: "digifix",
    coverAlt: "DigiFix electricity services responsive website preview with electrician hero photography",
    summary:
      "A complete, responsive 24-page Bootstrap 5 website template designed and hand-coded for electrical contractors — from service listings and booking to shop and checkout.",
    overview:
      "Featured on my LinkedIn profile, DigiFix was designed and developed to help residential, commercial, and industrial electrical service providers present offerings clearly and guide visitors straight to appointment booking. Built with reusable UI components, structured front-end markup, and three homepage variations.",
    highlights: [
      "Three homepage variations featuring service highlights, trust indicators, process steps, and clear appointment-booking calls to action.",
      "Dedicated electrical service listings and detail pages covering installations, wiring and rewiring, industrial and commercial work, generator setup, and safety audits.",
      "Full supporting site architecture including appointment booking, project portfolio and gallery, team profiles, FAQ, contact, and custom 404 page.",
      "Six blog layout variants (standard, left sidebar, full width, and single-post views) plus e-commerce pages for shop, product detail, cart, and checkout.",
    ],
    deliverables: [
      "UI Design & Layout System",
      "Responsive HTML5 / CSS3",
      "Bootstrap 5 Implementation",
      "Reusable UI Components",
      "24 Production Pages",
    ],
    tools: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript", "Responsive Design"],
    pageGroups: [
      { group: "Core & Homes (6)", pages: ["Home 01", "Home 02", "Home 03", "About", "FAQ", "404"] },
      { group: "Services & Work (5)", pages: ["Services", "Service Detail", "Projects", "Project Detail", "Appointment"] },
      { group: "Team & Contact (3)", pages: ["Team", "Team Detail", "Contact"] },
      { group: "Shop Flow (4)", pages: ["Shop", "Product Detail", "Cart", "Checkout"] },
      { group: "Editorial / Blog (6)", pages: ["Blog Grid", "Blog Left Sidebar", "Blog Full Width", "Post Single", "Post Left Sidebar", "Post Full Width"] },
    ],
    palette: [
      { name: "Signal Orange", hex: "#F97316", role: "Primary booking CTAs" },
      { name: "Carbon Ink", hex: "#111827", role: "Headlines & navigation" },
      { name: "Warm White", hex: "#FAF9F6", role: "Section ground", darkText: true },
      { name: "Neutral Slate", hex: "#6B7280", role: "Supporting copy" },
    ],
    links: [
      {
        label: "Open Live Site",
        href: "https://tankdev4.github.io/digifix/",
        primary: true,
      },
      {
        label: "GitHub Repo",
        href: "https://github.com/tankdev4/digifix",
      },
    ],
  },
  {
    id: "carepulse",
    index: "03",
    title: "CarePulse",
    subtitle: "Patient Health & Vitals Dashboard",
    category: "SaaS & Dashboards",
    domain: "Healthcare · Web App",
    role: "UI/UX Designer",
    cover: carepulseCover,
    coverAlt: "CarePulse patient health dashboard displayed on a laptop screen showing vitals and medications",
    summary:
      "Patient-facing web app combining real-time body vitals, an at-a-glance health score, daily medications, appointments, and AI-assisted diagnostic navigation.",
    overview:
      "CarePulse translates clinical readings into an approachable daily view for patients. Instead of overwhelming users with raw charts, the layout prioritizes calm hierarchy: four core vitals with plain-language status badges, a single health-status gauge, and actionable medication reminders right below.",
    highlights: [
      "Real-time Body Analysis strip displaying heart rate, blood pressure, oxygen saturation, and body temperature with compact trend sparklines and status labels.",
      "Overall Health Status gauge summarizing whether vital indicators sit within an optimal range.",
      "Structured daily medication tracker pairing dosage, timing, and completion status alongside today's appointment calendar and clinical alerts.",
      "Left navigation linking to AI Image Analysis, Diagnostic Reasoning, Lab Results, Telemedicine, and Treatment Plans.",
    ],
    deliverables: ["Web App UI", "Visual Hierarchy", "Data Cards & Gauges", "Navigation Architecture"],
    tools: ["Figma", "UI/UX Design", "Healthcare UX"],
    palette: [
      { name: "Pulse Blue", hex: "#254EDB", role: "Brand & active nav" },
      { name: "Vital Cyan", hex: "#2E90FA", role: "Health gauge & trends" },
      { name: "Graphite", hex: "#12161B", role: "Primary readings" },
      { name: "Soft Ice", hex: "#F5F7FB", role: "Card surface", darkText: true },
    ],
    links: [
      {
        label: "View on Dribbble",
        href: "https://dribbble.com/devangtank",
        primary: true,
      },
    ],
  },
  {
    id: "robotics-industrial",
    index: "04",
    title: "Robotics & Industrial",
    subtitle: "Automation & Robotic Welding Website",
    category: "Web Design",
    domain: "Manufacturing · B2B",
    role: "UI/UX & Web Designer",
    cover: roboticsCover,
    coverAlt: "Dark industrial robotics website mockup on a laptop resting on textured dark stone",
    summary:
      "High-contrast B2B marketing website for turnkey cobot and robotic welding solutions, pairing bold industrial typography with clear quote-request pathways.",
    overview:
      "Industrial buyers need technical credibility and fast paths to the right equipment. This website concept combines a moody, hardware-forward hero with structured navigation across products, solutions, case studies, and industries, transitioning into a crisp light section to help operators compare solutions.",
    highlights: [
      "Direct value proposition paired with an unmistakable primary 'Request a Free Quote' action and phone shortcut in the header.",
      "High-contrast dark-to-light section rhythm that highlights robotic hardware photography without sacrificing readability.",
      "Clear navigation grouping for Products, Solutions, Case Studies, Industries, About, and Contact.",
    ],
    deliverables: ["Website UI/UX", "Visual Direction", "Responsive Layout", "Interactive Prototype"],
    tools: ["Figma", "Photoshop", "Web Design"],
    palette: [
      { name: "Weld Amber", hex: "#EA580C", role: "Quote CTAs & highlights" },
      { name: "Obsidian Steel", hex: "#0E1017", role: "Hero backdrop" },
      { name: "Forge Bronze", hex: "#5C4028", role: "Hardware warmth" },
      { name: "Crisp White", hex: "#FFFFFF", role: "Solutions section", darkText: true },
    ],
    note: "Presented with anonymized placeholder branding for portfolio display.",
    links: [
      {
        label: "View on Behance",
        href: "https://www.behance.net/devang-tank",
        primary: true,
      },
      {
        label: "Camex Figma Prototype",
        href: "https://www.figma.com/proto/zchvIfWjsoqGfj8b6q3saW/camex?node-id=45-2566&t=m8KBQOMGXIY3GEgG-0&scaling=scale-down-width&content-scaling=fixed&page-id=1%253A2&starting-point-node-id=45%253A2566&show-proto-sidebar=1",
      },
    ],
  },
  {
    id: "ai-fintech",
    index: "05",
    title: "AI Financial Services",
    subtitle: "Agentic AI Banking Web Experience",
    category: "Web Design",
    domain: "Fintech · Enterprise AI",
    role: "UI/UX & Visual Designer",
    cover: fintechCover,
    coverAlt: "Laptop mockup showcasing an AI-powered financial services website in deep forest green and navy",
    summary:
      "Enterprise landing-page showcase for an agentic AI banking platform, balancing conversational product previews with institutional trust and compliance cues.",
    overview:
      "Financial institutions evaluate AI platforms on trust and clarity as much as capability. The layout anchors the hero around a concise positioning statement, three scannable compliance and value points, a contextual conversational-AI interface preview, and a clean institutional logo band directly beneath the fold.",
    highlights: [
      "Deep forest-green and midnight-navy palette designed to communicate enterprise banking authority.",
      "Side-by-side conversational UI preview demonstrating how intelligent banking interactions appear in context.",
      "Dual hero calls to action balanced with an immediate institutional credibility strip below.",
    ],
    deliverables: ["Landing Page UI", "Visual Storytelling", "Presentation Mockup"],
    tools: ["Figma", "Photoshop", "Visual Design"],
    palette: [
      { name: "Vault Forest", hex: "#0A4D36", role: "Brand & display tone" },
      { name: "Midnight Navy", hex: "#08141E", role: "Hero canvas" },
      { name: "Emerald Signal", hex: "#10B981", role: "AI & trust accents" },
      { name: "Mint Frost", hex: "#EBF3F0", role: "Light showcase ground", darkText: true },
    ],
    links: [
      {
        label: "Explore Behance",
        href: "https://www.behance.net/devang-tank",
        primary: true,
      },
    ],
  },
  {
    id: "align-pro",
    index: "06",
    title: "Align Pro",
    subtitle: "SaaS CRM & Multi-Device Workspace",
    category: "SaaS & Dashboards",
    domain: "SaaS · Productivity",
    duration: "2 weeks",
    role: "UI/UX Designer",
    cover: alignproCover,
    coverAlt: "Align Pro SaaS CRM authentication and onboarding interface shown across desktop, laptop, and tablet",
    summary:
      "Responsive SaaS CRM onboarding and interface system engineered for consistent hierarchy and calm ergonomics across desktop, laptop, and tablet screens.",
    overview:
      "A focused two-week UI/UX engagement crafting a clean, dependable entry experience for a collaborative SaaS workspace. On wide screens, a split layout pairs warm team-collaboration visuals and subtle schedule overlays with a distraction-free sign-in form; on tablet viewports, it collapses gracefully to a centered, single-column flow.",
    highlights: [
      "Adaptive split-screen layout transitioning cleanly from desktop and laptop to a focused portrait tablet view.",
      "Subtle floating schedule and meeting-card overlays previewing the product's collaborative context before sign-in.",
      "Restrained slate-blue accent and crisp input states built for effortless front-end implementation.",
    ],
    deliverables: ["Responsive UI Design", "Auth & Onboarding Flow", "Multi-Device Specs"],
    tools: ["Figma", "Responsive Design", "UI Components"],
    palette: [
      { name: "Focus Blue", hex: "#2B59C3", role: "Primary sign-in CTA" },
      { name: "Slate Ink", hex: "#1E293B", role: "Headings & inputs" },
      { name: "Cool Mist", hex: "#EEF2F7", role: "Secondary frames", darkText: true },
      { name: "Pure White", hex: "#FFFFFF", role: "Form surface", darkText: true },
    ],
    note: "Shown with anonymized placeholder wordmark.",
    links: [
      {
        label: "Explore Dribbble",
        href: "https://dribbble.com/devangtank",
        primary: true,
      },
    ],
  },
  {
    id: "medina-basketball",
    index: "07",
    title: "Medina Basketball",
    subtitle: "CourtRise — Training & Academy Website",
    category: "Web Design",
    domain: "Sports & Coaching",
    duration: "5 weeks",
    role: "UI/UX & Web Designer",
    cover: basketballCover,
    coverAlt: "Medina Basketball training academy website presented on a laptop alongside a young basketball player",
    summary:
      "Energetic website UI/UX for a basketball coaching and immersion academy, guiding athletes and parents through programs, clinics, camps, and registration.",
    overview:
      "Designed in Figma over five weeks, the Medina Basketball site balances athletic momentum with clear registration flows. Angled geometric framing in the hero spotlight draws attention straight to the 'Train With Us!' call to action, while the navigation keeps Programs, Our Team, Clinics & Camps, News, and Registration one click away.",
    highlights: [
      "Dynamic diagonal split-hero carousel pairing outdoor court photography with a high-visibility registration CTA.",
      "Founder introduction section ('Meet Medina') highlighting coaching philosophy and program pillars.",
      "Clean, organized Figma file ready for responsive web buildout and stakeholder review.",
    ],
    deliverables: ["Website UI/UX", "Hero & Section System", "Figma Design File", "Visual Mockups"],
    tools: ["Figma", "Photoshop", "Web Design"],
    palette: [
      { name: "Court Coral", hex: "#E06D44", role: "Display accent" },
      { name: "Slate Blue", hex: "#4A6B82", role: "Hero split framing" },
      { name: "Arena Dark", hex: "#181C20", role: "Contrast backdrop" },
      { name: "Pure Chalk", hex: "#FFFFFF", role: "Content surface", darkText: true },
    ],
    links: [
      {
        label: "Open Figma File",
        href: "https://www.figma.com/design/CZ7ai3c3VyjBg8ewibw5kV/Medina-basketball?node-id=1-89&p=f&t=l9VHS30nh50WqUyf-0",
        primary: true,
      },
    ],
  },
  {
    id: "healthiq",
    index: "08",
    title: "HealthIQ",
    subtitle: "Clinical Compounding & Fulfillment Website",
    category: "Web Design",
    domain: "Healthcare · B2B",
    role: "UI/UX & Web Designer",
    cover: healthiqCover,
    coverAlt: "HealthIQ clinical compounding and fulfillment website displayed on a desktop monitor against a deep navy backdrop",
    summary:
      "Clean, trust-first B2B landing page for a clinical-grade compounding and fulfillment partner, built to guide healthcare providers straight into onboarding.",
    overview:
      "Designed for medical providers evaluating a compounding and fulfillment partner. The interface keeps the canvas intentionally bright and uncluttered — pairing a crisp centered headline and single 'Request Partnership' call to action with pill-framed laboratory and vial imagery, plus a floating top bar featuring a dedicated 'New Provider' shortcut.",
    highlights: [
      "Minimal floating header keeping navigation strictly focused on Home, Contact Us, and New Provider onboarding.",
      "High-clarity centered hero hierarchy leading directly to the 'Request Partnership' conversion action.",
      "Balanced three-column vertical capsule showcase combining clinical lab photography with product vial visuals.",
    ],
    deliverables: ["Landing Page UI", "Visual Direction", "Hero Composition", "Desktop Presentation"],
    tools: ["Figma", "Photoshop", "Web Design"],
    palette: [
      { name: "Provider Indigo", hex: "#4338CA", role: "Primary CTAs" },
      { name: "Clinical Blue", hex: "#3B82F6", role: "Active nav & accents" },
      { name: "Deep Navy", hex: "#0B1628", role: "Showcase contrast" },
      { name: "Sterile White", hex: "#F9FAFC", role: "Page canvas", darkText: true },
    ],
    links: [
      {
        label: "View on Behance",
        href: "https://www.behance.net/devang-tank",
        primary: true,
      },
    ],
  },
];

export const EXPERTISE_ITEMS = [
  {
    num: "01.",
    title: "SaaS & dashboards",
    description:
      "I turn complex SaaS, healthcare, and CRM workflows into calm, scalable interfaces — cutting cognitive load across dense tables, analytics, and admin panels.",
    tags: ["B2B SaaS", "Healthcare UX", "CRM & Admin"],
  },
  {
    num: "02.",
    title: "Web design",
    description:
      "I design responsive, clarity-first websites and landing pages where visual hierarchy and intuitive structure guide visitors effortlessly toward action.",
    tags: ["Landing Pages", "Corporate Web", "WordPress"],
  },
  {
    num: "03.",
    title: "Mobile & app UI",
    description:
      "I craft focused web and mobile app experiences — grounded in user personas, wireframes, and interactive prototypes built around how people actually work.",
    tags: ["UX Research", "User Flows", "Prototyping"],
  },
  {
    num: "04.",
    title: "Design systems & code",
    description:
      "I build reusable Figma component libraries and back them with clean HTML5, CSS3, SASS, and Bootstrap 5 — bridging design intent and developer handoff.",
    tags: ["Figma Systems", "HTML5 / CSS3", "Bootstrap 5"],
  },
  {
    num: "05.",
    title: "AI-augmented design",
    description:
      "I integrate AI across research, ideation, and prototyping to move faster from concept to working UI — while keeping human empathy, trust, and craft at the center.",
    tags: ["Claude & ChatGPT", "Rapid Prototyping", "Agentic UX"],
  },
];

export const CORE_SKILLS = [
  "UI/UX Design",
  "Product Design",
  "SaaS & B2B UX",
  "Dashboard Design",
  "Data Visualization",
  "Healthcare UX",
  "CRM & Admin Panels",
  "Design Systems",
  "Component Libraries",
  "UX Research",
  "User Flows",
  "Wireframing",
  "Interactive Prototyping",
  "Responsive Web Design",
  "Mobile App UI",
  "Visual & Graphic Design",
  "HTML Email Templates",
  "Developer Handoff",
];

export const ABOUT_GALLERY = [
  {
    src: devangPortrait,
    alt: "Devang Tank studio portrait in black and white",
    caption: "Devang Tank · Vadodara",
    position: "object-top",
  },
  {
    src: healthcareCover,
    alt: "Healthcare SaaS dashboard displayed on a studio monitor",
    caption: "SaaS & Dashboards",
    position: "object-center",
  },
  {
    src: devangCasual,
    alt: "Devang Tank casual portrait in an olive jacket",
    caption: "Off-screen · Gujarat",
    position: "object-top",
  },
  {
    src: roboticsCover,
    alt: "Robotics and industrial automation website displayed on a laptop",
    caption: "Web & Visual Craft",
    position: "object-center",
  },
];

export const LAB_ITEMS: LabItem[] = [
  {
    name: "Camex — Machinery & Robotics",
    description: "Interactive website prototype for an industrial automation and robotics brand.",
    kind: "Figma Prototype",
    stack: "Figma · Web UI",
    links: [
      {
        label: "Prototype",
        href: "https://www.figma.com/proto/zchvIfWjsoqGfj8b6q3saW/camex?node-id=45-2566&t=m8KBQOMGXIY3GEgG-0&scaling=scale-down-width&content-scaling=fixed&page-id=1%253A2&starting-point-node-id=45%253A2566&show-proto-sidebar=1",
      },
    ],
  },
  {
    name: "Zanuzzi",
    description: "Creative agency website UI/UX design and clickable desktop prototype.",
    kind: "Figma Prototype",
    stack: "Figma · Agency Web",
    links: [
      {
        label: "Prototype",
        href: "https://www.figma.com/proto/iGZbZj99EeAUHxcddSgbtd/zanuzzi?node-id=8-63&t=ALtB694fhPkX36nY-0&scaling=scale-down-width&content-scaling=fixed&page-id=1%253A3&starting-point-node-id=8%253A63&show-proto-sidebar=1",
      },
    ],
  },
  {
    name: "Pet Perk",
    description: "E-commerce storefront UI/UX design system and product browsing layouts.",
    kind: "Figma File",
    stack: "Figma · eCommerce",
    links: [
      {
        label: "Figma",
        href: "https://www.figma.com/design/tTMXUqG2DnMWFC0ebwscPC/Pet-Perk?node-id=4735-17841&p=f&t=MNt7GtWcioa5EcGs-0",
      },
    ],
  },
  {
    name: "Clude",
    description: "Experimental open-source sandbox exploring AI-powered workflows, agents, and UI/UX for AI tools.",
    kind: "Open Source",
    stack: "HTML · CSS · JS · AI APIs",
    links: [{ label: "GitHub", href: "https://github.com/tankdev4/clude" }],
  },
  {
    name: "GSAP Animation Lab",
    description: "Eight browser motion studies: ScrollTrigger, elastic, SVG, custom cursor, navbar, text, and timelines.",
    kind: "Live Lab",
    stack: "GSAP · HTML · CSS",
    links: [
      { label: "Live", href: "https://tankdev4.github.io/gsap_animation/" },
      { label: "GitHub", href: "https://github.com/tankdev4/gsap_animation" },
    ],
  },
  {
    name: "Owl Carousel Patterns",
    description: "Responsive team showcase and client testimonial slider components built for web production.",
    kind: "Live Lab",
    stack: "HTML · CSS · JS",
    links: [
      { label: "Live", href: "https://tankdev4.github.io/owl_carousel/" },
      { label: "GitHub", href: "https://github.com/tankdev4/owl_carousel" },
    ],
  },
];

export const CAPABILITIES = [
  {
    number: "01",
    title: "UI/UX & Product Design",
    lead: "Turning messy requirements into intuitive journeys across web, mobile, and data-heavy SaaS.",
    items: [
      "User research, personas & UX reviews",
      "Wireframing and interactive prototyping",
      "Web and mobile app interface design",
      "Usability testing, interaction & micro-animations",
    ],
  },
  {
    number: "02",
    title: "Web & Visual Design",
    lead: "Responsive websites and marketing experiences built around clarity, hierarchy, and brand consistency.",
    items: [
      "Responsive layouts across every viewport",
      "Landing pages, corporate & WordPress sites",
      "SaaS dashboards and admin panel aesthetics",
      "Visual design, graphics & brand alignment",
    ],
  },
  {
    number: "03",
    title: "Design Systems & Front-End",
    lead: "Bridging design and engineering with scalable components and production-ready markup.",
    items: [
      "Reusable Figma component libraries & patterns",
      "Clear design documentation & dev handoff",
      "HTML5, CSS3, SASS/SCSS & Bootstrap 5",
      "AI-assisted prototyping for faster design-to-dev",
    ],
  },
];

export const LINKEDIN_SERVICES = [
  "UX Research",
  "Interaction Design",
  "Web Design",
  "Visual Design",
  "SaaS Development",
  "Web Development",
  "WordPress Design",
  "Graphic Design",
  "Ad Design",
];

export const EVOLUTION_STEPS = [
  { stage: "01", label: "Graphic & Web Design", tools: "Photoshop · Hand-coded HTML" },
  { stage: "02", label: "UI/UX & Front-End", tools: "Adobe XD · CSS / SASS · Bootstrap" },
  { stage: "03", label: "Systems & SaaS", tools: "Figma · Design Systems · Dashboards" },
  { stage: "04", label: "Product Design + AI", tools: "AI Workflows · Functional Prototypes" },
];

export const DELIVERY_SHIFT = [
  { earlier: "Static design files", now: "Working prototypes" },
  { earlier: "Clickable mockups", now: "Tested interactions" },
  { earlier: "Handoff documents", now: "Faster design → dev" },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Research & Strategy",
    description:
      "Understand the business, target audience, and project goals first. Research and strategic planning shape a clear roadmap before a single high-fidelity screen is drawn.",
    output: "Goals, personas & roadmap",
  },
  {
    step: "02",
    title: "Concept & Ideation",
    description:
      "Explore concepts aligned with user needs and product vision. Early sketches and flows are refined into tangible wireframes that set structure and interaction direction.",
    output: "User flows & wireframes",
  },
  {
    step: "03",
    title: "Feedback & Refinement",
    description:
      "Review iterations closely with founders, stakeholders, and developers — incorporating feedback early so design decisions stay grounded in real constraints.",
    output: "Interactive prototypes & UI",
  },
  {
    step: "04",
    title: "Testing & Optimization",
    description:
      "Check usability, edge cases, and responsiveness across devices. Resolve friction points so users can understand actions and complete tasks with confidence.",
    output: "Validated, responsive states",
  },
  {
    step: "05",
    title: "Launch & Delivery",
    description:
      "Deliver organized Figma systems, documentation, and clean HTML/CSS support where needed — plus ongoing guidance for smooth implementation and maintenance.",
    output: "Design system & dev handoff",
  },
];

export const TOOLKIT = [
  {
    group: "Design & Prototyping",
    items: ["Figma", "FigJam", "Framer", "Adobe XD", "Photoshop", "Illustrator"],
  },
  {
    group: "Front-End & Delivery",
    items: [
      "HTML5",
      "CSS3",
      "SASS / SCSS",
      "Bootstrap 5",
      "Tailwind CSS",
      "JavaScript",
      "GSAP",
      "Responsive Design",
      "VS Code",
      "GitHub",
      "GitLab",
      "React (learning)",
    ],
  },
  {
    group: "AI Workflows",
    items: ["Claude", "ChatGPT", "AI-Assisted Prototyping", "Agentic UX Exploration"],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "kode-creators",
    role: "Product Designer",
    company: "Kode Creators Private Limited",
    companyUrl: "https://in.linkedin.com/company/kodecreators",
    period: "Feb 2026 – Present",
    location: "Vadodara, Gujarat, India",
    current: true,
    summary:
      "Product and UI/UX design for web, mobile, and SaaS applications — translating product requirements into user flows, wireframes, prototypes, and structured interfaces alongside engineering teams.",
    focus: ["Product Design", "SaaS & Web Apps", "Figma", "Design Systems"],
  },
  {
    id: "consumer-sketch",
    role: "UI/UX Designer",
    company: "Consumer Sketch",
    period: "Nov 2024 – Sep 2025",
    duration: "11 mos",
    location: "Vadodara, Gujarat, India",
    summary:
      "Designed user-centered web and mobile interfaces for custom digital products and client engagements, balancing visual clarity, responsive layouts, and smooth developer handoff.",
    focus: ["UI/UX Design", "Web & Mobile", "Prototyping", "Responsive UI"],
  },
  {
    id: "atliq",
    role: "UI/UX Designer & HTML Front-End Developer",
    company: "AtliQ Technologies",
    period: "2021 – 2024",
    duration: "2 yrs 10 mos",
    location: "Vadodara, Gujarat, India",
    recognition: "Outstanding Performer · Q1 2024",
    summary:
      "Combined UI/UX design with hands-on HTML, CSS, and SASS front-end implementation across web and mobile solutions. Collaborated directly with developers to bridge visual intent and technical constraints.",
    focus: ["UI/UX Design", "HTML5 / CSS3 / SASS", "Bootstrap", "Developer Collaboration"],
  },
  {
    id: "brevity",
    role: "Web Designer",
    company: "Brevity Software Solutions Pvt. Ltd.",
    period: "2019 – 2021",
    duration: "2 yrs 7 mos",
    location: "Rajkot, Gujarat, India",
    summary:
      "Crafted responsive website layouts, visual designs, and front-end markup helping client businesses strengthen their digital presence across global markets.",
    focus: ["Web Design", "Responsive Layouts", "HTML / CSS", "Visual Design"],
  },
  {
    id: "mmos",
    role: "Web Designer",
    company: "Make My Online Shop",
    period: "2016 – 2018",
    duration: "2 yrs",
    location: "Rajkot, Gujarat, India",
    summary:
      "Designed online storefronts, landing pages, and web graphics with a focus on clear product presentation and consistent visual branding.",
    focus: ["eCommerce Web", "UI Layouts", "Photoshop", "HTML / CSS"],
  },
  {
    id: "sukhadaam",
    role: "Web Designer",
    company: "Sukhadaam Infotech Pvt. Ltd.",
    period: "2015 – 2016",
    duration: "7 mos",
    location: "Rajkot, Gujarat, India",
    summary:
      "Started my professional design career creating website layouts, PSD-to-HTML conversions, and foundational visual assets for IT service projects.",
    focus: ["Web Design", "PSD to HTML", "Graphic Assets"],
  },
];

export const EDUCATION = {
  degree: "Bachelor of Computer Applications (BCA)",
  institution: "Harivandana College",
  university: "Saurashtra University · Gujarat, India",
  period: "2009 – 2012",
  grade: "First Class",
};

export const CERTIFICATIONS = [
  {
    title: "Outstanding Performer — January to March 2024",
    issuer: "AtliQ Technologies",
    date: "Issued May 2024",
    kind: "Recognition",
  },
  {
    title: "6-Month Web Design Training",
    issuer: "Career Infoway",
    date: "Completed",
    kind: "Training",
  },
];

export const WRITING_POSTS: WritingPost[] = [
  {
    id: "user-personas",
    date: "Dec 15, 2026",
    topic: "UX Research",
    title: "Why user personas are important in website design",
    excerpt:
      "A beautiful website isn’t necessarily a successful one. The real question is whether you’re designing for the people who will actually use it.",
    paragraphs: [
      "A beautiful website isn’t necessarily a successful one. The real question is whether you’re designing for the people who will actually use it — that’s where personas help.",
    ],
    bullets: [
      "Understand your users — know their goals, behaviours, and expectations.",
      "Make better design decisions — build layouts and features on real user needs.",
      "Improve user experience — keep it simple, intuitive, and easy to navigate.",
      "Increase engagement & conversions — deliver relevant journeys that drive action.",
      "Avoid unnecessary rework — catch expectations early and cut design mistakes.",
    ],
    closing: [],
    url: "https://www.linkedin.com/posts/devang-tank_opentowork-remotejobs-remotework-activity-7538445299225300993-R6_y",
  },
  {
    id: "future-design-skills",
    date: "Nov 23, 2026",
    topic: "Future of Design",
    title: "What skills will shape the future of design?",
    excerpt:
      "AI is changing our tools, but great design still needs a human touch. Four skills matter more than ever.",
    paragraphs: [
      "AI is changing our tools, but great design still needs a human touch. Four skills matter more than ever:",
    ],
    bullets: [
      "Human empathy",
      "Critical thinking",
      "AI collaboration",
      "Creative problem-solving",
    ],
    closing: ["Better tools. Better questions. Better experiences."],
    url: "https://www.linkedin.com/posts/devang-tank_design-uxdesign-ai-activity-7530473211637952512-hyYd",
  },
  {
    id: "before-adding-feature",
    date: "Nov 11, 2026",
    topic: "Product UX",
    title: "Before adding another feature, check the value already there",
    excerpt:
      "Instead of asking “What should we add next?”, ask “Where are users getting stuck?”",
    paragraphs: [
      "Before adding another feature, ask: can users easily find the value already there? Sometimes, a product doesn’t need more features. It needs a better user experience.",
      "Users may struggle to:",
    ],
    bullets: [
      "Find the right actions",
      "Understand product functionality",
      "Complete tasks easily",
      "Recover from errors",
    ],
    closing: [
      "Instead of asking “What should we add next?”, ask “Where are users getting stuck?” A simpler journey and better interactions can create more value than another feature.",
    ],
    url: "https://www.linkedin.com/posts/devang-tank_uiuxdesigner-productdesigner-uxdesign-activity-7526184470962606080-dSxA",
  },
  {
    id: "knowing-what-to-remove",
    date: "Nov 06, 2026",
    topic: "Simplicity",
    title: "Good design is knowing what to remove",
    excerpt:
      "Every addition asks something from the user: more attention, more decisions, and sometimes more effort.",
    paragraphs: [
      "Good design isn’t about adding more. Sometimes, it’s about knowing what to remove.",
      "A new feature can feel like progress — another button, another option, another step. But every addition asks something from the user: more attention, more decisions, and sometimes more effort.",
      "As designers, we often focus on what we can create. It’s just as important to ask:",
    ],
    bullets: [
      "Does this feature solve a real problem?",
      "Is this step necessary?",
      "Can the user make this decision with confidence?",
      "What can we simplify without losing value?",
    ],
    closing: [
      "Simplicity doesn’t mean removing everything. It means making the important things easier to understand and use. The best solution may be the one that helps someone accomplish their goal with the least friction.",
    ],
    url: "https://www.linkedin.com/posts/devang-tank_productdesign-uxdesign-simplicity-activity-7524313946338807808-UlAd",
  },
  {
    id: "ai-gets-it-wrong",
    date: "Nov 05, 2026",
    topic: "AI & Trust",
    title: "Designing what happens when AI gets it wrong",
    excerpt:
      "The next big UX challenge isn’t designing what AI can do. It’s designing what happens when AI gets it wrong.",
    paragraphs: [
      "The next big UX challenge isn’t designing what AI can do. It’s designing what happens when AI gets it wrong.",
      "AI agents are moving beyond answering questions. They can research, make recommendations, and take actions on a user’s behalf. That changes the design problem.",
      "When a user clicks a button, they usually know what they’re asking the product to do. When an AI agent handles multiple steps, users also need to know:",
    ],
    bullets: [
      "What is it doing?",
      "What information is it using?",
      "When will it ask for approval?",
      "How can I correct or undo an action?",
    ],
    closing: [
      "Imagine an AI agent booking a flight. Finding options is helpful. But before it spends your money, you need to see the itinerary, understand the price, and confirm the booking. That approval moment isn’t friction. It’s trust.",
      "The best AI experience won’t always be the most autonomous one. It will be the one people feel confident using.",
    ],
    url: "https://www.linkedin.com/posts/devang-tank_ai-productdesign-uxdesign-activity-7523950904719433730-rxdb",
  },
  {
    id: "broken-experience",
    date: "Nov 04, 2026",
    topic: "Service Design",
    title: "A beautiful interface won’t fix a broken experience",
    excerpt:
      "Great experiences aren’t designed screen by screen. They’re designed as a connected journey.",
    paragraphs: [
      "A product can have polished screens, smooth animations, and a modern design system and still leave users frustrated. Because the experience doesn’t begin or end with the interface.",
      "It includes how someone discovers the product, understands its value, completes a task, gets help, and decides whether to return. That’s why good design requires us to look beyond individual screens:",
    ],
    bullets: [
      "What is the user trying to accomplish?",
      "Where do they lose confidence or get stuck?",
      "Are different touchpoints working together?",
      "What happens when something goes wrong?",
    ],
    closing: [
      "Sometimes the best design solution isn’t a new screen. It’s a clearer process, a simpler decision, or a better conversation between teams.",
    ],
    url: "https://www.linkedin.com/posts/devang-tank_productdesign-uxdesign-servicedesign-activity-7523588869368492032-UYT2",
  },
];
