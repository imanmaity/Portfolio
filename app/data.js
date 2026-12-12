// ─────────────────────────────────────────────────────────────────────────
//  ALL YOUR CONTENT LIVES HERE. Edit this one file and the whole site updates.
//  Anything left empty ("") is hidden automatically, so there are no dead links.
// ─────────────────────────────────────────────────────────────────────────

export const PROFILE = {
  name: "Iman Maity",
  initials: "IM",
  status: "Open to Product & Analyst roles · 2026",
  tagline: ["Marketing", "Technology"],
  // Cycles in the line under your name
  roles: [
    "MBA, Marketing & Operations",
    "Ex-Capgemini engineer",
    "Founder of My Week, 320+ users",
    "Product & strategy thinker",
  ],
  bio: "B.Tech in Computer Science, 2.5 years at Capgemini, now an MBA in Marketing and Operations. I scope the problem and ship the product on top of it, like My Week, a scheduling app used by 320+ MBA students.",
  summary:
    "Integrated Technology, Product and Strategy professional combining a B.Tech in Computer Science with an MBA in Marketing and Operations. Brings 2.5 years of enterprise software engineering at Capgemini alongside hands-on ownership of a self-initiated, AI-automated product scaled from 0 to 320+ users. Proven across product roadmap management, REST API integration, SAP MM materials management, data analytics and digital growth strategy.",
  location: "Ahmedabad, India",

  // Every public repo on this GitHub account loads automatically.
  githubUser: "imanmaity",

  // Contact links. Leave "" or "#" to hide one.
  email: "iman.maity.opportunities@gmail.com",
  linkedin: "https://linkedin.com/in/imanmaity",
  github: "https://github.com/imanmaity",

  // Put a photo in /public (e.g. /public/me.jpg) and set "/me.jpg". Empty = initials card.
  photo: "/me-hero.webp",
  ghostWord: "PORTFOLIO", // faint word behind your photo that reacts to the mouse
  tagTop: "Product & Strategy", // small label above the big tagline, bottom-right of the hero

  // Your resume lives at /public/resume.pdf
  resumeFile: "/resume.pdf",
};

export const ABOUT = [
  "I'm a technology and product person turned MBA. After 2.5 years engineering enterprise software at Capgemini on Pega and Salesforce, I'm at Nirma University doing an MBA in Marketing with a minor in Operations.",
  "On the side I built and run My Week, an AI-automated class scheduling app. It grew from 0 to 320+ active users across MBA batches through user discovery, a Python and Claude pipeline, CI/CD and analytics-led iteration.",
  "I'm looking for product, strategy and analyst roles where engineering depth, marketing sense and operations thinking all get used.",
];

export const STATS = [
  { value: 2.5, suffix: "", label: "Years engineering enterprise software at Capgemini" },
  { value: 320, suffix: "+", label: "Active users on My Week, my live product" },
  { value: 20, suffix: "M+", label: "Views from JioGames growth campaigns" },
];

export const SKILLS = [
  {
    group: "Product & strategy",
    items: [
      "Product Roadmapping",
      "Product Discovery",
      "Requirement Gathering",
      "User Stories",
      "GTM Strategy",
      "Market & Competitive Analysis",
      "Stakeholder Management",
      "Agile / Scrum",
      "User Research",
    ],
  },
  {
    group: "Technology & AI",
    items: [
      "Python",
      "SQL",
      "REST APIs",
      "Data Structures & Algorithms",
      "Generative AI / Claude LLM",
      "GitHub Actions CI/CD",
      "GoatCounter Analytics",
      "KPI Dashboards",
    ],
  },
  {
    group: "Enterprise systems",
    items: [
      "Pega PRPC",
      "Pega GenAI",
      "Salesforce (LWC, Visualforce)",
      "SAP MM",
      "ERPNext",
      "Process Automation",
      "Digital Transformation",
    ],
  },
];

export const CERTS = [
  "Salesforce Certified Platform Developer I (2023)",
  "Certified Pega System Architect, Pegasystems (2023)",
  "Operations Management Specialist on ERPNext (2026)",
  "Merit Scholarship, IMNU (2025)",
  "Top 12% of Capgemini ADAPT cohort (2023)",
  "State-Level Delegate, International Day of Light (SPIE-OSA)",
];

