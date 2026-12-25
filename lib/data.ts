/* Site copy, except projects (see projects.ts). Edit here to update the site. */

export const RESUME = "/Muhammad-Waris-full-stack-Resume.pdf";

export const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#tech", label: "Tech Stack" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
];

export const HERO = {
  status: "Open to work",
  statusDetail: "Full-time roles and freelance projects",
  name: "Muhammad Waris, Full Stack Developer (Angular and React)",
  headline: [
    { text: "I build software that businesses " },
    { text: "use every day.", className: "accent nowrap" },
  ],
  lead: (years: number) =>
    `I'm Muhammad Waris, a full stack developer with ${years}+ years of experience in Angular and React. I build HR, POS and ERP systems, and mobile apps for iOS and Android.`,
  stats: (years: number) => [
    { value: `${years}+`, label: "Years experience" },
    { value: "10K+", label: "Daily transactions handled" },
    { value: "1,000+", label: "Employees supported" },
  ],
};

/* Tech logos travelling in the hero marquee (slug = simple icons export). */
export const MARQUEE = [
  // Frontend
  { name: "React.js", slug: "siReact" },
  { name: "Next.js", slug: "siNextdotjs" },
  { name: "Angular", slug: "siAngular" },
  { name: "TailwindCSS", slug: "siTailwindcss" },
  { name: "Shadcn", slug: "siShadcnui" },
  { name: "Material UI", slug: "siMui" },
  { name: "Bootstrap", slug: "siBootstrap" },
  { name: "Redux Toolkit", slug: "siRedux" },
  { name: "Zustand", slug: "siZustand" },
  { name: "React Query", slug: "siReactquery" },
  { name: "HTML", slug: "siHtml5" },

  // Backend
  { name: "Node.js", slug: "siNodedotjs" },
  { name: "Express.js", slug: "siExpress" },
  { name: "Prisma", slug: "siPrisma" },
  { name: "Nest.js", slug: "siNestjs" },

  // Mobile
  { name: "React Native", slug: "siReact" },
  { name: "Expo", slug: "siExpo" },
  { name: "Ionic", slug: "siIonic" },

  // Database
  { name: "PostgreSQL", slug: "siPostgresql" },
  { name: "MySQL", slug: "siMysql" },
  { name: "SQLite", slug: "siSqlite" },
  { name: "MongoDB", slug: "siMongodb" },
  { name: "Firebase", slug: "siFirebase" },
  { name: "Supabase", slug: "siSupabase" },
  { name: "Prisma Postgres", slug: "siPrisma" },
  { name: "NeonDB", slug: "siNeon" },

  // DevOps & Tools
  { name: "Docker", slug: "siDocker" },
  { name: "Git", slug: "siGit" },
  { name: "Vercel", slug: "siVercel" },
  { name: "Render", slug: "siRender" },

  // Others
  { name: "JavaScript", slug: "siJavascript" },
  { name: "TypeScript", slug: "siTypescript" },
  { name: "Google APIs", slug: "siGoogle" },
  { name: "AI Integration", slug: "siOpenai" },
  { name: "Socket.io", slug: "siSocketdotio" },
  { name: "JWT", slug: "siJsonwebtokens" },
];

export const ABOUT = {
  title: "I turn paperwork into working software.",
  intro:
    "I've worked on 19+ projects for companies in Saudi Arabia, the UAE, Germany, Ireland and Pakistan. I use Angular for large business systems, and React, Next.js and React Native for web and mobile products. I've led development teams and built core parts of systems that support 1,000+ employees and 10,000+ daily transactions.",
  projects: { title: "Projects so far", value: "19+", note: "Web, mobile and AI products" },
  clients: { title: "International clients", value: "4 countries", note: "Saudi Arabia, UAE, Germany and Ireland" },
  education: {
    title: "BSc Software Engineering",
    value: "3.56 GPA",
    note: "University of Gujrat, 3rd in final semester",
  },
  /* Taken from EXPERIENCE below and projects.ts. */
  industries: [
    {
      name: "Security",
      built: "HR system for a Saudi security company: attendance, duty planning, payroll and site locations for 1,000+ employees.",
    },
    {
      name: "Canteens",
      built: "Cashless POS for company canteens, with employee wallets, barcode lookup and printed receipts. It handles 10,000+ transactions a day.",
    },
    {
      name: "Food",
      built: "Quality control system for a food manufacturer. It processes 10,000+ records a day and cut reporting time by 80%.",
    },
    {
      name: "Packaging",
      built: "ERP for a packaging manufacturer, covering HR, stock, warehouses, production, quality control and finance.",
    },
    {
      name: "Healthcare",
      built: "Clinic system for an eye clinic with 1,000+ patient records, and an AI assistant that recognises medicines from photos.",
    },
    {
      name: "Timber",
      built: "Production tracking app for iOS and Android. It covers 12 machining stations and cut manual data entry by 80%.",
    },
  ],
};

