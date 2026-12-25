import {
  BrainCircuit,
  Cloud,
  Code2,
  Globe2,
  Headphones,
  PenTool,
  Search,
  ShieldCheck,
  UsersRound,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/* ---------------------------------------------------------------------------
 * Single source of truth for all public-site copy. Edit here, not in pages.
 * ------------------------------------------------------------------------- */

export type Service = {
  title: string;
  summary: string;
  icon: LucideIcon;
  items: { name: string; description: string }[];
};

export const services: Service[] = [
  {
    title: "Web Development",
    summary: "Fast, polished websites and portals designed to turn attention into action.",
    icon: Globe2,
    items: [
      { name: "Business Websites", description: "Clean company websites that build trust and win customers." },
      { name: "Online Stores", description: "Product catalogues, secure checkout, and payment integrations." },
      { name: "Web Portals", description: "Private login areas for students, staff, clients, and partners." },
      { name: "Website Care", description: "Hosting, domains, speed improvements, security, and ongoing updates." },
    ],
  },
  {
    title: "Software & App Development",
    summary: "Purpose-built software that fits the way your team and customers actually work.",
    icon: Code2,
    items: [
      { name: "Mobile Apps", description: "Reliable experiences for iPhone and Android users." },
      { name: "Custom Business Tools", description: "Internal systems for tasks, operations, and company data." },
      { name: "Subscription Software (SaaS)", description: "Web products built for recurring monthly access." },
      { name: "Old System Upgrades", description: "Modernization, repairs, and performance improvements." },
    ],
  },
  {
    title: "Artificial Intelligence & Data",
    summary: "Practical AI and clear reporting that improve everyday business decisions.",
    icon: BrainCircuit,
    items: [
      { name: "AI Chatbots & Assistants", description: "Smart, always-on answers for customers and teams." },
      { name: "Smart Predictions", description: "Forecast sales, detect fraud, and read scanned documents." },
      { name: "Data Reports", description: "Clear dashboards that reveal daily business performance." },
    ],
  },
  {
    title: "Cloud & IT Infrastructure",
    summary: "Resilient cloud systems that keep your data available, protected, and ready to scale.",
    icon: Cloud,
    items: [
      { name: "Cloud Storage & Setup", description: "Move files and applications to AWS or Google Cloud." },
      { name: "Server Maintenance", description: "Keep critical systems stable, fast, and online." },
      { name: "Data Backups", description: "Automatic protected copies of important company information." },
    ],
  },
  {
    title: "Cybersecurity & Protection",
    summary: "Security controls that protect customers, staff, and valuable company information.",
    icon: ShieldCheck,
    items: [
      { name: "Security Testing", description: "Find and close website and application vulnerabilities." },
      { name: "Account Protection", description: "Strong passwords, two-step verification, and access controls." },
      { name: "Data Safety Compliance", description: "Privacy practices aligned with legal requirements." },
    ],
  },
  {
    title: "Product Design (UI/UX)",
    summary: "Focused digital experiences that feel clear from the very first click.",
    icon: PenTool,
    items: [
      { name: "Visual Layouts", description: "High-fidelity website and application design before development." },
      { name: "User Experience", description: "Simple, intuitive journeys built around real user needs." },
    ],
  },
  {
    title: "Business Automation",
    summary: "Connected tools and workflows that eliminate delays and repetitive paperwork.",
    icon: Workflow,
    items: [
      { name: "ERP & CRM Setup", description: "Implementation and support for HubSpot, Odoo, and similar tools." },
      { name: "Task Automation", description: "Scripts and workflows that handle repetitive operations." },
    ],
  },
  {
    title: "IT Support & Tech Management",
    summary: "Responsive support and clear technology guidance for your entire organization.",
    icon: Headphones,
    items: [
      { name: "Help Desk", description: "Support for computers, routers, printers, and office systems." },
      { name: "Tech Advising", description: "Practical technology selection, roadmaps, and budget planning." },
    ],
  },
  {
    title: "Digital Marketing Tech",
    summary: "The technical foundation your marketing needs to reach and retain more customers.",
    icon: Search,
    items: [
      { name: "Google Search Ranking (SEO)", description: "Technical improvements that help customers find you." },
      { name: "Email & SMS Automation", description: "Timely updates and promotions delivered automatically." },
    ],
  },
  {
    title: "Tech Staff Outsourcing",
    summary: "Skilled people who can strengthen your delivery team without a long hiring cycle.",
    icon: UsersRound,
    items: [
      { name: "Hiring Tech Workers", description: "Ready-to-work developers and designers for your projects." },
      { name: "Quality Testing", description: "Thorough testing to find bugs before customers do." },
    ],
  },
];

export const stats: [string, string][] = [
  ["482+", "projects delivered"],
  ["12", "industries served"],
  ["98%", "clients who stay with us"],
  ["24/7", "support & monitoring"],
];

export const approach: [string, string, string][] = [
  ["01", "Understand", "We learn the business, the users, and the real constraint before proposing a solution."],
  ["02", "Design", "We make the experience visible early so decisions stay clear and changes stay affordable."],
  ["03", "Build", "Our team develops in focused cycles with visible progress and direct communication."],
  ["04", "Improve", "After launch, we monitor, support, and evolve the product as the business grows."],
];

export const values: { title: string; description: string }[] = [
  { title: "Clarity first", description: "Plain language, visible progress, and no surprise invoices. Technology decisions should be understandable by the people paying for them." },
  { title: "Secure by default", description: "Every project ships with the basics done right: encrypted connections, least-privilege access, backups, and monitoring from day one." },
  { title: "Built to last", description: "We choose boring, dependable technology over fashionable technology, so what we hand over keeps working long after launch." },
  { title: "Partner, not vendor", description: "We stay involved after go-live — measuring, maintaining, and improving — because outcomes matter more than deliverables." },
];

export const team: { name: string; role: string; initials: string; bio: string }[] = [
  { name: "Chieke Nwanna-Nzewunwa", role: "Founder & Chief Executive", initials: "CN", bio: "Founded Jojuni after years of watching ambitious Nigerian businesses lose money to software that did not fit. Leads strategy, engineering standards, and client partnerships." },
  { name: "Deborah Nwanna-Nzewunwa", role: "Co-Founder & Chief Operating Officer", initials: "DN", bio: "Runs the operating side of the business: delivery schedules, budgets, contracts, and the internal discipline that lets the team focus on the work." },
  { name: "Bola Nnaji", role: "Lead Engineer", initials: "BN", bio: "Owns architecture and delivery across web, mobile, and cloud. Obsessive about performance budgets and clean handovers." },
  { name: "Kene Ibe", role: "Head of Product Design", initials: "KI", bio: "Turns complicated workflows into interfaces people use without training. Runs research and usability testing on every engagement." },
];

export type CaseStudy = {
  name: string;
  client: string;
  sector: string;
  year: string;
  summary: string;
  outcomes: string[];
  tags: string[];
  /**
   * Optional hero visual. Drop a file into `public/images/work/` and point at it
   * with an absolute public path, e.g. "/images/work/example-project.jpg".
   * Cases without a `media` entry simply render the text-only layout, so the
   * page stays consistent while more visuals are cleared for publication.
   *
   * Aspect ratio is fixed at 16:10 by the renderer; supply larger than
   * 1600x1000 and keep important UI away from the outer edges.
   */
  media?: CaseStudyMedia;
  /** Optional public link to the live product. */
  demoUrl?: string;
};

export type CaseStudyMedia = {
  src: string;
  /** Optional portrait/phone-width variant, served below 640px. Falls back to `src`. */
  mobileSrc?: string;
  /** Describe what the interface shows — read by screen readers and shown as a caption. */
  alt: string;
  /** What kind of surface this is, used for the frame chrome. */
  kind: "browser" | "phone" | "app";
  /** Optional short caption rendered under the visual. */
  caption?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    name: "Rydli Ride Hailing",
    media: {
      src: "/images/work/portfolio/rydli-desktop.png",
      mobileSrc: "/images/work/portfolio/rydli-mobile.png",
      alt: "Rydli sign-in screen where passengers or drivers choose a role and enter a Nigerian phone number",
      kind: "browser",
    },
    client: "Rydli",
    sector: "Mobility & ride hailing",
    year: "2026",
    summary:
      "A ride-hailing web app for Nigerian passengers and drivers. Riders book trips from their phone; drivers register and submit identity documents for review before they can take fares.",
    outcomes: [
      "Phone-number sign-in with one-time codes for passengers and drivers",
      "Separate passenger and driver journeys from one login",
      "Driver KYC review handled through an admin approval queue",
    ],
    tags: ["Ride Hailing", "Web App", "Mobility"],
    demoUrl: "https://rydli-car-hailing-app.vercel.app/login",
  },
  {
    name: "Aviel Karis Services",
    media: {
      src: "/images/work/portfolio/aviel-karis-services-desktop.png",
      mobileSrc: "/images/work/portfolio/aviel-karis-services-mobile.png",
      alt: "Aviel Karis Services website",
      kind: "browser",
    },
    client: "Aviel Karis Services Ltd",
    sector: "Oil & gas, marine & industrial",
    year: "2026",
    summary:
      "The corporate website for a Port Harcourt engineering and supply company serving the Niger Delta: oil and gas services, pipeline fabrication, marine support and industrial equipment, with a request-for-quotation route for clients.",
    outcomes: [
      "Ten core capabilities presented by discipline and filterable",
      "Quotation requests routed straight to the procurement desk",
      "Direct phone and WhatsApp contact on every page",
    ],
    tags: ["Corporate Website", "Lead Generation", "Industrial"],
    demoUrl: "https://www.avielkarisservices.com",
  },
  {
    name: "EDUCARE International",
    media: {
      src: "/images/work/portfolio/educare-desktop.png",
      mobileSrc: "/images/work/portfolio/educare-mobile.png",
      alt: "EDUCARE International website",
      kind: "browser",
    },
    client: "EDUCARE International Daycare & Nursery",
    sector: "Early childhood education",
    year: "2026",
    summary:
      "The website for a Port Harcourt nursery and pre-school with a 39-year history: class levels from toddlers to transition, the hybrid curriculum, a photo gallery, and online application and tour booking.",
    outcomes: [
      "Four class levels and the hybrid curriculum explained clearly",
      "Online admission application and school-tour booking",
      "Gallery of classroom life for parents to browse",
    ],
    tags: ["School Website", "Admissions", "Education"],
    demoUrl: "https://www.educareph.org",
  },
  {
    name: "Radical Clinic Staffing",
    media: {
      src: "/images/work/portfolio/radical-clinic-staffing-desktop.png",
      mobileSrc: "/images/work/portfolio/radical-clinic-staffing-mobile.png",
      alt: "Radical Clinic Staffing website",
      kind: "browser",
    },
    client: "Radical Clinic Staffing",
    sector: "Life sciences recruitment",
    year: "2026",
    summary:
      "A recruitment firm's website for biotech start-ups: four hiring services from retained search to ATS coordination, a published A–Z search process, and a client-facing hiring toolkit.",
    outcomes: [
      "Four hiring services explained with who each one suits",
      "Clear A–Z search process shown step by step",
      "Separate client and candidate routes into the firm",
    ],
    tags: ["Recruitment", "Corporate Website", "Life Sciences"],
    demoUrl: "https://www.radicalclinicstaffing.com",
  },
  {
    name: "Incentive Careers",
    media: {
      src: "/images/work/portfolio/incentive-careers-desktop.png",
      mobileSrc: "/images/work/portfolio/incentive-careers-mobile.png",
      alt: "Incentive Careers website",
      kind: "browser",
    },
    client: "Incentive Careers",
    sector: "Life sciences recruitment",
    year: "2026",
    summary:
      "A specialist recruitment site for pharma, biotech, medical device and consultancy employers, covering six sectors, a four-step search method, and separate pages for employers and candidates.",
    outcomes: [
      "Six life-sciences specialisms presented with their roles",
      "Four-step search methodology set out for employers",
      "Resume submission form for candidates on the home page",
    ],
    tags: ["Recruitment", "Corporate Website", "Life Sciences"],
    demoUrl: "https://incentivecareers.com",
  },
  {
    name: "PG Life Sciences",
    media: {
      src: "/images/work/portfolio/pg-life-sciences-desktop.png",
      mobileSrc: "/images/work/portfolio/pg-life-sciences-mobile.png",
      alt: "PG Life Sciences website",
      kind: "browser",
    },
    client: "PG Life Sciences",
    sector: "Executive search",
    year: "2026",
    summary:
      "An executive search firm's website for science-led organisations, showing sectors from life science research to therapeutics, the consultant team, and a direct enquiry route for leadership hires.",
    outcomes: [
      "Three sector groups mapped across the full value chain",
      "Direct enquiry route to a consultant for leadership roles",
      "Search approach explained for research-led hiring",
    ],
    tags: ["Executive Search", "Corporate Website", "Life Sciences"],
    demoUrl: "https://www.pglifesciences.com",
  },
  {
    name: "UPEC Entrepreneurial Centre",
    media: {
      src: "/images/work/portfolio/upec-desktop.png",
      mobileSrc: "/images/work/portfolio/upec-mobile.png",
      alt: "UPEC Entrepreneurial Centre website",
      kind: "browser",
    },
    client: "University of Port Harcourt Entrepreneurial Centre",
    sector: "Entrepreneurship & education",
    year: "2026",
    summary:
      "The website for the University of Port Harcourt's Entrepreneurial Centre: postgraduate entrepreneurship programmes, incubation and mentorship for student and community ventures, and a news and events feed.",
    outcomes: [
      "Postgraduate programmes and admission routes in one place",
      "Incubation hub for submitting and developing business ideas",
      "News and events feed for students and partners",
    ],
    tags: ["University Website", "Admissions", "Enterprise"],
    demoUrl: "https://www.upecuniport.com.ng",
  },
  {
    name: "OSDA Website",
    media: {
      src: "/images/work/portfolio/osda-worldwide-desktop.png",
      mobileSrc: "/images/work/portfolio/osda-worldwide-mobile.png",
      alt: "OSDA Worldwide website",
      kind: "browser",
    },
    client: "Oghe Social Development Association",
    sector: "Non-profit & community development",
    year: "2026",
    summary:
      "The website for a community association in Oghe, Nigeria working on education, healthcare, enterprise and skills: it sets out the association's vision, mission and four objectives, and carries a news section covering Oghe and the wider region.",
    outcomes: [
      "Vision, mission and four objectives presented in one place",
      "Community news and photo stories published on the home page",
      "Clear contact route for partners, agencies and volunteers",
    ],
    tags: ["Website", "News & Content", "Non-profit"],
    demoUrl: "https://www.osdaworldwide.com",
  },
  {
    name: "Pathway Tutoring Academy",
    media: {
      src: "/images/work/portfolio/pathway-tutoring-desktop.png",
      mobileSrc: "/images/work/portfolio/pathway-tutoring-mobile.png",
      alt: "Pathway Tutoring Academy website",
      kind: "browser",
    },
    client: "Pathway Tutoring Academy",
    sector: "Education & online tuition",
    year: "2026",
    summary:
      "An online tuition and after-school platform for K–12 families in the US and Canada: live academic lessons, homework support, and SAT and ACT preparation, run through separate student, parent and tutor portals that can be installed on a phone like an app.",
    outcomes: [
      "Live classes, materials, assignments and tests in one platform",
      "Separate student, parent and tutor portals with their own tools",
      "Installable on phones as an app, with after-school and weekend slots",
    ],
    tags: ["Web Portal", "PWA Mobile App", "E-learning"],
    demoUrl: "https://www.pathwaytutoringacademy.com",
  },
  {
    name: "Get A Job App",
    media: {
      src: "/images/work/portfolio/get-a-job-desktop.png",
      mobileSrc: "/images/work/portfolio/get-a-job-mobile.png",
      alt: "Get A Job app",
      kind: "app",
    },
    client: "Get A Job",
    sector: "Employment & recruitment",
    year: "2026",
    summary:
      "A job search app built for the Nigerian market: one place to find vacancy listings across the country, apply from a phone without a laptop, and keep track of every application in one dashboard.",
    outcomes: [
      "Nationwide job search in one place instead of scattered listings",
      "Applications tracked in a single dashboard",
      "Built to work on the phones most job seekers actually own",
    ],
    tags: ["Mobile App", "Web Portal", "Search"],
  },
  {
    name: "Jojuni Automation",
    client: "Internal delivery platform",
    sector: "Operations",
    year: "2024",
    summary: "Our own delivery workspace: project boards, client files, and reporting in one place, replacing spreadsheets and chat-thread project management.",
    outcomes: ["Weekly reporting time cut by 70%", "One source of truth across three teams", "Faster client onboarding with checklists built in"],
    tags: ["Business Automation", "Custom Tools", "Data Reports"],
    media: {
      src: "/images/work/workspace-overview.png",
      alt: "The Jojuni workspace overview: assigned task counts, active project progress bars, and a live activity feed.",
      kind: "app",
      caption: "The workspace overview the team opens every morning.",
    },
    // Internal tool — no public URL to link to, so no demoUrl.
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  date: string;
  dateLabel: string;
  excerpt: string;
  body: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "why-ngos-and-schools-get-the-worst-software",
    title: "Why NGOs and schools get the worst software",
    category: "Web",
    date: "2026-12-21",
    dateLabel: "21 Dec 2026",
    excerpt: "Mission-driven organisations are the most loyal clients and the most often left with a system nobody maintains.",
    body: [
      "Schools, foundations, churches, and associations are among the organisations that most need good software — they handle applications, fees, records, and reporting at a scale that spreadsheets were never built for. They are also the most likely to end up with software that quietly stops working.",
      "The pattern is consistent. A well-meaning donation or a discounted build delivers a system with no ongoing budget attached. There is no line item for hosting, no named owner, and no maintenance after launch. Two years later a term-time deadline arrives and the portal is down, because a renewal was missed or a plugin broke.",
      "The fix is structural, not technical. Write hosting and maintenance into the project from the beginning — even at a modest monthly figure — and get it approved as part of the programme budget, not as an afterthought. Name one staff member accountable for the system, and put four review dates in the calendar each year.",
      "We build student portals, application systems, and member databases for institutions across Nigeria, and the ones that survive are never the ones with the biggest launch budget. They are the ones where someone owned the thing on the day after launch.",
    ],
  },
  {
    slug: "fix-the-old-system-or-replace-it",
    title: "Fix the old system or replace it? A decision guide",
    category: "Software",
    date: "2026-12-14",
    dateLabel: "14 Dec 2026",
    excerpt: "Replacing a working system is expensive and risky. Keeping a broken one is worse. Here is how we decide.",
    body: [
      "Every organisation eventually faces a system that works, mostly, but is held together by habits and one person who understands it. The question is whether to repair it or replace it, and the answer is not about how old it looks.",
      "We ask four things. Can a new developer understand the code in a week? Is the vendor still supporting the underlying platform? Is the data clean enough to migrate? And does the system block a business decision you now need — taking payments online, reporting across branches, letting customers self-serve?",
      "If the first two answers are yes and there is no blocked decision, repair wins. Old software that is understood, supported, and adequate is an asset, and replacing it is often an expensive way to stand still. If a decision is blocked, replacement is the only path — patching it just delays the cost.",
      "The dangerous middle is the system everybody depends on and nobody can change. That is where budgets quietly double, because you pay twice: once to keep the old thing alive, and again to work around it. Naming that cost out loud is usually what unblocks the decision.",
    ],
  },
  {
    slug: "three-processes-worth-automating-first",
    title: "The three processes worth automating first",
    category: "Automation",
    date: "2026-12-07",
    dateLabel: "07 Dec 2026",
    excerpt: "Automation pays where the work is repetitive, rule-based, and already written down. Start there, not with the biggest process.",
    body: [
      "When a company asks us to automate their operations, the instinct is usually to attack the largest process. That is almost always the wrong first move. The biggest process is the one nobody has fully described, which means automating it means automating confusion.",
      "The processes that pay back fastest share three properties: they repeat daily or weekly, they follow rules a person could explain in two sentences, and somebody is already doing them by hand in a spreadsheet or an inbox. Quotation generation, invoice chasing, staff timesheets, stock reordering, and weekly client reporting all fit.",
      "A useful test is to write the process on one page and hand it to someone who has never done it. If they can follow it, it can be automated. If you need to sit beside them for a week, the process is not ready — the documentation is the real work, and the software comes after.",
      "The return is rarely dramatic in week one and obvious by month three. We have seen weekly reporting drop from most of a Friday to a scheduled export, and manual order entry disappear entirely. Neither was a clever system. Both were processes that had finally been written down.",
    ],
  },
  {
    slug: "a-five-minute-security-check",
    title: "A five-minute security check any Nigerian business can run today",
    category: "Security",
    date: "2026-11-23",
    dateLabel: "23 Nov 2026",
    excerpt: "No tools, no consultant, no budget. Five checks that catch the mistakes behind most of the incidents we investigate.",
    body: [
      "Most of the security incidents we are called about do not begin with a sophisticated attack. They begin with an admin panel reachable from any browser, a password reused across services, or a staff member who left last quarter and still has access.",
      "Start with your team. Ask everyone to sign in to the business accounts and confirm two-step verification is on. It takes a few minutes per person and closes off the single most common way an organisation is compromised — a password that leaks elsewhere and still works here.",
      "Then look at what is exposed. Type your domain into a search engine and see what turns up. Sign in to your hosting and check whether the admin area is limited to your own staff accounts. Remove anyone who no longer works with you — realistically, every organisation has at least one.",
      "Finally, check that backups exist and that they are somewhere separate from the systems they protect. A backup on the same server as the data is not a backup. These three checks will not make you secure, but they remove the causes of the majority of the incidents small organisations actually experience.",
    ],
  },
  {
    slug: "what-a-business-website-should-cost-in-nigeria",
    title: "What a business website should cost in Nigeria",
    category: "Web",
    date: "2026-11-16",
    dateLabel: "16 Nov 2026",
    excerpt: "Quotes for a business website range from ₦80,000 to ₦8 million. The gap is not quality — it is scope nobody defined.",
    body: [
      "We are often asked why one agency quotes ₦150,000 for a business website and another quotes several million. The honest answer is that they are rarely quoting for the same thing. One is a template with your logo on it; the other is a custom build with a content editor, integrations, and a handover process.",
      "Neither is dishonest, but the difference has to be written down or the project ends badly. A quote that says 'business website' and nothing else is not a price, it is an opening position. Ask for the scope: how many page types, who writes the content, what integrations, who owns the hosting, and what happens after launch.",
      "There is also a cost nobody quotes for: maintenance. A site needs hosting, renewals, security updates, and someone to change the content. Budget a monthly figure from the start, even a small one. A ₦2 million website with no maintenance budget is worth less after two years than a ₦600,000 one that is looked after.",
      "Our advice to any business comparing quotes is to send all the vendors the same one-page brief and ask each to price exactly that. The numbers become comparable immediately, and the ones who cannot answer in writing are telling you something useful.",
    ],
  },
  {
    slug: "one-developer-or-an-outsourced-team",
    title: "One developer or an outsourced team: an honest comparison",
    category: "Talent",
    date: "2026-11-09",
    dateLabel: "09 Nov 2026",
    excerpt: "Both work. They fail in different ways, and the failure usually costs more than the salary saving.",
    body: [
      "Companies building software in Nigeria usually reach a fork: hire a developer on staff, or work with an outsourced team. The instinct is to compare monthly costs. That comparison is misleading, because the two options fail differently and the failures are what you actually pay for.",
      "A single in-house developer gives you context, speed of conversation, and someone who cares about the product because it is theirs. The risk is concentrated: when they take a new job, travel, or fall ill, delivery stops. We have been called in several times to a codebase whose only author had already left.",
      "An outsourced team removes the single point of failure and brings process — code review, testing, documentation, someone else who can pick up the work. What it does not give you is institutional memory for free, so the contract has to insist on it: the repository in your own account, written handover, and no dependency on one named person.",
      "A workable middle is common and worth considering: keep one in-house person who holds product knowledge, and outsource the surrounding capacity. Whatever the shape, protect the exit — your code, your accounts, your documentation, in your name, from day one.",
    ],
  },
  {
    slug: "what-small-businesses-should-use-ai-for",
    title: "What small businesses should actually use AI for",
    category: "AI",
    date: "2026-11-02",
    dateLabel: "02 Nov 2026",
    excerpt: "Ignore the demonstrations. The useful applications are narrow, repetitive, and boring — and they save real hours.",
    body: [
      "Most AI demonstrations show something impressive and impractical. A chatbot that can discuss anything is rarely what a business needs. What a business needs is one narrow task, done consistently, that currently consumes someone's afternoon.",
      "The applications that earn their keep in our client work are unglamorous. Answering the same twenty customer questions at 11pm. Reading scanned invoices and pulling out the amounts. Sorting incoming enquiries by urgency before a human sees them. Flagging orders that look unusual against a year of history.",
      "The thing these share is that a person is already doing them, the answer is checkable, and a mistake is recoverable. That last part matters. We do not put AI in a position where a wrong answer costs money or harms a customer without a human confirming first.",
      "A sensible first project costs a fraction of a custom system and runs for a month as a trial. Measure the hours it actually returns. If it does not survive that test, it was a demonstration, not a tool — and you have spent very little finding out.",
    ],
  },
  {
    slug: "five-questions-before-designing-anything",
    title: "Five questions we ask before designing anything",
    category: "Product",
    date: "2026-10-26",
    dateLabel: "26 Oct 2026",
    excerpt: "Design work goes wrong in the brief, not the mockups. These five questions surface the disagreement early.",
    body: [
      "Almost every design project we have seen fail went wrong before a single screen was drawn. The visuals were fine. What was missing was agreement about who the product is for and what they are trying to finish.",
      "We ask five questions. Who is the person using this, specifically — not 'customers', but a person with a job and a phone and limited patience. What are they doing today instead of using our product? What must they be able to complete, in order of importance? What can they already do on paper or WhatsApp that we must not make harder? And how will we know, in numbers, that this worked?",
      "The third question does the most work. Teams routinely discover they disagree about the primary task — one group assumes the product is for booking, another for paying, and the mockup cannot satisfy both. Better to find that out in a meeting than in week six.",
      "None of this requires a large budget, research department, or a consultant's framework. It requires one hour with the people who know the work, and the discipline to write the answers down where the design and the build can be measured against them.",
    ],
  },
  {
    slug: "why-your-customer-emails-land-in-spam",
    title: "Why your customer emails end up in spam, and the fix that costs nothing",
    category: "Marketing",
    date: "2026-10-19",
    dateLabel: "19 Oct 2026",
    excerpt: "Deliverability is mostly about three DNS records and one habit. Most businesses are missing both.",
    body: [
      "A business sends a promotion to four thousand customers and two hundred receive it. The content was fine. The problem was technical, invisible, and entirely fixable.",
      "Mail providers judge three things before a customer ever sees your message: whether your domain says who is allowed to send on its behalf, whether your sending history looks trustworthy, and whether your recipients actually open what you send. The first is a set of DNS records — SPF, DKIM, and DMARC — that most Nigerian domains are missing entirely.",
      "The records take an afternoon with your hosting provider and cost nothing. The habit takes longer: send to people who asked to hear from you, keep the list clean, and do not buy a list of addresses. A domain that sends to people who never subscribed develops a reputation that is very hard to repair.",
      "If you are already running email and SMS campaigns, check this before you spend another naira on the creative. Reaching the people who wanted to hear from you beats a better subject line every time.",
    ],
  },
  {
    slug: "the-it-support-gap-in-small-businesses",
    title: "The IT support gap quietly costing small businesses money",
    category: "Support",
    date: "2026-10-12",
    dateLabel: "12 Oct 2026",
    excerpt: "Most SMEs do not have an IT problem. They have an unassigned one — everybody's responsibility, therefore nobody's.",
    body: [
      "In a company of twenty people there is usually no IT department. There is someone who is good with computers, and every printer, password reset, and email problem quietly lands on their desk alongside their actual job. This works for a while, then it stops.",
      "The cost is rarely visible in one line item. It shows up as the accountant losing a morning to a laptop that will not connect, a shared drive nobody backs up, a staff member who left and whose email still routes to a full inbox. Each item is small. Together they are a meaningful share of a working week.",
      "Structured support changes the shape of it: a named place to report a problem, a defined response time, someone who knows the network rather than guesses, and a monthly note of what was fixed. It is not expensive at small scale, and it removes the slow drip of unowned problems.",
      "The test is simple. Ask your team who to call when the internet goes down. If the answer varies by person, or is 'whoever is around', the gap is already costing you — you are just not being billed for it in one place.",
    ],
  },
  {
    slug: "when-your-website-goes-down",
    title: "What actually happens when your website goes down",
    category: "Cloud",
    date: "2026-10-05",
    dateLabel: "05 Oct 2026",
    excerpt: "Downtime is rarely a mystery. It is one of four things, and three of them are preventable in a morning.",
    body: [
      "Every down website we are called about has a cause, and in our experience it is almost always one of four: the server ran out of memory, a certificate expired, a domain lapsed because nobody saw the renewal email, or someone deployed a change without testing it.",
      "Only the last of those is a development problem. The other three are ownership problems — nobody was watching something that needed watching. A business can lose a full trading day to a domain that would have cost a few thousand naira to renew.",
      "The fix is unglamorous and takes about a morning. Put monitoring on the site that sends a message to a person, not to an inbox nobody reads. Set domains and certificates to auto-renew and record the payment card where two people can find it. Keep a copy of the last known good version so a bad deploy can be undone in minutes rather than hours.",
      "We set this up as part of hosting and cloud management, and the honest measure of it is boring: the first time something breaks, nobody has to guess who to call. For a retailer that is the difference between a bad afternoon and a lost weekend of orders.",
    ],
  },
  {
    slug: "why-business-websites-fail-in-year-one",
    title: "Why most business websites fail in year one",
    category: "Web",
    date: "2026-09-28",
    dateLabel: "28 Sep 2026",
    excerpt: "It is rarely the design. It is the absence of an owner, a plan, and a reason for customers to return.",
    body: [
      "Most companies launch a website with genuine excitement, then never touch it again. Within a year the contact form routes to an ex-employee's inbox, the pricing page describes an offer that no longer exists, and the security certificate expires on a public holiday.",
      "The pattern is consistent across industries: the website was treated as a one-off purchase instead of an operating asset. A shop needs staff, stock, and cleaning every week; a website needs an owner, content, and maintenance on a similar rhythm.",
      "Our recommendation to every client is unglamorous. Name one person accountable for the site. Put four dates in the calendar each year for content and security reviews. Measure one number that matters — enquiries, orders, bookings — and look at it monthly.",
      "None of this requires a big budget. It requires treating the website as part of the business rather than a brochure that escaped from it.",
    ],
  },
  {
    slug: "keeping-customer-data-safe-in-nigeria",
    title: "Keeping customer data safe: a practical guide for Nigerian businesses",
    category: "Security",
    date: "2026-09-10",
    dateLabel: "10 Sep 2026",
    excerpt: "NDPR obligations in plain language, and the five controls that prevent most breaches we see.",
    body: [
      "The Nigeria Data Protection Regulation expects any organisation handling personal data to collect only what it needs, store it safely, and delete it when it is no longer required. That is the whole obligation in one sentence; the work is in the details.",
      "In practice, most incidents we investigate start with something small: a shared password written in a notebook, an admin panel open to the whole internet, or a spreadsheet of customer phone numbers sitting in a personal Drive account.",
      "Five controls prevent the majority of these: unique passwords with two-step verification on every business account, role-based access so staff see only what their work requires, encrypted connections everywhere, automatic daily backups stored separately, and a written note of what data you hold and why.",
      "None of this is exotic technology. It is discipline, written down, and checked occasionally — which is exactly what a data protection officer is meant to ensure.",
    ],
  },
  {
    slug: "from-spreadsheets-to-a-real-system",
    title: "What we learned moving a client from spreadsheets to a real system",
    category: "Automation",
    date: "2026-08-19",
    dateLabel: "19 Aug 2026",
    excerpt: "The hard part was never the software. It was agreeing what a 'customer' and a 'paid invoice' actually mean.",
    body: [
      "A growing logistics company asked us for 'a system'. What they had was eleven spreadsheets, three of which disagreed about stock, and a WhatsApp group that functioned as the order book.",
      "We spent the first two weeks without writing code, mapping how money and goods actually moved. The breakthrough was a shared definition of five terms — order, dispatch, delivery, invoice, payment — because every spreadsheet had silently used them differently.",
      "The system we built is deliberately boring: one screen per job, statuses anyone can read, and a daily summary email. Adoption took because the new flow removed work instead of adding it.",
      "Our lesson for anyone attempting the same: automate the agreement first, the workflow second, and the reports last. Software amplifies whatever definitions you give it.",
    ],
  },
  {
    slug: "mobile-app-or-web-portal",
    title: "Choosing between a mobile app and a web portal",
    category: "Product",
    date: "2026-07-30",
    dateLabel: "30 Jul 2026",
    excerpt: "Apps win on engagement and offline use. Portals win on reach and cost. Here is how we decide with clients.",
    body: [
      "The question arrives in almost every discovery call: 'should we build an app?' Our honest answer starts with another question — how often will a user need this, and what happens if they cannot reach it?",
      "Mobile apps earn their cost when usage is frequent or the device matters: push notifications for appointments, camera and offline storage for field work, smooth gestures for high-volume tasks. A patient follow-up tool used weekly is a good app candidate.",
      "Web portals earn their keep everywhere else: no install friction, one codebase for every device, instant updates, and a fraction of the maintenance. For staff tools, student portals, and admin dashboards, the browser is usually the better home.",
      "When a client genuinely needs both, we build the web platform first and wrap it in a native shell later — the same APIs serve both, and nothing is rewritten.",
    ],
  },
  {
    slug: "hosting-for-speed-in-lagos",
    title: "How we host for speed in Lagos (and everywhere else)",
    category: "Cloud",
    date: "2026-07-08",
    dateLabel: "08 Jul 2026",
    excerpt: "Edge caching, regional databases, and small bundles: the levers that matter on real Nigerian connections.",
    body: [
      "A beautiful site that takes nine seconds to load on a mobile connection in Yaba is not finished. Performance in Nigeria is a design constraint, not an optimisation phase.",
      "Our default stack puts static assets on a global edge network so images and scripts arrive from the closest point of presence, keeps databases in a region close to the users (usually London for West Africa), and ships as little JavaScript as the product allows.",
      "We also design for instability: interfaces that work offline for a moment, forms that retry gracefully, and images that degrade instead of blocking. A dropped packet should cost a millisecond, not a customer.",
      "The result is measurable — most of our launches hold sub-two-second first loads on 4G — and more importantly, it is boring. Speed that survives real networks comes from architecture, not tricks.",
    ],
  },
];

