/* ————————————————————————————————————————————————
   SUMAIR · CYpher Ghost — central content registry
   All copy, labs, projects and links live here so the
   site can grow without touching a single component.
   ———————————————————————————————————————————————— */

export type LabStatus =
  | "ACTIVE"
  | "IN PROGRESS"
  | "IN DEVELOPMENT"
  | "INITIALIZING"
  | "EXPERIMENTAL"
  | "STANDBY";

export interface NavLink {
  label: string;
  href: string;
}

export interface Lab {
  id: string;
  index: string;
  name: string;
  sector: string;
  focus: string;
  description: string;
  status: LabStatus;
  href: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  status: LabStatus;
  technologies: string[];
  url: string | null; // null → button renders in a disabled "awaiting link" state
  image: string | null;
  year: number | null;
  featured: boolean;
}

export const SITE = {
  name: "SUMAIR",
  alias: "CYpher Ghost",
  roles: ["Builder", "Developer", "Athlete", "Visual Creator", "Tech Enthusiast"],
  statement: "«Building in the open. Experimenting in the dark.»",
  intro:
    "Welcome to my personal hub — a place for my projects, experiments, creative work, training, and everything I'm building next.",
  // Placeholder apex URL for metadata; update when the site has a public domain.
  url: "https://sumair.dev",
  seo: {
    title: "Sumair | Cypher Ghost — Builder, Developer & Creator",
    description:
      "The personal hub of Sumair, also known as Cypher Ghost — exploring software, AI, creative technology, calisthenics, and experimental projects.",
  },
};

/* Configurable project link — set to a real URL when Agent Cypher goes public. */
export const AGENT_CYPHER_URL: string | null = null;

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Labs", href: "#labs" },
  { label: "Projects", href: "#projects" },
  { label: "Connect", href: "#connect" },
];

export const ABOUT = {
  lead: "I'm Sumair, also known online as Cypher Ghost.",
  paragraphs: [
    "I'm interested in the intersection of technology, artificial intelligence, software development, visual creativity, and physical performance.",
    "I learn primarily by building: taking an idea, turning it into a prototype, testing it, breaking it, fixing it, and continuously pushing it further.",
    "This website is the central hub for that journey.",
  ],
  identity: {
    name: "SUMAIR",
    alias: "CYPHER GHOST",
    roles: ["Builder", "Developer", "Athlete", "Creator"],
  },
};

export const GHOST = {
  lines: [
    "Sumair is my real-world identity.",
    "Cypher Ghost is the name I use for my digital and creative work.",
  ],
  body: "It's less about being anonymous and more about having a distinct identity for the things I build, experiment with, and create.",
};

export const LABS: Lab[] = [
  {
    id: "physical",
    index: "01",
    name: "Physical Lab",
    sector: "01 — Physical Lab",
    focus: "Calisthenics, training, skills, PRs",
    description: "Calisthenics, training, skills, PRs, progression and movement.",
    status: "ACTIVE",
    href: "#physical-lab",
  },
  {
    id: "digital",
    index: "02",
    name: "Digital Lab",
    sector: "02 — Digital Lab",
    focus: "Software, Android, Flutter, experiments",
    description: "Software, apps, tools, development environments, APIs and automation.",
    status: "ACTIVE",
    href: "#digital-lab",
  },
  {
    id: "ai",
    index: "03",
    name: "AI Lab",
    sector: "03 — AI Lab",
    focus: "AI, agents, models, APIs",
    description: "Artificial intelligence, agents, models, APIs, coding agents and experiments.",
    status: "ACTIVE",
    href: "#ai-lab",
  },
  {
    id: "visual",
    index: "04",
    name: "Visual Ops",
    sector: "04 — Visual Ops",
    focus: "AI media, editing, visual design",
    description: "AI media, editing, concept renders, digital compositions and visual design.",
    status: "IN PROGRESS",
    href: "#visual-ops",
  },
  {
    id: "aerial",
    index: "05",
    name: "Aerial & Tech",
    sector: "05 — Aerial & Tech",
    focus: "Drones, hardware, technology",
    description: "Drones, hardware, aerial experiments, technology and gaming.",
    status: "INITIALIZING",
    href: "#aerial-tech",
  },
  {
    id: "sound",
    index: "06",
    name: "Sound",
    sector: "06 — Sound",
    focus: "Ambient, wave, phonk, soundscapes",
    description: "Ambient, wave, phonk and atmospheric soundscapes.",
    status: "EXPERIMENTAL",
    href: "#music",
  },
  {
    id: "operations",
    index: "07",
    name: "Operations Hub",
    sector: "07 — Operations Hub",
    focus: "Projects, releases, links, archives",
    description: "Projects, releases, links, archives and future work.",
    status: "STANDBY",
    href: "#building",
  },
];

