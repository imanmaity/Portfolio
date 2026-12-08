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
    "MBA student, Marketing",
    "CS engineer",
    "Builder of tools people use",
    "Product & analytics thinker",
  ],
  bio: "MBA in Marketing and a CS engineer. I scope the problem and ship the product on top of it. Building tools real students use, every single day.",
  location: "Ahmedabad, India",

  // EDIT ME: your GitHub username. Every public repo loads automatically.
  githubUser: "imanmaity",

  // EDIT ME: contact links. Leave "" or "#" to hide one.
  email: "", // e.g. "iman@gmail.com"
  linkedin: "", // e.g. "https://linkedin.com/in/your-name"
  github: "https://github.com/imanmaity",

  // Put a photo in /public (e.g. /public/me.jpg) and set "/me.jpg". Empty = initials card.
  photo: "",

  // Put your resume in /public/resume.pdf and set "/resume.pdf".
  // Empty = the button prints the resume section below as a PDF instead.
  resumeFile: "",
};

export const ABOUT = [
  "I'm an MBA student in Ahmedabad with a computer science engineering background. That mix lets me move between the business question and the code that answers it.",
  "Outside class I build real things: an e-commerce site for a new silk saree brand, a salary-split planner, tools that students actually open every day. I like owning a problem from research to launch.",
  "I'm looking for product and analyst roles where marketing judgement and technical depth both get used.",
];

export const STATS = [
  { value: 2, suffix: "", label: "Degrees: MBA and CS engineering" },
  { value: 5, suffix: "", label: "Featured projects below" },
  { value: 1, suffix: "", label: "Industry research internship" },
];

export const SKILLS = [
  {
    group: "Marketing & business",
    items: [
      "Services Marketing",
      "Market Research",
      "Industry Analysis",
      "Brand Positioning",
      "Report Writing",
      "Presentations",
    ],
  },
  {
    group: "Technology",
    items: ["HTML & CSS", "JavaScript", "React", "Next.js", "Responsive Design", "Git & GitHub"],
  },
  {
    group: "Tools",
    items: ["Vercel", "Excel", "E-commerce", "Data Analysis"],
  },
];

// Hand-picked work. Add the live URL in `live` and the GitHub repo in `code`.
// `repo` is the GitHub repo name, so it isn't listed twice under "More on GitHub".
export const PROJECTS = [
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
    desc: "A planner that splits monthly take-home pay into savings and spending buckets, with a Plan page to set percentages and a Tracker page to follow them month by month.",
    tags: ["JavaScript", "Personal finance", "Vercel"],
    live: "", // TODO: public Vercel domain, e.g. https://paisa-planner.vercel.app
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
  {
    title: "This portfolio",
    kind: "Website",
    year: "2026",
    desc: "The site you're on. Next.js, hand-written CSS, auto-loading GitHub projects, dark mode and scroll animation, deployed on Vercel.",
    tags: ["Next.js", "React", "CSS"],
    live: "https://portfolio-1o6ozhx7m-imanmaitys-projects.vercel.app/",
    code: "https://github.com/imanmaity/Portfolio",
    repo: "Portfolio",
  },
];

// Education and experience, newest first.
export const JOURNEY = [
  {
    when: "Present",
    title: "MBA (Full-Time), Marketing",
    where: "Institute of Management, Nirma University",
    text: "Coursework in services marketing, analytics and strategy, with field-based projects such as the Services Marketing 'Field Consultant for a Day' assignment.",
  },
  {
    when: "2026",
    title: "Research Intern",
    where: "Gallons",
    text: "Researched and wrote a formal industry report on the Indian packaged drinking water market.",
  },
  // Add more:
  // { when: "2020 – 2024", title: "B.E. / B.Tech, Computer Science", where: "Your college", text: "..." },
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
