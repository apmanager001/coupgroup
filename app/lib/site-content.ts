export type ProjectShowcase = {
  name: string;
  url: string;
  domain: string;
  summary: string;
  highlights: string[];
  accent: string;
  glow: string;
};

export const siteAuthor = {
  name: "Robert Foley",
  firstName: "Robert",
  lastName: "Foley",
  role: "Web Developer",
  personalSite: "https://robertfoley.us",
  headline:
    "I build sharp web products with intentional UI, fast front ends, and SEO foundations that are ready to ship.",
  description:
    "Robert Foley is a web developer showcasing standalone brands and coupgroup.com projects with polished front-end execution, clear authorship, and search-friendly structure.",
  sameAs: ["https://robertfoley.us"] as string[],
} as const;

export const siteSeo = {
  siteName: "Robert Foley Projects",
  title: "Robert Foley | Web Developer Portfolio & Projects",
  description:
    "Portfolio of Robert Foley, a web developer building fast, search-friendly sites and apps. Explore Boring Squirrel, Prepify, Cosmic Journal, Aura Share and more.",
} as const;

// Update these lists as your project lineup changes.
export const standaloneProjects: ProjectShowcase[] = [
  {
    name: "Boring Squirrel",
    url: "https://boringsquirrel.com",
    domain: "boringsquirrel.com",
    summary:
      "Free browser games and a daily puzzle with no account needed. Play Sudoku, Word Search, AcornSweeper and more, compete on verified leaderboards, and read posts on game design and media.",
    highlights: ["Free browser games", "Daily puzzle", "Verified leaderboards"],
    accent: "#f97316",
    glow: "#fed7aa",
  },
  {
    name: "Prepify",
    url: "https://prepify.study",
    domain: "prepify.study",
    summary:
      "A student-led nonprofit building free study tools for high school, college and certification students: personalized study plans, focus timers and progress tracking that turn prep into lasting habits.",
    highlights: ["Personalized study plans", "Focus tools", "Free nonprofit"],
    accent: "#0ea5e9",
    glow: "#bae6fd",
  },
  {
    name: "Crypto Begins Here",
    url: "https://cryptobeginshere.com",
    domain: "cryptobeginshere.com",
    summary:
      "Learn crypto the safe way. Plain-English beginner guides, a jargon-free glossary, live market charts and an honest directory of US-regulated exchanges, wallets and tax tools, with no paid rankings.",
    highlights: ["Beginner guides", "Crypto glossary", "Exchange & wallet directory"],
    accent: "#10b981",
    glow: "#a7f3d0",
  },
  {
    name: "Quilted Chronicles",
    url: "https://quiltedchronicles.org",
    domain: "quiltedchronicles.org",
    summary:
      "A collaborative storytelling community where writers build epic tales one chapter at a time. Start a story, continue someone else's adventure, and explore branching paths with multiple endings.",
    highlights: [
      "Collaborative storytelling",
      "Branching stories",
      "Multiple endings",
    ],
    accent: "#8b5cf6",
    glow: "#ddd6fe",
  },
  {
    name: "Locale Michigan",
    url: "https://localemichigan.com",
    domain: "localemichigan.com",
    summary:
      "A guide to the Great Lakes State, covering cities, parks, lakes, trails, beaches, lighthouses, museums and campgrounds across Michigan, with an interactive map and events by county.",
    highlights: ["Interactive map", "Parks, lakes & trails", "Events by county"],
    accent: "#14b8a6",
    glow: "#99f6e4",
  },
];

export const coupgroupProjects: ProjectShowcase[] = [
  {
    name: "Cosmic Journal",
    url: "https://journal.coupgroup.com",
    domain: "journal.coupgroup.com",
    summary:
      "A habit tracker and guided journaling app. Build streaks with reminders, write daily entries from guided prompts, and track goals, milestones and a bucket list from one dashboard.",
    highlights: [
      "Habit tracker",
      "Guided journaling",
      "Goals & milestones",
      "Bucket list",
    ],
    accent: "#38bdf8",
    glow: "#bfdbfe",
  },
  {
    name: "Aura Share",
    url: "https://share.coupgroup.com",
    domain: "share.coupgroup.com",
    summary:
      "One dashboard to curate videos, podcasts, photos and links, then share them to X, Facebook, LinkedIn, Reddit and Instagram, with AI-assisted posts on the Pro plan.",
    highlights: ["Media library", "Multi-platform sharing", "AI-assisted posts"],
    accent: "#f59e0b",
    glow: "#fde68a",
  },
];

export const allProjects = [...standaloneProjects, ...coupgroupProjects];

export const featuredStats = [
  { value: `${allProjects.length}`, label: "Live Projects" },
  { value: `${standaloneProjects.length}`, label: "Standalone Projects" },
  { value: `${coupgroupProjects.length}`, label: "Personal Projects" },
] as const;

export function getSiteUrl(): string {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (!siteUrl) {
    return "https://coupgroup.com";
  }

  return siteUrl.endsWith("/") ? siteUrl.slice(0, -1) : siteUrl;
}
