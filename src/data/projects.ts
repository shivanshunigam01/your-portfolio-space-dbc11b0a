export interface FeaturedProject {
  slug: string;
  name: string;
  /** What it is, in a few words */
  kind: string;
  url: string;
  /** Employer or client context */
  context: string;
  role: string;
  summary: string;
  /** What the product does */
  about: string;
  /** What Shivanshu worked on. Only confirmed work belongs here. */
  work: string[];
  stack: string[];
  /** Panel colour. Keep it dark enough for white text */
  color: string;
  image: { base: string; large: number; width: number; height: number; alt: string };
  note?: string;
  seo: { title: string; description: string };
}

const shot = (base: string, alt: string) => ({ base, large: 1280, width: 1280, height: 800, alt });

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "travelodeal",
    name: "Travelodeal",
    kind: "UK holiday booking platform",
    url: "https://www.travelodeal.co.uk/",
    context: "Built at Travelodeal Holidays",
    role: "Software Engineer",
    summary:
      "Map-based hotel discovery across 12,000+ listings, and the booking interfaces for flights, hotels and cruises.",
    about:
      "Travelodeal sells holiday packages, hotels and cruises to UK travellers. Customers search by destination, airport, date and number of guests, then compare deals and book online.",
    work: [
      "Built the Google Maps hotel discovery module: 12,000+ hotels across 10,000+ destinations, with marker clustering, viewport-based filtering and location search.",
      "Built responsive, search-friendly booking interfaces for Flight + Hotel, Hotel Only and Cruise, including dynamic pricing.",
      "Integrated 50+ APIs for travel content, third-party services and booking steps.",
      "Set up 32+ Google Tag Manager tags to measure the booking journey.",
      "Supported AWS releases to staging and production, from pre-release testing to production fixes.",
    ],
    stack: ["React.js", "Next.js", "Google Maps API", "REST APIs", "AWS", "CI/CD", "Google Tag Manager"],
    color: "#641f9c",
    image: shot("travelodeal", "Travelodeal home page with flight, hotel and cruise search"),
    seo: {
      title: "Travelodeal: Holiday Booking Platform | Shivanshu Nigam",
      description:
        "How I built map-based discovery for 12,000+ hotels and booking interfaces for flights, hotels and cruises at Travelodeal, with React and Next.js.",
    },
  },
  {
    slug: "pm-surya-ghar",
    name: "PM Surya Ghar",
    kind: "Rooftop solar workflows",
    url: "https://pmsuryaghar.gov.in/",
    context: "Built at AHAsolar Technologies",
    role: "Software Development Engineer",
    summary:
      "40+ REST APIs and React applications for the vendors, electricity distributors and consumers in India's rooftop solar scheme.",
    about:
      "PM Surya Ghar is India's national rooftop solar scheme. Homeowners apply for a solar installation and subsidy, vendors carry out the work, and electricity distributors approve it.",
    work: [
      "Designed 40+ REST APIs in Node.js and Express.js for three user roles, handling 10,000+ requests a day.",
      "Built React.js and Material UI applications for vendor, distributor and consumer workflows on a platform serving 500,000+ users.",
      "Automated solar module serial-number checks: 450,000 records a month, saving 30+ hours of manual work.",
      "Cut database query time by 25% across more than 1 million records.",
    ],
    stack: ["React.js", "Material UI", "Node.js", "Express.js", "MySQL", "Sequelize"],
    color: "#a84300",
    image: {
      base: "pm-surya-ghar",
      large: 1280,
      width: 1280,
      height: 800,
      alt: "Illustration of a rooftop solar panel under the sun",
    },
    note: "I worked on these workflows as an AHAsolar employee. I am not affiliated with the government, and the national portal involves other companies too.",
    seo: {
      title: "PM Surya Ghar Solar Workflows | Shivanshu Nigam",
      description:
        "The REST APIs and React applications I built at AHAsolar for PM Surya Ghar rooftop solar workflows: 40+ APIs, three user roles, 10,000+ requests a day.",
    },
  },
  {
    slug: "manor-ashbury-resorts",
    name: "Manor & Ashbury Resorts",
    kind: "Resort website and booking system",
    url: "https://www.manorandashburyresorts.co.uk/",
    context: "Built at 200OK Solutions",
    role: "Full Stack Developer",
    summary:
      "The WordPress website, and a separate booking and guest-management system covering 70+ activities with Stripe payments.",
    about:
      "The Manor and The Ashbury are two resorts in Devon, UK. Guests book a stay, then choose from golf, crafts, spa and sports across both properties.",
    work: [
      "Worked on the resorts' public WordPress website.",
      "Developed a separate booking and guest-management system in React.js, Node.js and SQL.",
      "Built reservation and guest workflows for 70+ activities, from discovery to booking.",
      "Integrated Stripe payments across both properties.",
      "Set up CI/CD with Bitbucket Pipelines and improved SQL query performance.",
    ],
    stack: ["React.js", "Node.js", "SQL", "WordPress", "PHP", "Stripe", "Bitbucket Pipelines"],
    color: "#3f5f2e",
    image: shot("manor-ashbury-resorts", "Manor and Ashbury Resorts home page with stay search"),
    seo: {
      title: "Manor & Ashbury Resort Booking System | Shivanshu Nigam",
      description:
        "A resort booking and guest-management system for two UK resorts: 70+ activities, Stripe payments and CI/CD, built with React, Node.js and SQL.",
    },
  },
  {
    slug: "gczma-goa",
    name: "GCZMA",
    kind: "Goa environmental clearance portal",
    url: "https://www.gczma.in/",
    context: "Built at AHAsolar Technologies",
    role: "Software Development Engineer",
    summary:
      "Frontend, backend, deployment and support for a single portal covering coastal, event and noise permissions.",
    about:
      "The portal brings Goa's environmental permissions into one place. Applicants submit documents, pay fees and follow their application online, instead of dealing with each office separately.",
    work: [
      "Built frontend screens for the application journeys.",
      "Developed backend APIs behind them.",
      "Handled deployment, fixes and production support.",
    ],
    stack: ["React.js", "Material UI", "Node.js", "REST APIs"],
    color: "#0a5cad",
    image: shot("gczma-goa", "GCZMA portal home page for Goa environmental permissions"),
    note: "I worked on this portal as an AHAsolar employee. I am not affiliated with the Government of Goa.",
    seo: {
      title: "GCZMA: Goa Clearance Portal | Shivanshu Nigam",
      description:
        "My frontend, backend, deployment and support work at AHAsolar on GCZMA, Goa's online portal for coastal, event and noise permissions.",
    },
  },
  {
    slug: "gcrai",
    name: "GCRAI",
    kind: "AI governance and assessment platform",
    url: "https://graiceaudit.ai/login",
    context: "Client project",
    role: "Developer",
    summary:
      "A platform where organisations have their AI governance assessed, with invitation-based access.",
    about:
      "GCRAI helps organisations assess how responsibly they build and use AI. Each organisation is invited, signs in and works through its own assessments.",
    work: [
      "Worked on the assessment platform as a client project.",
      "The product is private: accounts are created by invitation, so only the sign-in page is public.",
    ],
    stack: ["Next.js", "React.js"],
    color: "#00696e",
    image: shot("gcrai", "GCRAI assessment platform sign-in page"),
    seo: {
      title: "GCRAI: AI Governance Platform | Shivanshu Nigam",
      description:
        "GCRAI is an AI governance and assessment platform with invitation-based access, built with Next.js as a client project.",
    },
  },
  {
    slug: "travoluxury",
    name: "Travoluxury",
    kind: "Luxury travel and cruises",
    url: "https://www.travoluxury.com/",
    context: "Built at Travelodeal Holidays",
    role: "Frontend Developer",
    summary: "Frontend development for a US luxury travel site powered by Travelodeal.",
    about:
      "Travoluxury sells tailored holidays and ocean, river and expedition cruises to US travellers. Visitors search by travel style, destination and month.",
    work: ["Developed frontend features in Next.js and React.js for the US luxury travel site."],
    stack: ["Next.js", "React.js"],
    color: "#7a591a",
    image: shot("travoluxury", "Travoluxury home page with luxury vacation search"),
    seo: {
      title: "Travoluxury: Luxury Travel Site | Shivanshu Nigam",
      description:
        "Next.js frontend development for Travoluxury, a US luxury travel and cruise website powered by Travelodeal.",
    },
  },
  {
    slug: "nanak-migration",
    name: "Nanak Migration",
    kind: "Australian migration agency",
    url: "https://www.nanakmigration.com.au/",
    context: "Client project",
    role: "Developer",
    summary:
      "A migration agency website with consultation booking, visa pathways and a points calculator.",
    about:
      "Nanak Migration Group is a registered migration agency with offices in Melbourne, Geelong and Perth. The site helps people understand their visa options before they speak to an agent.",
    work: [
      "Worked on the agency website in Next.js.",
      "Included consultation booking, a points calculator and visa pathways for skilled, student, partner and employer-sponsored applicants.",
    ],
    stack: ["Next.js", "React.js", "SEO"],
    color: "#2140a8",
    image: shot("nanak-migration", "Nanak Migration Group home page for registered migration agents"),
    seo: {
      title: "Nanak Migration Agency Website | Shivanshu Nigam",
      description:
        "A Next.js website for an Australian migration agency, with consultation booking, visa pathways and a points calculator.",
    },
  },
  {
    slug: "twinklingz",
    name: "Twinklingz",
    kind: "Online jewellery store",
    url: "https://twinklingz.com/",
    context: "Freelance project",
    role: "Freelance Developer",
    summary:
      "A fashion jewellery shop with product categories, a cart, customer accounts and Razorpay payments.",
    about:
      "Twinklingz by Priya Kaur sells necklaces, earrings, bracelets, rings and traditional wear online. Shoppers browse by category or collection, save favourites, and add pieces to their cart without leaving the page.",
    work: [
      "Worked on the online store as a freelance project, using Node.js and MongoDB.",
      "The shop includes categories, collections, quick add to cart, customer accounts and seasonal offers.",
      "Payments run through Razorpay.",
    ],
    stack: ["JavaScript", "Node.js", "MongoDB", "Razorpay"],
    color: "#8a2f49",
    image: shot("twinklingz", "Twinklingz jewellery store home page"),
    seo: {
      title: "Twinklingz: Online Jewellery Store | Shivanshu Nigam",
      description:
        "Twinklingz is an online fashion jewellery store with categories, cart, customer accounts and Razorpay payments, built with Node.js and MongoDB.",
    },
  },
];

