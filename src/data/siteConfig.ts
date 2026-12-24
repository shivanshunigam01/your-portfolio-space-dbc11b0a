/**
 * The address search engines should index. The host redirects shivanshu.shop to
 * www.shivanshu.shop, so canonical URLs must use www. Change this if that redirect changes.
 */
export const SITE_ORIGIN = "https://www.shivanshu.shop";

export const SITE = {
  name: "Shivanshu Nigam",
  role: "Full-Stack Software Engineer",
  description:
    "Full-stack software engineer in Ahmedabad, India. I build SaaS products, AI agents and n8n automations with React, Next.js, Node.js and TypeScript.",
  email: "shivanshunigam8@gmail.com",
  phone: "+917247650665",
  phoneLabel: "+91 72476 50665",
  city: "Ahmedabad",
  region: "Gujarat",
  github: "https://github.com/shivanshunigam01",
  linkedin: "https://www.linkedin.com/in/shivanshu-nigam01/",
  cv: "/Shivanshu-Nigam-CV.pdf",
  photo: "/shivanshu-nigam.webp",
  ogImage: "/og-image.png",
  /** Update when page content changes. Used as lastmod in the sitemap. */
  updated: "2026-12-24",
} as const;

export const NAV_ITEMS = [
  { name: "Projects", path: "/projects" },
  { name: "Services", path: "/services" },
  { name: "Experience", path: "/experience" },
  { name: "Skills", path: "/skills" },
  { name: "About", path: "/about" },
] as const;

export type RouteMeta = { title: string; description: string; noindex?: boolean };

/** Titles stay under about 60 characters and descriptions under about 160, so Google shows them whole. */
export const ROUTE_SEO: Record<string, RouteMeta> = {
  "/": {
    title: "Shivanshu Nigam | Full-Stack Engineer, AI & Automation",
    description: SITE.description,
  },
  "/projects": {
    title: "React, Next.js & Node.js Projects | Shivanshu Nigam",
    description:
      "Web projects by Shivanshu Nigam: travel booking, rooftop solar, resort bookings, AI governance and online stores. See the part I built in each.",
  },
  "/services": {
    title: "Full-Stack, AI Agent & n8n Automation Services | S. Nigam",
    description:
      "Hire a full-stack developer in India for web apps, SaaS products, AI agents, chatbots, n8n and WhatsApp automation, API integrations and deployment.",
  },
  "/experience": {
    title: "Full-Stack Developer Experience | Shivanshu Nigam",
    description:
      "3+ years building travel, hospitality, energy and public-sector platforms at Travelodeal, 200OK Solutions and AHAsolar Technologies.",
  },
  "/skills": {
    title: "Skills: React, Next.js, Node.js, AWS, AI | Shivanshu Nigam",
    description:
      "The languages, frameworks, databases, cloud tools and AI automation tools I work with, and the projects where I used them.",
  },
  "/about": {
    title: "About Shivanshu Nigam | Software Engineer in Ahmedabad",
    description:
      "Full-stack software engineer with an MCA from Vellore Institute of Technology and 3+ years building travel, energy and AI products.",
  },
  "/contact": {
    title: "Contact Shivanshu Nigam | Hire a Full-Stack Developer",
    description:
      "Tell me about your web app, SaaS product, AI agent or automation project. Email, call or send a message to Shivanshu Nigam in Ahmedabad, India.",
  },
};
