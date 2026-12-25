/* All project content. Each project gets a card in the grid and a page at
   /projects/<slug>, strongest first within its group.
   - Company work uses neutral project names.
   - Freelance work can use real names.
   - shots: files in /public. The first is the cover; phones also use the second.
     Leave empty for confidential projects.
   - highlight: the main number, shown on the project page, and on the card when
     there are no shots. */
export type Shot = { src: string; alt: string };

export type Project = {
  slug: string;
  group: "company" | "freelance";
  name: string;
  type: string;
  line: string;
  role: string;
  tools: string[];
  device: "phone" | "laptop";
  tint: string; // card and banner background
  tone: string; // strong colour used in the placeholder screens
  highlight: { value: string; label: string };
  shots: Shot[];
  live?: string;
  seo: { title: string; description: string };
  story: { problem: string; uses: string[]; built: string[]; result: string };
  related: string[]; // slugs
};

/** The part of a project the home page cards need. */
export type ProjectCard = Pick<
  Project,
  "slug" | "group" | "name" | "type" | "line" | "tools" | "device" | "tint" | "tone" | "highlight" | "shots"
>;

export const PROJECTS: Project[] = [
  /* ---------- company work ---------- */
  {
    slug: "hr-payroll-system",
    group: "company",
    name: "HR and payroll system",
    type: "Web and mobile, Saudi Arabia",
    line: "Attendance, payroll and staff records for a security company.",
    role: "Built the employee, attendance and payroll screens, and led mobile development",
    tools: ["Angular", "Ionic", "Capacitor", "TypeScript"],
    device: "laptop",
    tint: "#dbe7f6",
    tone: "#2f6fbd",
    highlight: { value: "1,000+", label: "employees" },
    shots: [],
    seo: {
      title: "HR and Payroll System with Angular and Ionic",
      description:
        "HR, attendance and payroll system for a Saudi security company, built with Angular and Ionic. Supports 1,000+ employees in Arabic and English.",
    },
    story: {
      problem:
        "A security company in Saudi Arabia had more than 1,000 employees working at different sites. Attendance was kept on paper sheets, and simple questions about staff took a lot of time to answer.",
      uses: [
        "Supervisors mark attendance at the site, for one person or the whole team.",
        "Employees check their salary slips, request leave and update their details on the phone.",
        "The office manages staff records, contracts, vehicles and other company assets.",
        "Payroll staff handle monthly runs, bonuses, deductions, loans and final settlements.",
        "Customers can see their contracts and invoices, and send a complaint.",
      ],
      built: [
        "The employee and attendance sections of the web system.",
        "13 payroll screens, including final settlement for people who leave.",
        "One mobile app for four groups: supervisors, employees, customers and the public.",
        "Attendance photos stamped with the date, time and the ID of the person who took them.",
        "Full Arabic and English versions, with right-to-left layout and Hijri dates.",
        "One search tool that works the same way on about 120 list screens.",
      ],
      result:
        "The system supports 1,000+ employee records and cut the time spent on manual inquiries by 90%. Attendance now comes straight from the site instead of a paper sheet.",
    },
    related: ["workforce-attendance-platform", "manufacturing-erp-system", "canteen-pos-system"],
  },
  {
    slug: "canteen-pos-system",
    group: "company",
    name: "Canteen POS",
    type: "Web app",
    line: "Cashless meals for company canteens, paid from an employee wallet.",
    role: "Led development and built the counter screen, receipt printing and reports",
    tools: ["Angular", "TypeScript", "PrimeNG", "RxJS"],
    device: "laptop",
    tint: "#fbe3d3",
    tone: "#d9702b",
    highlight: { value: "10,000+", label: "transactions a day" },
    shots: [],
    seo: {
      title: "Canteen POS System with Angular",
      description:
        "A cashless canteen POS with employee wallets, barcode lookup and receipt printing, built with Angular. Handles 10,000+ transactions a day.",
    },
    story: {
      problem:
        "Employees paid for canteen meals with cash or paper slips. That is slow when a whole shift arrives for lunch, and it is hard to check at the end of the month.",
      uses: [
        "The cashier scans or types an employee ID and sees the wallet balance.",
        "They add the meal, and the amount is taken from the employee's wallet.",
        "A receipt prints at the counter. Free meals have their own receipt with no prices.",
        "The office tops up wallets, creates vouchers and manages menus and stock.",
        "Managers check sales, wallets, free meals and stock in the reports.",
      ],
      built: [
        "The touch screen used at the counter, made to work quickly with a barcode scanner.",
        "Receipt printing for 80 mm thermal printers, without a paid printing library.",
        "Reprinted receipts marked as duplicates, so nobody can claim the same meal twice.",
        "10 report screens with PDF, print and Excel export.",
        "Employee import from Excel for several client companies.",
        "Protection against saving the same order twice.",
      ],
      result:
        "The system handles 10,000+ transactions a day and cut manual distribution time by 80%. Every meal is linked to an employee, so the monthly numbers are easy to check.",
    },
    related: ["woc-pos-eyewear-shop-system", "food-quality-control-system", "manufacturing-erp-system"],
  },
  {
    slug: "food-quality-control-system",
    group: "company",
    name: "Food quality control",
    type: "Business system",
    line: "Digital quality checks for a food manufacturer, instead of paper.",
    role: "Led a team of 4 and designed the workflows, forms and reports",
    tools: [],
    device: "laptop",
    tint: "#e2efd3",
    tone: "#5f9a2f",
    highlight: { value: "80%", label: "less time on reports" },
    shots: [],
    seo: {
      title: "Quality Control System for Food Manufacturing",
      description:
        "A quality control system that replaced paper checks at a food manufacturer. 10,000+ records a day and 80% less reporting time. Led a team of 4.",
    },
    story: {
      problem:
        "A food manufacturer recorded its quality checks on paper. Someone then had to collect the sheets and put the numbers together before anyone could read a report.",
      uses: [
        "Staff fill in quality checks on a screen instead of a paper sheet.",
        "Each check follows the steps set for that process.",
        "All records go to one central place.",
        "Managers open a report without waiting for someone to prepare it.",
      ],
      built: [
        "Workflows that move each check through the right steps.",
        "Forms that can change when the checks change.",
        "Reports made directly from the daily records.",
        "I also planned the work and led a team of 4 developers.",
      ],
      result:
        "The system processes 10,000+ records a day. Reports take 80% less time to prepare, and paper use went down by 90%.",
    },
    related: ["manufacturing-erp-system", "machine-monitoring-app", "canteen-pos-system"],
  },
  {
    slug: "manufacturing-erp-system",
    group: "company",
    name: "Manufacturing ERP",
    type: "Web app",
    line: "HR, stock, production and finance for a packaging manufacturer.",
    role: "Built the HR and payroll modules, and the form and menu systems shared by the whole ERP",
    tools: ["Angular", "NgRx", "RxJS", "Tailwind CSS"],
    device: "laptop",
    tint: "#e6e1f5",
    tone: "#6b4fc0",
    highlight: { value: "31", label: "business modules" },
    shots: [],
    seo: {
      title: "Manufacturing ERP System with Angular",
      description:
        "An Angular ERP for a packaging manufacturer with 31 modules: HR, payroll, stock, production and finance. Cut paper-based work by 80%.",
    },
    story: {
      problem:
        "A packaging manufacturer ran HR, purchasing, warehouses, production and accounts through a lot of paper. Each department had its own records, and small policy changes needed a developer.",
      uses: [
        "HR manages employees, attendance, shifts, leave and payroll.",
        "The purchasing team handles suppliers, orders and inspections.",
        "Warehouse staff follow stock across several warehouses.",
        "Each production job moves through 10 stages, from pre-press to dispatch.",
        "Managers change rules such as overtime and late arrival from a settings screen.",
      ],
      built: [
        "HR and payroll modules, including shifts, advance salary, bonuses and deductions.",
        "A form builder, so new screens can be set up without writing each one by hand.",
        "A menu that only shows people the pages they are allowed to use.",
        "Settings for 8 groups of business rules that used to need a code change.",
        "Translations for 16 languages and regions.",
        "I also reviewed the team's work and brought it together for each release.",
      ],
      result:
        "One ERP now covers 31 business modules. It cut paper-based work by 80% and made stock easier to manage across several warehouses.",
    },
    related: ["hr-payroll-system", "food-quality-control-system", "canteen-pos-system"],
  },
  {
    slug: "ai-training-platform",
    group: "company",
    name: "AI training platform",
    type: "Web app, Ireland",
    line: "Turns training videos into courses and quizzes, for many companies.",
    role: "Full stack developer for multi-company support, access control and the German version",
    tools: ["React", "FastAPI", "PostgreSQL", "Docker"],
    device: "laptop",
    tint: "#d6ecec",
    tone: "#1f8a8a",
    highlight: { value: "2", label: "languages, many companies" },
    shots: [],
    seo: {
      title: "AI Training Platform with React and FastAPI",
      description:
        "An AI employee training platform for an Irish client, extended with React, FastAPI and PostgreSQL to serve many companies in English and German.",
    },
    story: {
      problem:
        "An Irish engineering company had a platform that uses AI to turn training videos into courses and quizzes. It worked for one company in one language. They wanted to offer it to other companies too.",
      uses: [
        "An admin uploads a training video, and AI prepares the sections and questions.",
        "The admin checks the content and assigns the course to employees.",
        "Employees watch the video and take the quiz in English or German.",
        "Managers see who has finished and who needs help.",
        "Each company sees only its own people, courses and results.",
      ],
      built: [
        "Separate, protected data for each company, added without losing any existing data.",
        "Roles and permissions checked on the server for every request.",
        "A video player that stops people from skipping ahead.",
        "Progress saving, so employees continue from where they stopped.",
        "Course management, employee profiles and a faster dashboard.",
        "A full German version of every screen.",
      ],
      result:
        "A product made for one company became a platform that can serve many. New companies can be added without a separate copy of the system.",
    },
    related: ["medicask-ai-medicine-assistant", "field-service-management-platform", "clinicms-eye-clinic-management-system"],
  },
  {
    slug: "field-service-management-platform",
    group: "company",
    name: "Field service platform",
    type: "Web, mobile and API",
    line: "Field visits, spare parts and certificates for safety equipment teams.",
    role: "Full stack developer, and main developer of the field engineer app",
    tools: ["Angular", "React Native", "NestJS", "PostgreSQL"],
    device: "phone",
    tint: "#f6e6c9",
    tone: "#c98a1b",
    highlight: { value: "3", label: "platforms: web, mobile and API" },
    shots: [],
    seo: {
      title: "Field Service Management Platform with NestJS",
      description:
        "A field service platform with an Angular web app, a React Native engineer app and a NestJS API. Secure Microsoft sign-in, roles and encryption.",
    },
    story: {
      problem:
        "Companies that service gas detection equipment have a lot to follow: visits, parts, safety documents and certificates. When this is split between separate systems and handwritten sheets, details get lost.",
      uses: [
        "Engineers see their visits and record the work on each device.",
        "They sign safety documents and collect the customer's signature on the phone.",
        "They check the stock in their van and request parts.",
        "The office reviews the work and prepares certificates.",
        "Problems are recorded and cannot be closed until the cause and fix are written down.",
      ],
      built: [
        "Most of the field engineer app, which has 43 screens.",
        "Most of 7 office modules, including parts, tickets, reviews and certificates.",
        "Sign-in with Microsoft company accounts on web and mobile.",
        "Roles and permissions, with exceptions for individual users.",
        "Encryption for sensitive information in the database.",
        "Push notifications and email templates.",
      ],
      result:
        "Engineers and office staff work in one product across web and mobile, with the same sign-in and the same access rules everywhere.",
    },
    related: ["machine-monitoring-app", "ai-training-platform", "workforce-attendance-platform"],
  },
  {
    slug: "workforce-attendance-platform",
    group: "company",
    name: "HR and site attendance",
    type: "Web and mobile, UAE",
    line: "Hiring, visas, contracts and site attendance in English and Arabic.",
    role: "Main front-end and mobile developer",
    tools: ["Angular", "Ionic", "Capacitor", "Tailwind CSS"],
    device: "laptop",
    tint: "#dceadf",
    tone: "#3d8b5a",
    highlight: { value: "5", label: "business areas in one system" },
    shots: [],
    seo: {
      title: "HR and Site Attendance Platform with Angular",
      description:
        "An HR and site attendance platform for a UAE contractor. Angular web app and Ionic mobile app in English and Arabic, with location-stamped attendance.",
    },
    story: {
      problem:
        "A contractor in the UAE sends workers to many customer sites. Hiring, visas, attendance and customer contracts all affect each other, so keeping them in different places causes mistakes.",
      uses: [
        "HR hires people one by one or imports a full list from a spreadsheet.",
        "Site engineers mark attendance for the whole team on a phone.",
        "Staff apply for leave and send complaints from the app.",
        "The office sees which visas and documents will expire soon.",
        "Managers handle customer sites, contracts and changes to them.",
      ],
      built: [
        "The full web front end, covering 5 areas of the business.",
        "The mobile app for site engineers, supervisors and employees.",
        "Spreadsheet import that shows the exact cell with a problem and lets you fix it there.",
        "Attendance records with the location and time of each entry.",
        "Screens for UAE payroll, overtime and end-of-service pay.",
        "Complete English and Arabic versions, with right-to-left layout.",
      ],
      result:
        "People, sites and contracts are handled in one place. A site engineer can mark a full team in one step, and one wrong row no longer stops a whole import.",
    },
    related: ["hr-payroll-system", "field-service-management-platform", "manufacturing-erp-system"],
  },
  {
    slug: "machine-monitoring-app",
    group: "company",
    name: "Machine monitoring app",
    type: "Android app",
    line: "Lets technicians record machine readings without internet.",
    role: "Main developer, built from scratch",
    tools: ["Ionic", "Angular", "Capacitor", "SQLite"],
    device: "phone",
    tint: "#dfe3e8",
    tone: "#4b6076",
    highlight: { value: "90%", label: "less paperwork" },
    shots: [],
    seo: {
      title: "Offline Machine Monitoring App with Ionic",
      description:
        "An offline Android app for plant maintenance, built with Ionic, Angular and SQLite. Records machine readings without internet and cut paperwork by 90%.",
    },
    story: {
      problem:
        "Maintenance technicians walk around a plant and check each machine. Many areas have weak signal, so readings were written on paper and typed in later.",
      uses: [
        "A technician signs in and picks a machine, even with no signal.",
        "They record temperature, airflow, humidity and the condition of the filter.",
        "They can add a comment and a photo.",
        "Everything is saved on the phone first.",
        "When there is a connection, the readings are sent to the central server.",
      ],
      built: [
        "The full app, from the database on the phone to the screens.",
        "Sending in small groups, so a lost connection does not lose any readings.",
        "Sign-in that works offline.",
        "Photo storage that keeps the app fast as records grow.",
        "An admin area with search, filters and activity logs.",
      ],
      result:
        "Technicians can finish their round with no connection at all. Manual paperwork went down by 90%, and readings no longer need to be typed in a second time.",
    },
    related: ["cti-tracker-timber-production-app", "field-service-management-platform", "food-quality-control-system"],
  },
  {
    slug: "social-voting-app",
    group: "company",
    name: "Social voting app",
    type: "Mobile app, Germany",
    line: "A social feed where people vote on photos, videos and questions.",
    role: "Built the main feed and the 1-vs-1 voting format",
    tools: ["Ionic", "Angular", "Capacitor", "Firebase"],
    device: "phone",
    tint: "#fadbe1",
    tone: "#d1466a",
    highlight: { value: "6", label: "ways to vote" },
    shots: [],
    seo: {
      title: "Social Voting App with Ionic and Angular",
      description:
        "A social voting app for a German startup, built with Ionic and Angular. Endless feed, 1-vs-1 voting, live results and social login.",
    },
    story: {
      problem:
        "A German startup wanted people to vote on photos, videos and questions in one endless feed. A feed like this gets slower the longer someone scrolls, so it needed careful work.",
      uses: [
        "People scroll the feed and vote with one tap.",
        "Results appear straight away as percentages.",
        "They can start a 1-vs-1 challenge or create their own poll.",
        "They follow friends, share posts and see rankings.",
        "Notifications open the right post in the app.",
      ],
      built: [
        "The main feed, which keeps only 20 posts loaded however long you scroll.",
        "The 1-vs-1 voting format, from start to finish.",
        "Post layouts for 6 types of voting.",
        "The discovery page with topics and rankings.",
        "A fix for slow result animations across the app.",
        "Screens that closely match the Figma designs.",
      ],
      result:
        "The feed stays light during long sessions, no longer shows the same post twice, and returns people to the place where they left it.",
    },
    related: ["eolume-wellbeing-app", "machine-monitoring-app", "medicask-ai-medicine-assistant"],
  },

  /* ---------- freelance work ---------- */
  {
    slug: "clinicms-eye-clinic-management-system",
    group: "freelance",
    name: "ClinicMS",
    type: "Web app",
    line: "Appointments, eye tests and patient history for an eye clinic.",
    role: "Designed and built the full system",
    tools: ["Next.js", "React", "PostgreSQL", "Prisma"],
    device: "laptop",
    tint: "#e0e3fb",
    tone: "#4338ca",
    highlight: { value: "1,000+", label: "patient records" },
    shots: [
      { src: "/projects/clinicms-overview.webp", alt: "ClinicMS dashboard with patient count, weekly checkups chart and appointments" },
      { src: "/projects/clinicms-checkup.webp", alt: "ClinicMS eye test form with fields for the right and left eye" },
      { src: "/projects/clinicms-history.webp", alt: "ClinicMS patient profile with eye test history" },
      { src: "/projects/clinicms-patient-list.webp", alt: "ClinicMS patient list with search" },
      { src: "/projects/clinicms-add-patient.webp", alt: "ClinicMS form for adding a new patient" },
      { src: "/projects/clinicms-users.webp", alt: "ClinicMS list of staff users" },
    ],
    seo: {
      title: "ClinicMS: Eye Clinic Management System with Next.js",
      description:
        "An eye clinic management system built with Next.js and PostgreSQL. Appointments, eye tests and patient history for 1,000+ patient records.",
    },
    story: {
      problem:
        "A small eye clinic kept patient files and prescription cards on paper. Finding the history of a returning patient took time, and it was hard to compare eye tests between visits.",
      uses: [
        "Reception adds a patient, or finds them by name, phone or ID number.",
        "They book an appointment, and the system stops a second booking on the same day.",
        "The optometrist records the eye test for each eye.",
        "Staff open a patient's profile and see every past visit in order.",
        "The dashboard shows the day's appointments and the week's checkups.",
      ],
      built: [
        "An eye test form with 18 fields per visit, instead of one box for notes.",
        "A patient history page and a search that covers several details.",
        "Appointments that close by themselves when the checkup is saved.",
        "A record of which staff member added or changed each entry.",
        "Secure sign-in for staff.",
      ],
      result:
        "The clinic manages 1,000+ patient records in one place instead of paper files. Reception also has one less step, because saving a checkup closes the appointment.",
    },
    related: ["woc-pos-eyewear-shop-system", "medicask-ai-medicine-assistant", "ai-training-platform"],
  },
  {
    slug: "cti-tracker-timber-production-app",
    group: "freelance",
    name: "CTI Tracker",
    type: "Mobile app",
    line: "Production tracking for a timber mill, across 12 machining stations.",
    role: "Built the mobile app for iOS and Android",
    tools: ["Angular", "Ionic", "Capacitor", "Google Sheets"],
    device: "phone",
    tint: "#d5e9e3",
    tone: "#27a98b",
    highlight: { value: "80%", label: "less manual data entry" },
    shots: [
      { src: "/projects/cti-tracker-splash.webp", alt: "CTI Tracker opening screen with the Custom Timber Industries logo" },
      { src: "/projects/cti-tracker-2.webp", alt: "CTI Tracker first step: sales order, station and operator" },
      { src: "/projects/cti-tracker-1.webp", alt: "CTI Tracker second step: timber type, sizes and pieces per bundle" },
    ],
    seo: {
      title: "CTI Tracker: Timber Production App with Ionic",
      description:
        "A production tracking app for a timber mill, built with Ionic and Angular for iOS and Android. Covers 12 stations and cut manual data entry by 80%.",
    },
    story: {
      problem:
        "Custom Timber Industries needed production numbers from 12 machining stations. Operators worked out timber volumes by hand, and the numbers then had to reach the company's spreadsheets.",
      uses: [
        "The operator picks the sales order, the station and their name.",
        "The form shows only the measurements that station needs.",
        "They enter the timber type, sizes, pieces and bundle number.",
        "The app works out the volume in cubic metres.",
        "The record goes straight into the company's Google Sheets.",
      ],
      built: [
        "One form that changes for all 12 stations, instead of 12 separate forms.",
        "Automatic volume calculation.",
        "Checks on the sales order number before anything is sent.",
        "Station, operator and timber lists the office can change without an app update.",
        "Apps for iOS and Android from one codebase.",
      ],
      result:
        "Manual data entry went down by 80%. Production numbers now go straight from the shop floor to the office.",
    },
    related: ["machine-monitoring-app", "manufacturing-erp-system", "food-quality-control-system"],
  },
  {
    slug: "woc-pos-eyewear-shop-system",
    group: "freelance",
    name: "WOC POS",
    type: "Web app",
    line: "Checkout, prescription orders and stock for an eyewear shop.",
    role: "Designed and built the full system: web app, API, database and printing",
    tools: ["React", "NestJS", "PostgreSQL", "Prisma"],
    device: "laptop",
    tint: "#f3ead0",
    tone: "#b98a1d",
    highlight: { value: "7", label: "reports for the shop owner" },
    shots: [
      { src: "/projects/eyewear-pos-1.webp", alt: "WOC POS home screen with stock summary and shortcuts" },
      { src: "/projects/eyewear-pos-2.webp", alt: "WOC POS reports screen with sales, cash and stock figures" },
      { src: "/projects/eyewear-pos-3.webp", alt: "WOC POS prescription orders screen, from deposit to collection" },
    ],
    seo: {
      title: "WOC POS: Eyewear Shop POS with React and NestJS",
      description:
        "A POS system for an eyewear shop, built with React, NestJS and PostgreSQL. Checkout, prescription orders, stock, cash closing and owner reports.",
    },
    story: {
      problem:
        "An eyewear shop sells in two ways. Some items leave the shop today, but prescription glasses are ordered now and collected later. A normal till only handles the first, so orders and deposits end up in notebooks.",
      uses: [
        "The cashier scans or searches for items and takes cash, bank transfer or mobile wallet.",
        "For glasses, staff save the prescription, frame, lenses, date and deposit.",
        "Each order is followed until it is ready, and the customer pays the rest on collection.",
        "The stock team receives deliveries and counts the shelves.",
        "The owner closes the day and checks sales, profit and stock.",
      ],
      built: [
        "A fast checkout that works from the keyboard, with several sales open at once.",
        "The full prescription order process, from deposit to collection.",
        "Protection against two counters selling the last piece at the same time.",
        "Staff roles made from 23 permissions, with cost prices hidden when needed.",
        "A history behind every stock change, refund and cash movement.",
        "Receipts and labels with a preview on screen.",
      ],
      result:
        "Sales, prescription orders, stock, cash and reports are all in one system, and every change can be traced to a person.",
    },
    related: ["canteen-pos-system", "clinicms-eye-clinic-management-system", "field-service-management-platform"],
  },
  {
    slug: "medicask-ai-medicine-assistant",
    group: "freelance",
    name: "MedicAsk",
    type: "AI mobile app",
    line: "Ask about a medicine by typing a question or taking a photo.",
    role: "Designed and built the full app",
    tools: ["React Native", "Expo", "TypeScript", "OpenRouter"],
    device: "phone",
    tint: "#d3f0f3",
    tone: "#35b9c7",
    highlight: { value: "2", label: "AI models, for text and photos" },
    shots: [
      { src: "/projects/medicask-1.webp", alt: "MedicAsk chat screen with a text box and an Ask By Picture button" },
      { src: "/projects/medicask-2.webp", alt: "MedicAsk opening screen with the medicine pack logo" },
    ],
    seo: {
      title: "MedicAsk: AI Medicine Assistant with React Native",
      description:
        "An AI medicine assistant built with React Native and Expo. Ask a question in plain words, or take a photo of the pack to see what it is for.",
    },
    story: {
      problem:
        "Medicine leaflets are long and hard to read, and it is not always clear what a pack is for. MedicAsk lets people ask in simple words, or just take a photo.",
      uses: [
        "Type a question about a medicine and read the answer.",
        "Take a photo of the pack to see what the medicine is and what it is used for.",
        "Get a clear message when the phone is offline.",
        "Pull down to clear the chat and start again.",
      ],
      built: [
        "Text questions and photo recognition, using two AI models.",
        "A camera screen that sends the photo to the AI without storing it on a server of ours.",
        "Instructions that keep the AI on the topic of medicines.",
        "A chat screen that shows long answers in a readable way.",
      ],
      result:
        "One simple chat for typed questions and photos, on iOS, Android and the web. It gives general information only and does not replace a doctor or pharmacist.",
    },
    related: ["ai-training-platform", "eolume-wellbeing-app", "clinicms-eye-clinic-management-system"],
  },
  {
    slug: "eolume-wellbeing-app",
    group: "freelance",
    name: "Eolume",
    type: "App design and front end",
    line: "A calm wellbeing app with mood check-ins and a tree that grows.",
    role: "Designed the interface and built the front end",
    tools: ["React Native", "Expo", "Reanimated", "Zustand"],
    device: "phone",
    tint: "#f8e4d8",
    tone: "#e2a082",
    highlight: { value: "17", label: "animated screens" },
    shots: [
      { src: "/projects/eolume-1.webp", alt: "Eolume mood check-in screen with a ring of emoji" },
      { src: "/projects/eolume-2.webp", alt: "Eolume Empathy Tree screen at stage 4 of 6" },
      { src: "/projects/eolume-3.webp", alt: "Eolume community feed with short text posts" },
      { src: "/projects/eolume-4.webp", alt: "Eolume companion chat screen design" },
    ],
    seo: {
      title: "Eolume: Wellbeing App Design in React Native",
      description:
        "App design and front end for Eolume, a calm wellbeing app in React Native and Expo. 17 animated screens with mood check-ins and a growing tree.",
    },
    story: {
      problem:
        "Many wellbeing apps feel like homework, with streaks to keep and scores to beat. Eolume tries something softer: a quiet place to notice how you feel, without any pressure.",
      uses: [
        "Pick a mood with one tap from a ring of animated emoji.",
        "Watch a tree grow as the check-ins add up. Missed days are never punished.",
        "Move between the diary, community feed, events and exercises.",
        "The chat screen shows how a conversation with the companion would look, using sample replies.",
      ],
      built: [
        "17 screens from a long written plan, covering all 5 main parts of the app.",
        "The Empathy Tree, an animated drawing with 6 stages.",
        "A 4-step welcome flow that checks each answer.",
        "A soft pastel design with its own colours, fonts and components.",
        "Smooth animations on iOS, Android and the web.",
      ],
      result:
        "A long written plan became an app you can open, tap through and feel, with every main screen designed and animated.",
    },
    related: ["social-voting-app", "medicask-ai-medicine-assistant", "field-service-management-platform"],
  },
];

export const PROJECT_CARDS: ProjectCard[] = PROJECTS.map(
  ({ slug, group, name, type, line, tools, device, tint, tone, highlight, shots }) => ({
    slug, group, name, type, line, tools, device, tint, tone, highlight, shots: shots.slice(0, 2),
  }),
);