// Hand-picked work. Add the live URL in `live` and the GitHub repo in `code`.
// `repo` is the GitHub repo name, so it isn't listed twice under "More on GitHub".
export const PROJECTS = [
  {
    title: "My Week",
    kind: "Live product",
    year: "2025 – now",
    desc: "Mobile-first student hub for MBA batches, used by 320+ students. Personalised timetable by roll number, attendance tracking, next-class countdown, shared notes, e-books and a shareable daily schedule. Built on an automated Python and Claude pipeline with GitHub Actions deploys.",
    tags: ["Python", "Claude LLM", "CI/CD", "Product"],
    live: "https://imanmaity.github.io/classic-maarlbros-got-you-covered/",
    code: "https://github.com/imanmaity/classic-maarlbros-got-you-covered",
    repo: "classic-maarlbros-got-you-covered",
    // the reusable IMBA-batch clone of My Week, hidden from "More on GitHub" too
    alsoRepos: ["classic-maarlbros-got-you-covered-imba"],
  },
  {
    title: "Murshidabad Silk House",
    kind: "Website",
    year: "2026",
    desc: "E-commerce store for a new Indian silk saree brand sourcing directly from Murshidabad, West Bengal. Brand story, catalogue and a storefront built to feel as premium as the fabric.",
    tags: ["E-commerce", "Branding", "Vercel"],
    live: "", // TODO: public Vercel domain, e.g. https://silkhouse-store.vercel.app
    code: "",
    repo: "",
  },
  {
    title: "Salary Split",
    kind: "Web app",
    year: "2026",
    desc: "Paisa Planner: a personal budgeting tool that divides salary or allowance into planned shares, tracks spending, manages EMIs, credit card bills and bank balances, and estimates whether you can afford a car or bike.",
    tags: ["Personal finance", "Budgeting", "Vercel"],
    live: "https://paisa-planner-ten.vercel.app/",
    code: "",
    repo: "",
  },
  {
    title: "Wanderly",
    kind: "Web app",
    year: "2026",
    desc: "Trip planner for Indian getaways, built for students, friend groups and couples. Pick dates, travellers and budget to get ranked destinations with a dated itinerary, train, bus and flight options with estimated times and fares, packing and permit checklists, a long-weekend finder and a group expense splitter. Optional Google sign-in syncs trips to your own Drive, with nothing stored on a server.",
    tags: ["Travel", "Trip planning", "Vercel"],
    live: "https://wanderly-trips.vercel.app/",
    code: "",
    repo: "",
  },
  {
    title: "LEO Code Finder",
    kind: "Web app",
    year: "2026",
    desc: "Unofficial GTA V roleplay search tool for law-enforcement players: look up penal codes, traffic codes, radio codes, parking photos and arrest procedures instantly.",
    tags: ["GTA V RP", "Search", "Tool"],
    live: "https://imanmaity.github.io/LEOCodeFinder/",
    code: "https://github.com/imanmaity/LEOCodeFinder",
    repo: "LEOCodeFinder",
  },
  {
    title: "Grand RP Rulebook",
    kind: "Web app",
    year: "2026",
    desc: "Fan-made rules assistant for the Grand RP server. Search the rulebook by keyword, or describe an in-game situation to see which rules might apply.",
    tags: ["GTA V RP", "Search", "Tool"],
    live: "https://imanmaity.github.io/grandrp-rules/",
    code: "https://github.com/imanmaity/grandrp-rules",
    repo: "grandrp-rules",
  },
];

// Repos to keep out of "More on GitHub" without showing them as project cards.
export const HIDDEN_REPOS = ["Portfolio"];

// Education and experience, newest first.
export const JOURNEY = [
  {
    when: "2025 – Present",
    title: "Head of Design & Media",
    where: "NiCHE, The Marketing Club, IMNU",
    text: "Led branding and content for flagship campus events. 25+ multimedia assets drove a 40% rise in social engagement, plus sponsorship outreach.",
  },
  {
    when: "Apr – Jun 2026",
    title: "Materials Management Intern",
    where: "Oil & Natural Gas Corporation (ONGC), Ahmedabad",
    text: "Independently ran the full GRV goods-receipt workflow in SAP MM (VL31N), closing the procure-to-pay loop and enabling downstream invoicing. Cut stock-out and overstocking risk by reconciling SAP MM inventory against physical holdings, and evaluated techno-commercial bids on GeM under CVC/GFR norms. Assisted in the end-to-end tender process across procurement, documentation and bid evaluation, managed warehouse inventory, and handled supply chain documentation including Waybills and Goods Receiving Vouchers.",
  },
  {
    when: "Nov – Dec 2025",
    title: "Marketing Intern, Digital Growth",
    where: "JioGames (Reliance Jio), Remote",
    text: "Scaled organic reach to 20M+ views with 45% follower growth and 55% higher engagement through data-backed campaigns.",
  },
  {
    when: "2025 – 2027",
    title: "MBA, Marketing (Minor: Operations)",
    where: "Institute of Management, Nirma University",
    text: "Merit Scholarship, all-India top admits. Coursework in marketing, operations and strategy with field-based projects.",
  },
  {
    when: "Dec 2022 – Jun 2025",
    title: "Pega Developer (Salesforce Associate)",
    where: "Capgemini, Kolkata (Hybrid)",
    text: "Developed the Enterprise Data Management App (EDMA) to centralise Roche's pharmaceutical data across hubs including ECAS and Collibra: designed workflows, integrated external systems and configured background processing (schedulers and agents). Strong working knowledge of SIT and UAT, supporting both phases through to production. Earlier on Salesforce, cut manual data processing time by 43% by tuning background processes and agents, and hardened security and data integrity under pharma compliance standards. Started as a Salesforce Trainee, then Pega Trainee. Top 12% of the ADAPT cohort.",
  },
  {
    when: "2018 – 2022",
    title: "B.Tech, Computer Science & Engineering",
    where: "University of Engineering & Management, Kolkata",
    text: "Graduated with 74.1%.",
  },
  {
    when: "Jun – Jul 2021",
    title: "Network & Systems Engineering Intern",
    where: "NTPC, Farakka",
    text: "Managed server wing and mother hub infrastructure to minimise downtime with structured cable management.",
  },
];

export const NAV = [
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["journey", "Journey"],
  ["resume", "Resume"],
  ["contact", "Contact"],
];

export const isReal = (v) => Boolean(v) && v !== "#" && !String(v).includes("example.com");
