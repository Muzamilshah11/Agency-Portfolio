export const SITE_CONFIG = {
  name: "ExpertMind OS",
  shortName: "ExpertMind",
  owner: "Muzamil Shah",
  title: "ExpertMind OS — AI & Web Development Agency",
  description:
    "ExpertMind OS is a digital agency by Muzamil Shah, specializing in AI chatbots, workflow automation, and custom web development — from portfolios and e-commerce to business websites.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://expertmind.os",
  email: "contact@expertmind.os",
  phone: "+92 300 0000000",
  location: "Pakistan",
  tagline: "AI-powered web solutions & automation for modern businesses.",
  social: {
    github: "https://github.com/muzammil-shah",
    linkedin: "https://linkedin.com/in/muzammil-shah",
    email: "mailto:contact@expertmind.os",
  },
} as const;

export interface NavDropdown {
  label: string
  items: { href: string; label: string; description?: string }[]
}

export type NavItem =
  | { href: string; label: string; dropdown?: never }
  | { href?: never; label: string; dropdown: NavDropdown["items"] }

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  {
    label: "Work",
    dropdown: [
      { href: "/projects", label: "Projects", description: "Featured projects & case studies" },
      { href: "/repos", label: "Repos", description: "All 47 repositories by category" },
      { href: "/research", label: "Research", description: "Papers & publications" },
    ],
  },
  { href: "/services", label: "Services" },
  { href: "/expertmind", label: "ExpertMind AI" },
  {
    label: "Connect",
    dropdown: [
      { href: "/contact", label: "Contact", description: "Get in touch & free quote" },
      { href: "/media", label: "Media", description: "Videos, talks & press" },
      { href: "/complaints", label: "Complaints", description: "Report an issue" },
    ],
  },
] as const

export const FOOTER_LINKS = {
  portfolio: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/resume", label: "Resume" },
    { href: "/projects", label: "Projects" },
    { href: "/research", label: "Research" },
  ],
  services: [
    { href: "/services", label: "AI Chatbots" },
    { href: "/services", label: "Web Development" },
    { href: "/services", label: "E-Commerce" },
    { href: "/services", label: "Automation" },
  ],
  platform: [
    { href: "/expertmind", label: "ExpertMind AI" },
    { href: "/complaints", label: "Complaint Cell" },
    { href: "/media", label: "Media Hub" },
    { href: "/contact", label: "Contact" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
} as const;

export const ADMIN_NAV = [
  { href: "/admin", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/admin/users", label: "Users", icon: "Users" },
  { href: "/admin/tickets", label: "Tickets", icon: "Ticket" },
  { href: "/admin/leads", label: "Leads", icon: "Target" },
  { href: "/admin/cms/posts", label: "Posts", icon: "FileText" },
  { href: "/admin/cms/projects", label: "Projects", icon: "Briefcase" },
  { href: "/admin/cms/services", label: "Services", icon: "Sparkles" },
  { href: "/admin/analytics", label: "Analytics", icon: "BarChart3" },
  { href: "/admin/audit-log", label: "Audit Log", icon: "Shield" },
  { href: "/admin/settings", label: "Settings", icon: "Settings" },
] as const;

export const TICKET_DEPARTMENTS = [
  "Technical Support",
  "Billing",
  "General Inquiry",
  "Escalation",
] as const;

export const NAVBAR_SCROLL_THRESHOLD = 16;
