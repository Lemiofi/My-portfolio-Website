export interface SkillCategory {
  id: string;
  label: string;
  code: string;
  tagline: string;
  skills: string[];
}

export interface TimelineEntry {
  id: string;
  period: string;
  category: string;
  title: string;
  organization: string;
  description: string;
  highlights: string[];
}

export interface SocialLinkItem {
  label: string;
  handle: string;
  href: string;
  platform: "linkedin" | "github" | "instagram" | "tiktok" | "telegram";
}

export const SITE_IDENTITY = {
  fullName: "Lemiofi Chalchisa",
  firstName: "LEMIOFI",
  nickname: "Leroy",
  roleHeadline: "Software Engineering Student, Digital Marketer & Content Creator.",
  heroTitleLine1: "Building Ideas.",
  heroTitleLine2: "Creating Experiences.",
  heroSupporting:
    "I'm Lemiofi — a software engineering student, digital marketer, and content creator exploring the intersection of technology and creativity.",
  email: "leroylemi44@gmail.com",
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "development",
    label: "DEVELOPMENT",
    code: "01",
    tagline: "Full-stack foundations, interfaces, databases, and versioned codebases.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Node.js",
      "Java",
      "Tailwind CSS",
      "MySQL",
      "Supabase",
      "Git & GitHub",
    ],
  },
  {
    id: "creative",
    label: "CREATIVE",
    code: "02",
    tagline: "Visual storytelling, short-form editing, interface layout, and design systems.",
    skills: ["Video Editing", "CapCut", "Figma", "Canva", "Graphic Design"],
  },
  {
    id: "digital-marketing",
    label: "DIGITAL MARKETING",
    code: "03",
    tagline: "Audience connection, campaign planning, and multi-channel digital presence.",
    skills: [
      "Social Media Management",
      "Digital Marketing",
      "Meta Business Suite",
      "Content Strategy",
    ],
  },
  {
    id: "ai-technology",
    label: "AI & TECHNOLOGY",
    code: "04",
    tagline: "Leveraging modern AI workflows, prompt engineering, and smart automation.",
    skills: ["ChatGPT", "Claude", "AI Tools", "AI Automation"],
  },
];

export const TIMELINE_ITEMS: TimelineEntry[] = [
  {
    id: "software-engineering-journey",
    period: "ONGOING",
    category: "EDUCATION & ENGINEERING",
    title: "Software Engineering Studies & Core Systems",
    organization: "University & Self-Directed Practice",
    description:
      "Pursuing Software Engineering while building practical web applications, studying object-oriented design with Java, relational databases with MySQL & Supabase, and modern frontend architecture.",
    highlights: [
      "React, Node.js, Tailwind CSS & Java foundations",
      "Database modeling & clean collaborative Git workflows",
    ],
  },
  {
    id: "complaint-system-project",
    period: "2024",
    category: "COLLABORATIVE SOFTWARE",
    title: "Complaint Request Management System",
    organization: "Collaborative Team Project",
    description:
      "Worked alongside a development team to build a structured digital ticket and complaint workflow platform—translating manual organizational bottlenecks into tracked, role-based processes.",
    highlights: [
      "Interface development & workflow logic",
      "Team collaboration & requirement mapping",
    ],
  },
  {
    id: "liq-solutions-venture",
    period: "2024 — PRESENT",
    category: "LEADERSHIP & TECH VENTURE",
    title: "Co-Founder & CEO",
    organization: "LIQ Solutions",
    description:
      "Co-Founder & CEO of LIQ Solutions, an Ethiopian technology and innovation company developing digital products, professional digital services, and AI-driven solutions that help businesses and people move forward.",
    highlights: [
      "Company leadership, strategy & product direction",
      "Digital products, services & AI-driven solutions",
    ],
  },
  {
    id: "creative-marketing-ai",
    period: "PRESENT FOCUS",
    category: "CREATIVE, MARKETING & AI",
    title: "Digital Marketing, Content Creation & AI Workflows",
    organization: "Independent Projects & Brand Building",
    description:
      "Combining software engineering with video editing (CapCut), visual design (Figma & Canva), Meta Business Suite campaign strategy, and AI automation to turn ideas into products that reach people.",
    highlights: [
      "Short-form content creation & visual design",
      "AI-assisted productivity & automation exploration",
    ],
  },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    label: "LinkedIn",
    handle: "Lemiofi Chalchisa",
    href: "https://www.linkedin.com/in/lemiofi-chalchisa-90248a421",
    platform: "linkedin",
  },
  {
    label: "GitHub",
    handle: "github.com/Lemiofi",
    href: "https://github.com/Lemiofi",
    platform: "github",
  },
  {
    label: "Instagram",
    handle: "@leroyy.08",
    href: "https://www.instagram.com/leroyy.08",
    platform: "instagram",
  },
  {
    label: "TikTok",
    handle: "@ler_o_y",
    href: "https://www.tiktok.com/@ler_o_y",
    platform: "tiktok",
  },
  {
    label: "Telegram",
    handle: "@Lerroyy6",
    href: "https://t.me/Lerroyy6",
    platform: "telegram",
  },
];

export const SERVICE_OPTIONS = [
  "Web & Software Development",
  "Digital Marketing & Strategy",
  "Content Creation & Video Editing",
  "UI/UX & Graphic Design",
  "AI Tools & Workflow Automation",
  "Collaboration / Other",
];