export const PHYSICAL_LAB = {
  index: "01",
  name: "Physical Lab",
  sub: "Calisthenics & Strength",
  paragraphs: [
    "Calisthenics has been one of my long-term interests.",
    "My training focuses on bodyweight strength, static skills, relative strength, and controlled movement.",
  ],
  skillsTitle: "Skills & Progressions",
  skills: [
    "Planche",
    "Front lever",
    "Handstand push-up",
    "Advanced Calisthenics",
    "Advanced bodyweight strength",
    "Mobility and movement control",
  ],
  flow: ["Training", "Progress", "PRs", "Skills", "Experiments", "Logs"],
  prsTitle: "Personal records",
  prs: [
    { label: "Freestanding handstand push-ups", value: "12" },
    { label: "Weighted dips", value: "+20 kg × 25" },
    { label: "Weighted pull-ups", value: "+20 kg × 15" },
    { label: "Bodyweight dips", value: "60" },
  ],
  status: "ACTIVE" as LabStatus,
};

export const DIGITAL_LAB = {
  index: "02",
  name: "Digital Lab",
  sub: "Software & Development",
  paragraphs: [
    "I enjoy building applications and experimenting with different development environments and technologies.",
  ],
  areasTitle: "Areas I'm exploring",
  areas: [
    "App/tools Development",
    "Git & GitHub",
    "Terminal",
    "APIs",
    "Automation",
    "AI-powered applications",
    "Developer tools",
  ],
  closing: [
    "My goal isn't to specialize in one technology forever.",
    "It's to understand enough of the stack to turn ideas into working products.",
  ],
};

export const AI_LAB = {
  index: "03",
  name: "AI Lab",
  sub: "Artificial Intelligence & Agents",
  paragraphs: ["AI is one of my biggest areas of exploration."],
  areasTitle: "I'm particularly interested in",
  areas: [
    "Large language models",
    "AI assistants",
    "AI agents",
    "Coding agents",
    "Model APIs",
    "Agent workflows",
    "AI-powered applications",
    "Local and cloud development",
    "Automated development workflows",
    "Experimenting with different models",
  ],
  closing:
    "I'm constantly testing new models and tools to understand what they can actually do in real projects.",
  status: "ACTIVE" as LabStatus,
};

export const AGENT_CYPHER: Project & { explorations: string[] } = {
  id: "agent-cypher",
  title: "Agent Cypher",
  description:
    "Agent Cypher is one of my main experimental software projects. The concept is an AI assistant designed around conversational interaction, voice control, device capabilities, automation, and a distinctive futuristic interface.",
  category: "AI Assistant / Android Project",
  status: "IN DEVELOPMENT",
  technologies: [],
  url: AGENT_CYPHER_URL,
  image: "/images/glass-dark.png",
  year: null,
  featured: true,
  explorations: [
    "AI conversations",
    "Voice interaction",
    "Wake-word experiences",
    "Android integration",
    "Device automation",
    "Floating interfaces",
    "Glassmorphism",
    "Animated AI states",
    "Modular AI providers",
    "Experimental assistant workflows",
  ],
};