export interface ClientProject {
  name: string;
  sector: string;
  description: string;
  stack: string;
  url: string;
  image: string;
}

/** Descriptions and platforms checked against the live sites on 24 December 2026. */
export const clientProjects: ClientProject[] = [
  {
    name: "TeacherPoint",
    sector: "Education",
    description: "Tutoring marketplace where students find tutors, browse courses and post requirements.",
    stack: "Next.js",
    url: "https://www.teacherpoint.org/",
    image: "teacherpoint",
  },
  {
    name: "GeoPerfumes",
    sector: "Online store",
    description: "Indian perfume shop with fragrance collections, product ratings, a cart and discount codes.",
    stack: "React.js",
    url: "https://www.geoperfumes.com/",
    image: "geoperfumes",
  },
  {
    name: "Yuktii International",
    sector: "Logistics",
    description: "Export and logistics company website covering sea, air and customs services, with quote requests.",
    stack: "React.js",
    url: "https://www.yuktiinternational.com/",
    image: "yuktii-international",
  },
  {
    name: "Narayan Consultancy",
    sector: "International trade",
    description: "Website for a customs clearance and import-export consultancy, with services and quote requests.",
    stack: "React.js",
    url: "https://www.narayanconsultancy.in/",
    image: "narayan-consultancy",
  },
  {
    name: "Zentroverse",
    sector: "Business software",
    description: "Website for a growth company offering CRM, ERP, WhatsApp automation and marketing.",
    stack: "React.js",
    url: "https://www.zentroverse.com/",
    image: "zentroverse",
  },
  {
    name: "ZentroSure",
    sector: "Vehicle inspection",
    description: "Vehicle inspection, certification and valuation, with online inspection booking.",
    stack: "React.js",
    url: "https://www.zentrosure.com/",
    image: "zentrosure",
  },
  {
    name: "CA Shivanand",
    sector: "Finance",
    description: "Business and startup valuation services, with calculators and consultation booking.",
    stack: "React.js",
    url: "https://cashivanand.com/",
    image: "ca-shivanand",
  },
  {
    name: "Nanak Accountants",
    sector: "Accounting",
    description: "Tax, accounting and SMSF services for individuals and small businesses in Australia.",
    stack: "WordPress",
    url: "https://nanakaccountants.com.au/",
    image: "nanak-accountants",
  },
  {
    name: "T.R.U.E. Hospitals",
    sector: "Healthcare",
    description: "Hospital website in Gurugram with departments, doctors and appointment requests.",
    stack: "WordPress",
    url: "https://truehospitals.com/",
    image: "true-hospitals",
  },
  {
    name: "Neuro Vihar",
    sector: "Healthcare",
    description: "Neuro care and rehabilitation centre website covering services, doctors and diagnostics.",
    stack: "React.js",
    url: "https://neuro-vihar-digital-58.vercel.app/",
    image: "neuro-vihar",
  },
  {
    name: "Luxury Bus Rental",
    sector: "Transport",
    description: "Corporate transport and bus hire across India, with quote requests by city and vehicle.",
    stack: "React.js",
    url: "https://www.luxurybusrental.in/",
    image: "luxury-bus-rental",
  },
  {
    name: "Punya Auto Wheels",
    sector: "Automotive",
    description: "Tata commercial vehicle dealer in Bihar: vehicle range, service, finance and enquiries.",
    stack: "React.js",
    url: "https://www.punyaautowheels.com/",
    image: "punya",
  },
  {
    name: "Vikramshila Automobiles",
    sector: "Automotive",
    description: "Tata Motors commercial vehicle dealer with a product catalogue and test-drive booking.",
    stack: "React.js",
    url: "https://www.vikramshilaautomobiles.com/",
    image: "vikramshila",
  },
  {
    name: "Patliputra Group",
    sector: "Automotive",
    description: "JCB, Ashok Leyland and Switch EV dealer group, with finance and used-machine listings.",
    stack: "React.js",
    url: "https://patliputragroup.com/",
    image: "patliputragroup",
  },
  {
    name: "ZForce EV",
    sector: "Electric vehicles",
    description: "Electric rickshaw range with price enquiries and finance information.",
    stack: "React.js",
    url: "https://www.zforceev.com/",
    image: "zforceev",
  },
  {
    name: "Derxo",
    sector: "Online pharmacy",
    description: "Online store where customers search medicines and compare prices.",
    stack: "Shopify",
    url: "https://www.derxo.com/",
    image: "derxo",
  },
];
