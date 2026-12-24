export interface Service {
  id: string;
  name: string;
  short: string;
  description: string;
  includes: string[];
  proof?: { label: string; path: string };
}

export const services: Service[] = [
  {
    id: "ai-agents",
    name: "AI agents and chatbots",
    short: "Assistants that answer questions, look things up and complete tasks inside your product.",
    description:
      "I build AI agents and chatbots around a job you already do by hand, such as answering customers or sorting enquiries. I also add AI features to existing web applications.",
    includes: ["AI agents connected to your tools", "Customer and internal chatbots", "AI features inside web apps"],
  },
  {
    id: "workflow-automation",
    name: "n8n and WhatsApp automation",
    short: "Workflows that move data between your tools, so nobody has to copy and paste it.",
    description:
      "I map the process first, then automate the repetitive steps with n8n, APIs and scheduled jobs. At AHAsolar, one automated check processed 450,000 records a month and saved 30+ hours of manual work.",
    includes: ["n8n workflows", "WhatsApp business automation", "Scheduled jobs and data checks"],
    proof: { label: "Read about the automated checks", path: "/projects/pm-surya-ghar" },
  },
  {
    id: "full-stack-development",
    name: "Full-stack web development",
    short: "Complete web applications: interface, APIs, database and deployment.",
    description:
      "One engineer for the whole product. I build the interface in React or Next.js, the APIs in Node.js, and the database in MySQL, PostgreSQL or MongoDB.",
    includes: ["React and Next.js frontends", "Node.js and Express APIs", "Database design and tuning"],
    proof: { label: "See the Travelodeal work", path: "/projects/travelodeal" },
  },
  {
    id: "saas-development",
    name: "SaaS product development",
    short: "First versions and new features for subscription and multi-user products.",
    description:
      "I help founders turn an idea into a working product: user roles, sign-in, dashboards, payments and the admin tools you need to run it.",
    includes: ["User accounts and roles", "Stripe and Razorpay payments", "Dashboards and admin tools"],
    proof: { label: "See the resort booking system", path: "/projects/manor-ashbury-resorts" },
  },
  {
    id: "integrations-deployment",
    name: "API integration and deployment",
    short: "Connecting third-party services, then releasing and supporting the result.",
    description:
      "I integrated 50+ APIs at Travelodeal and supported releases across staging and production. I can do the same for payments, maps, analytics and internal systems.",
    includes: ["Payment, maps and analytics APIs", "AWS, Docker, Nginx and Linux", "CI/CD and production support"],
    proof: { label: "See my experience", path: "/experience" },
  },
];

/** Shown on the services page and used for FAQPage structured data. Both must match. */
export const faqs = [
  {
    question: "What kind of projects do you take on?",
    answer:
      "Web applications, SaaS products, AI agents, chatbots and workflow automation. I have worked on travel, hospitality, energy, public-sector, healthcare and finance projects.",
  },
  {
    question: "Which technologies do you use?",
    answer:
      "React, Next.js and TypeScript for the interface, Node.js and Express for the APIs, and MySQL, PostgreSQL or MongoDB for the data. I use n8n for workflow automation.",
  },
  {
    question: "Can I hire you full time or for one project?",
    answer: "Either. I am available for full-time software engineering roles and for freelance client projects.",
  },
  {
    question: "Can you work with clients outside India?",
    answer:
      "Yes. I am based in Ahmedabad and have worked on products for the UK, the US and Australia, as well as India.",
  },
  {
    question: "Can you add AI to a product I already have?",
    answer:
      "Yes. I can add a chatbot, an AI agent or a single AI feature to an existing web application, or connect your current tools with an n8n workflow.",
  },
  {
    question: "Do you handle deployment as well as development?",
    answer:
      "Yes. I work with AWS, Docker, Nginx, Linux and CI/CD pipelines, and I have supported releases and fixes in production.",
  },
  {
    question: "How do we start?",
    answer:
      "Send me a message with what you want to build, who will use it and when you need it. I will reply with questions or a suggested first step.",
  },
] as const;