export const VISUAL_OPS = {
  index: "04",
  name: "Visual Ops",
  sub: "Creative Technology",
  paragraphs: ["I also experiment with visual creation and digital media."],
  areasTitle: "Areas include",
  areas: [
    "AI-generated media",
    "Image editing",
    "Concept renders",
    "Digital compositions",
    "UI concepts",
    "Motion and visual effects",
    "Futuristic interfaces",
    "Creative experimentation",
  ],
  closing:
    "My visual style tends toward dark interfaces, atmospheric environments, glass-like surfaces, gradients, motion, and experimental digital aesthetics.",
  status: "IN PROGRESS" as LabStatus,
};

export const AERIAL_TECH = {
  index: "05",
  name: "Aerial & Tech",
  sub: "Drones · Hardware · Technology",
  paragraphs: ["Another area of interest is aerial technology and experimentation."],
  archiveTitle: "This section can eventually contain",
  archive: [
    "Drone flight logs",
    "Aerial footage",
    "Flight experiments",
    "Hardware setups",
    "Technology experiments",
    "Gaming projects and profiles",
  ],
  status: "INITIALIZING" as LabStatus,
};

export const MUSIC = {
  name: "Music",
  paragraph:
    "I'm interested in atmospheric music and soundscapes, particularly sounds that fit the darker, futuristic aesthetic of my creative work.",
  genres: ["Ambient", "Wave", "Phonk", "Atmospheric soundscapes", "Experimental audio"],
  note: "A curated playlist and sound archive is planned for this room.",
};

export const BUILDING = {
  name: "Currently Building",
  items: [
    {
      title: "Agent Cypher",
      description: "AI-powered Android assistant and experimental interface.",
      status: "IN DEVELOPMENT" as LabStatus,
    },
    {
      title: "Personal Project Hub",
      description: "A central home for everything I build.",
      status: "ACTIVE" as LabStatus,
    },
    {
      title: "AI Experiments",
      description: "Testing models, APIs, coding agents, and new AI workflows.",
      status: "ACTIVE" as LabStatus,
    },
    {
      title: "Visual Experiments",
      description: "Exploring AI-assisted creative media and futuristic digital design.",
      status: "IN PROGRESS" as LabStatus,
    },
  ],
};

export const APPROACH = {
  name: "My Approach",
  sequence: ["Build", "Test", "Break", "Learn", "Improve"],
  statements: [
    "I don't expect the first version to be perfect.",
    "Projects evolve through experimentation.",
    "A failed prototype is still useful if it teaches me something.",
  ],
  closing:
    "Every project becomes another step toward understanding how technology, design, and creativity can work together.",
};

export const FUTURE = {
  name: "Future",
  paragraph: "This website isn't meant to stay static.",
  paragraph2: "As new projects are created, they will become part of the directory.",
  listTitle: "Future sections may include",
  list: [
    "Applications",
    "Websites",
    "Open-source projects",
    "AI experiments",
    "Creative work",
    "Training archives",
    "Project documentation",
    "Releases",
    "Tutorials",
    "Experimental prototypes",
  ],
};

export const CONNECT = {
  name: "Connect",
  sub: "Find My Work",
  links: [
    {
      platform: "GitHub",
      handle: "@sumairghost",
      href: "https://github.com/sumairghost",
      external: true,
      kind: "github" as const,
    },
    {
      platform: "Instagram",
      handle: "@cypher.ghost_",
      href: "https://www.instagram.com/cypher.ghost_/",
      external: true,
      kind: "instagram" as const,
    },
    {
      platform: "Contact",
      handle: "cypherghost456@gmail.com",
      href: "mailto:cypherghost456@gmail.com",
      external: false,
      kind: "mail" as const,
    },
  ],
};

export const FOOTER = {
  title: "SUMAIR // CYPHER GHOST",
  statement: "Build something worth remembering.",
  copyright: "© 2026 Sumair. All rights reserved.",
  links: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Labs", href: "#labs" },
    { label: "Projects", href: "#projects" },
    { label: "Connect", href: "#connect" },
  ],
};
