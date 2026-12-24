export interface SkillGroup {
  name: string;
  used: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    name: "Frontend",
    used: "Used for booking interfaces at Travelodeal and solar applications at AHAsolar.",
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Material UI", "HTML5", "CSS3"],
  },
  {
    name: "Backend",
    used: "Used for 40+ REST APIs at AHAsolar and the resort booking system at 200OK Solutions.",
    skills: ["Node.js", "Express.js", "REST APIs", "Microservices", "Sequelize", "JWT", "OAuth 2.0", "Role-based access"],
  },
  {
    name: "AI and automation",
    used: "Used for client workflows, AI agents, chatbots and AI features inside web applications.",
    skills: ["AI agents", "Chatbots", "AI integration", "n8n", "WhatsApp automation", "Webhooks", "Scheduled jobs"],
  },
  {
    name: "Databases",
    used: "Used to cut query time by 25% across more than 1 million records.",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Query optimisation", "Stored procedures"],
  },
  {
    name: "Cloud and deployment",
    used: "Used for staging and production releases at Travelodeal and CI/CD at 200OK Solutions.",
    skills: ["AWS (EC2, S3, Lambda)", "Google Cloud", "Docker", "Nginx", "PM2", "Linux", "GitHub Actions", "Bitbucket Pipelines"],
  },
  {
    name: "Integrations and analytics",
    used: "Used for maps and tracking at Travelodeal and payments at 200OK Solutions.",
    skills: ["Google Maps API", "Stripe", "Razorpay", "Google Tag Manager", "Google Analytics 4"],
  },
  {
    name: "Testing",
    used: "Part of pre-release checks before production deployments.",
    skills: ["Jest", "Unit testing", "Integration testing", "API testing", "Postman"],
  },
  {
    name: "Other languages",
    used: "I also work in these when a project needs them.",
    skills: ["Python", "C++", "Go", "SQL"],
  },
];
