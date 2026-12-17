export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  status: "Completed" | "Ongoing";
  role: string;
  team: string;
  featured: boolean;
  summary: string;
  fullDescription: string;
  contribution: string;
  technologies: string[];
  keyFeatures: string[];
  challenge: string;
  solution: string;
  collaborationDetails: string;
  liveUrl?: string;
  githubUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "complaint-request-management-system",
    slug: "complaint-request-management-system",
    title: "Complaint Request Management System",
    subtitle:
      "A collaborative digital platform for handling organizational complaint requests efficiently.",
    category: "Software Engineering & Team Collaboration",
    year: "2024",
    status: "Completed",
    role: "Software Development & Team Collaboration",
    team: "Collaborative Team Project",
    featured: true,
    summary:
      "A collaborative software project designed to help organize, manage, and handle complaint requests more efficiently through a structured digital system.",
    fullDescription:
      "The Complaint Request Management System was developed in collaboration with a team to address operational bottlenecks in handling user complaints and support tickets. The solution streamlines request ingestion, categorization, status tracking, and resolution workflows for administrative efficiency.",
    contribution:
      "Collaborated with the engineering team on feature implementation, UI development, ticket workflow structuring, and system logic optimization.",
    technologies: [
      "Web Application Development",
      "Database Architecture",
      "Workflow Automation",
      "Role-Based Access Control",
      "RESTful Services",
    ],
    keyFeatures: [
      "Centralized complaint request dashboard with real-time status updates.",
      "Automated request categorization and routing to responsible departments.",
      "Multi-level user access control for administrators, officers, and request submitters.",
      "Audit trail logging to track resolution history and response time metrics.",
      "Search and filtering system to manage high-volume complaint logs effortlessly.",
    ],
    challenge:
      "Legacy request processes relied on manual tracking, leading to delayed response times, lost tickets, and poor visibility across resolution teams.",
    solution:
      "Working closely with engineering teammates, we designed and built a structured digital workflow system that centralizes all request tickets, automates notifications, and provides clear analytics on resolution turnaround times.",
    collaborationDetails:
      "Lemiofi actively contributed to team discussions, feature implementation, interface development, and system logic optimization as part of a collaborative software team effort.",
  },
  {
    id: "liq-solutions",
    slug: "liq-solutions",
    title: "LIQ Solutions — Technology & Innovation Company",
    subtitle:
      "Ethiopian technology built for real progress: digital products, professional digital services, and AI-driven solutions.",
    category: "Technology, Digital Services & AI Solutions",
    year: "2024 — Present",
    status: "Ongoing",
    role: "Co-Founder & CEO",
    team: "LIQ Solutions",
    featured: true,
    summary:
      "Co-Founded by Lemiofi Chalchisa (CEO), LIQ Solutions is an Ethiopian technology and innovation company developing digital products, professional digital services, and AI-driven solutions that help businesses and people move forward.",
    fullDescription:
      "As Co-Founder & CEO of LIQ Solutions, Lemiofi leads an Ethiopian technology and innovation company focused on building practical digital products, professional digital services, and AI-driven solutions tailored to help businesses and people move forward.",
    contribution:
      "Co-Founder & CEO leading product vision, full-stack web engineering, digital brand strategy, creative direction, and AI-driven solution architecture.",
    technologies: [
      "Full-Stack Web Development",
      "Digital Products & Services",
      "AI-Driven Solutions",
      "Creative Direction & Branding",
      "Digital Marketing Strategy",
    ],
    keyFeatures: [
      "Custom digital products engineered for reliability, speed, and real-world impact.",
      "Professional digital services spanning web platforms, design, and brand growth.",
      "AI-driven workflows and automation helping businesses operate smarter.",
      "Ethiopian-built innovation focused on measurable progress for businesses and communities.",
    ],
    challenge:
      "Businesses and growing initiatives often struggle to bridge modern software engineering, cohesive creative branding, and practical AI adoption under one unified strategy.",
    solution:
      "Co-founded LIQ Solutions to unite digital product engineering, professional digital services, and AI-driven solutions into one cohesive innovation company.",
    collaborationDetails:
      "Co-founded and led by Lemiofi Chalchisa as CEO, driving engineering, creative direction, and venture partnerships.",
  },
];