/* What clients can hire me for. `project` is a slug from projects.ts. */
export const SERVICES = [
  {
    title: "Business systems",
    text: "HR, POS, ERP, stock and reporting tools that replace paper and spreadsheets.",
    project: "canteen-pos-system",
    link: "See the canteen POS",
  },
  {
    title: "Mobile apps",
    text: "Apps for iOS and Android, for your staff or your customers. They can work without internet too.",
    project: "machine-monitoring-app",
    link: "See the offline app",
  },
  {
    title: "Existing products",
    text: "Already have a product? I can add new features, more languages or support for multiple companies.",
    project: "ai-training-platform",
    link: "See the training platform",
  },
  {
    title: "AI features",
    text: "Chat and photo recognition inside your app, so people get answers faster.",
    project: "medicask-ai-medicine-assistant",
    link: "See MedicAsk",
  },
];

/* `count` is the number of projects built with the tool.
   Company projects are described by type, never by client name. */
export type Tech = { name: string; slug?: string; count?: number; how: string; examples: string[] };
export type TechTab = { id: string; title: string; blurb: string; items: Tech[] };

export const TECH_TABS: TechTab[] = [
  {
    id: "web",
    title: "Web",
    blurb: "Angular for large business systems, React and Next.js for fast web products.",
    items: [
      { name: "Angular", slug: "siAngular", count: 11, how: "Large business systems such as HR, ERP and POS, from version 14 to 22.", examples: ["Manufacturing ERP", "HR and payroll system", "Canteen POS"] },
      { name: "React", slug: "siReact", count: 4, how: "Full web products, from staff training to clinic records and shop checkout.", examples: ["AI training platform", "WOC POS", "ClinicMS"] },
      { name: "Next.js", slug: "siNextdotjs", count: 2, how: "Full stack web apps that load fast and are easy to find on Google.", examples: ["ClinicMS", "This website"] },
      { name: "TypeScript", slug: "siTypescript", count: 15, how: "My default language across web, mobile and backend.", examples: ["Manufacturing ERP", "Field service platform", "WOC POS"] },
      { name: "Tailwind CSS", slug: "siTailwindcss", count: 9, how: "Consistent, responsive interfaces that are quick to change.", examples: ["Manufacturing ERP", "AI training platform", "ClinicMS"] },
      { name: "RxJS", slug: "siReactivex", count: 10, how: "Live data and state in large Angular and Ionic apps.", examples: ["Manufacturing ERP", "HR and payroll system", "Machine monitoring app"] },
    ],
  },
  {
    id: "mobile",
    title: "Mobile",
    blurb: "Apps for field teams and customers, from one codebase.",
    items: [
      { name: "Ionic", slug: "siIonic", count: 5, how: "iOS and Android apps built with Angular.", examples: ["HR mobile app", "CTI Tracker", "Social voting app"] },
      { name: "Capacitor", slug: "siCapacitor", count: 5, how: "Camera, location, storage and other native phone features.", examples: ["HR mobile app", "Machine monitoring app", "CTI Tracker"] },
      { name: "React Native", slug: "siReact", count: 3, how: "iOS and Android apps built with React.", examples: ["Field service app", "MedicAsk", "Eolume"] },
      { name: "Expo", slug: "siExpo", count: 3, how: "Building, testing and packaging React Native apps.", examples: ["Field service app", "MedicAsk", "Eolume"] },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    blurb: "APIs with secure sign-in, roles and business rules.",
    items: [
      { name: "NestJS", slug: "siNestjs", count: 2, how: "Structured APIs with roles, permissions and validation.", examples: ["Field service platform", "WOC POS"] },
      { name: "Node.js", slug: "siNodedotjs", count: 2, how: "The runtime behind my TypeScript APIs.", examples: ["Field service platform", "WOC POS"] },
      { name: "Python", slug: "siPython", count: 1, how: "Backend work on a multi-company training platform.", examples: ["AI training platform"] },
      { name: "FastAPI", slug: "siFastapi", count: 1, how: "APIs that keep each company's data separate, with access checked on every request.", examples: ["AI training platform"] },
    ],
  },
  {
    id: "data",
    title: "Data & DevOps",
    blurb: "Storing data safely and getting apps online.",
    items: [
      { name: "PostgreSQL", slug: "siPostgresql", count: 4, how: "My main database for business systems.", examples: ["AI training platform", "ClinicMS", "WOC POS"] },
      { name: "Prisma", slug: "siPrisma", count: 3, how: "Typed database access and schema changes.", examples: ["Field service platform", "ClinicMS", "WOC POS"] },
      { name: "Redis", slug: "siRedis", count: 1, how: "Fast permission checks with a database fallback.", examples: ["Field service platform"] },
      { name: "SQLite", slug: "siSqlite", count: 1, how: "On-device storage, so technicians can work with no signal.", examples: ["Machine monitoring app"] },
      { name: "Docker", slug: "siDocker", count: 1, how: "Packaging an app so it runs the same everywhere.", examples: ["AI training platform"] },
      { name: "Vercel", slug: "siVercel", count: 2, how: "Hosting for Next.js apps.", examples: ["ClinicMS", "This website"] },
    ],
  },
  {
    id: "ai",
    title: "AI",
    blurb: "AI features inside products, and AI tools that help me work faster.",
    items: [
      { name: "Claude Code", slug: "siClaude", how: "Helps me build features and understand large codebases faster. I review all the code myself.", examples: ["Features", "Refactoring", "Codebase exploration"] },
      { name: "ChatGPT Codex", slug: "siOpenai", how: "Helps with building, fixing bugs and writing documentation, with the same review.", examples: ["Implementation", "Debugging", "Documentation"] },
      { name: "OpenRouter", slug: "genericRoute", count: 1, how: "Chat and photo recognition using two AI models.", examples: ["MedicAsk"] },
      { name: "Claude API", slug: "siClaude", count: 1, how: "Extended an AI training platform with separate AI keys for each company.", examples: ["AI training platform"] },
    ],
  },
];

export const TECH_ALSO: { name: string; slug: string }[] = [
  { name: "JavaScript", slug: "siJavascript" },
  { name: "NgRx", slug: "siNgrx" },
  { name: "Zustand", slug: "genericLayers" },
  { name: "Redux Toolkit", slug: "siRedux" },
  { name: "React Query", slug: "siReactquery" },
  { name: "shadcn/ui", slug: "siShadcnui" },
  { name: "Material UI", slug: "siMui" },
  { name: "Bootstrap", slug: "siBootstrap" },
  { name: "Express", slug: "siExpress" },
  { name: "Socket.io", slug: "siSocketdotio" },
  { name: "JWT", slug: "siJsonwebtokens" },
  { name: "Firebase", slug: "siFirebase" },
  { name: "Supabase", slug: "siSupabase" },
  { name: "MySQL", slug: "siMysql" },
  { name: "MongoDB", slug: "siMongodb" },
  { name: "NeonDB", slug: "genericDatabase" },
  { name: "Google APIs", slug: "siGoogle" },
  { name: "Git", slug: "siGit" },
  { name: "Render", slug: "siRender" },
];

/* Newest first. Clients are described
   by type and country only. `since` keeps the length of the current job up to date. */
export type Experience = {
  when: string;
  since?: { year: number; month: number };
  length?: string;
  role: string;
  org: string;
  desc?: string;
  work?: { name: string; part: string; value?: string; label: string }[];
  also?: string;
};

export const EXPERIENCE: Experience[] = [
  {
    when: "Oct 2023 – Present",
    since: { year: 2023, month: 10 },
    role: "Full Stack Developer",
    org: "Technoverse · Gujrat, Pakistan",
    desc: "I build web and mobile systems for HR, manufacturing, canteens and training.",
    work: [
      { name: "HR and payroll", part: "Built employee, attendance and payroll screens, and led the mobile app", value: "1,000+", label: "employees supported" },
      { name: "Canteen POS", part: "Led development and built the counter, receipts and reports", value: "10,000+", label: "transactions a day" },
      { name: "Quality control", part: "Led a team of 4 for a food manufacturer", value: "80%", label: "less reporting time" },
      { name: "Manufacturing ERP", part: "Built HR, payroll and the form system used across the ERP", value: "80%", label: "less paper-based work" },
    ],
    also: "Also worked on: AI training platform (Ireland), field service platform, HR and site attendance (UAE), social voting app (Germany) and an offline machine monitoring app.",
  },
  {
    when: "Jan 2023 – Present",
    since: { year: 2023, month: 1 },
    role: "Freelance Developer",
    org: "Web and mobile projects",
    work: [
      { name: "ClinicMS", part: "Appointments, eye tests and history for an eye clinic", value: "1,000+", label: "patient records" },
      { name: "CTI Tracker", part: "Production tracking for a timber mill, on iOS and Android", value: "80%", label: "less manual data entry" },
      { name: "WOC POS", part: "Checkout, prescription orders and stock for an eyewear shop", label: "Full stack web app" },
      { name: "MedicAsk", part: "AI assistant that recognises medicines from a photo", label: "AI mobile app" },
      { name: "Eolume", part: "17 animated screens for a calm wellbeing app", label: "App design and front end" },
    ],
  },
  {
    when: "Jul 2023 – Sept 2023",
    length: "3 months",
    role: "Software Engineering Intern",
    org: "Technoverse · Gujrat, Pakistan",
    desc: "Worked with the design and backend teams on web screens and APIs, and was offered a full-time job at the end.",
  },
  {
    when: "Sept 2019 – Sept 2023",
    length: "4 years",
    role: "BSc Software Engineering",
    org: "University of Gujrat",
    desc: "Ranked 3rd in the final semester.",
  },
];

export const CONTACT = {
  email: "m.waris390@gmail.com",
  linkedin: "https://linkedin.com/in/mwaris390/",
  github: "https://github.com/mwaris390",
  upWork: "https://www.upwork.com/freelancers/~0151fd748f57b0dea9?viewMode=1",
  title: "Have a role or a project in mind?",
  text: "Send me a short email about what you need. I'm in Pakistan (GMT+5), work remotely, and I'm open to relocation.",
  location: "Gujrat, Pakistan · Remote",
};


