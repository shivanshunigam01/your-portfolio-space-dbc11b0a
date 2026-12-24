export interface Job {
  company: string;
  role: string;
  period: string;
  place: string;
  summary: string;
  points: string[];
  stack: string[];
  /** Slugs from featuredProjects */
  projects: string[];
}

/** Dates match the CV and LinkedIn. Keep all three in step. */
export const jobs: Job[] = [
  {
    company: "Travelodeal Holidays",
    role: "Software Engineer",
    period: "October 2025 to November 2026",
    place: "Ahmedabad, India",
    summary: "Full-stack work on a UK holiday booking platform covering flights, hotels and cruises.",
    points: [
      "Built an interactive Google Maps module for 12,000+ hotels across 10,000+ destinations, with clustering, viewport filtering and location search.",
      "Built responsive booking interfaces for Flight + Hotel, Hotel Only and Cruise, including dynamic pricing.",
      "Integrated 50+ APIs and configured 32+ Google Tag Manager tags across the booking journey.",
      "Supported AWS releases across staging and production, including CI/CD, testing and production fixes.",
    ],
    stack: ["React.js", "Next.js", "Google Maps API", "REST APIs", "AWS", "CI/CD"],
    projects: ["travelodeal", "travoluxury"],
  },
  {
    company: "200OK Solutions",
    role: "Full Stack Developer",
    period: "April 2025 to October 2025",
    place: "Ahmedabad, India",
    summary: "Website, booking and guest-management work for two resort properties in Devon, UK.",
    points: [
      "Developed a booking and guest-management system separate from the resorts' WordPress website, which I also worked on.",
      "Built reservation and guest workflows for 70+ activities, from discovery to booking.",
      "Integrated Stripe payments across both properties.",
      "Set up CI/CD with Bitbucket Pipelines and improved SQL query performance.",
    ],
    stack: ["React.js", "Node.js", "SQL", "WordPress", "PHP", "Stripe"],
    projects: ["manor-ashbury-resorts"],
  },
  {
    company: "AHAsolar Technologies",
    role: "Software Development Engineer",
    period: "September 2023 to April 2025",
    place: "Ahmedabad, India",
    summary: "Full-stack development on energy and public-sector platforms, from APIs to production support.",
    points: [
      "Designed 40+ REST APIs for PM Surya Ghar workflows, supporting three user roles and 10,000+ requests a day.",
      "Built React.js and Material UI applications on a platform serving 500,000+ users.",
      "Created 7 modules for BSES Rajdhani: leads, feasibility, work execution, meter installation and subsidies.",
      "Automated serial-number checks for 450,000 records a month, saving 30+ hours of manual work.",
      "Reduced query time by 25% across more than 1 million records.",
    ],
    stack: ["React.js", "Material UI", "Node.js", "Express.js", "MySQL", "Sequelize"],
    projects: ["pm-surya-ghar", "gczma-goa"],
  },
  {
    company: "Scale AI",
    role: "AI Trainer",
    period: "November 2022 to August 2023",
    place: "Remote, freelance",
    summary: "Trained and evaluated AI model responses.",
    points: [
      "Reviewed model outputs for accuracy and quality.",
      "Scored responses against multiple criteria and gave structured feedback.",
      "Identified recurring errors to make responses more consistent.",
    ],
    stack: ["AI evaluation", "Python"],
    projects: [],
  },
];

export const education = [
  {
    degree: "Master of Computer Applications",
    school: "Vellore Institute of Technology",
    period: "2022 to 2024",
    result: "CGPA 8.38 out of 10, top 10% of 150 students",
  },
  {
    degree: "Bachelor of Computer Applications",
    school: "Awadhesh Pratap Singh University",
    period: "2019 to 2022",
    result: "78%",
  },
] as const;