export const testimonials: { quote: string; name: string; role: string }[] = [
  { quote: "Our whole delivery process runs inside what they built for us. It is the first system our team did not resist.", name: "Chidi Okoro", role: "COO, Lagoon Foods" },
];

export const contactInfo = {
  email: "hello@jojunitechnologies.com.ng",
  phone: "08059363013",
  /** Same line as `phone`; exposed separately so the UI can label it clearly. */
  whatsapp: "08059363013",
  office: "1, Mpi Avenue, off Chinda Road, off Ada George Road, Port Harcourt, Rivers State, Nigeria",
  hours: "Monday – Friday, 9:00 – 18:00 WAT",
};

/**
 * Corporate identity, as registered with the Corporate Affairs Commission.
 *
 * Kept in one place so the footer, the About page, the contact page and the
 * structured data cannot drift apart. The registered name is the legal form
 * ("Ltd"); prose can use the shorter trading name.
 */
export const companyInfo = {
  /** Registered name, including the legal suffix. */
  legalName: "Jojuni Technologies Ltd",
  /** Short form used across the site. */
  tradingName: "Jojuni Technologies",
  rcNumber: "8430792",
  /** Display form: "RC 8430792". */
  registration: "RC 8430792",
  jurisdiction: "Federal Republic of Nigeria",
} as const;

/**
 * Builds the `tel:` target. Numbers stored in local Nigerian form (leading 0)
 * are converted to the +234 country code so the link dials correctly from
 * outside the country; anything already international is passed through.
 */
export function telHref(phone: string = contactInfo.phone): string {
  const digits = phone.replace(/[^\d+]/g, "");
  return digits.startsWith("0") ? `+234${digits.slice(1)}` : digits;
}

/**
 * Builds a wa.me link. WhatsApp requires the number in full international form
 * with no punctuation, so the same normalisation applies, minus the leading "+".
 */
export function whatsappHref(
  phone: string = contactInfo.whatsapp,
  message = "Hello Jojuni Technologies, I would like to discuss a project.",
): string {
  const digits = telHref(phone).replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const navItems: { label: string; to: string }[] = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Our Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "News/Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];
