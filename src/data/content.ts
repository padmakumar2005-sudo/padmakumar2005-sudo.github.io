export const person = {
  name: "Padmakumar A",
  firstName: "Padmakumar",
  title: "Senior Engagement Manager",
  taglines: [
    "22 Years in Engineering Services",
    "Building Bridges Between Japan & Global Engineering",
    "Bilingual Business Consultant in Tokyo",
    "Turning Complex Technology Into Strategic Growth",
  ],
  bio: "A bilingual engagement leader based in Tokyo with over two decades at the intersection of Japanese industry and global engineering. I help organizations navigate the cultural and technical complexity of doing serious business in Japan — building teams, closing deals, and delivering outcomes across Automotive, Rail, Healthcare, and Hitech.",
  location: "Tokyo, Japan",
  locationJp: "東京",
  email: "padmakumar2005@gmail.com",
  phone: "+81-90-1888-2555",
  address: "Ojima 6-14-4-202, Koto-ku, Tokyo 136-0072",
};

export const stats = [
  { value: 22, suffix: "+", label: "Years in Engineering" },
  { value: 5, suffix: "", label: "Industries Served" },
  { value: 50, prefix: "$", suffix: "M+", label: "Revenue Influenced" },
];

export const experiences = [
  {
    id: "quest",
    company: "Quest Global Japan",
    initials: "QG",
    role: "Senior Engagement Manager",
    period: "2014 – Present",
    current: true,
    bullets: [
      "Built the Japan team from the ground up — grew to 25 members",
      "Manages a 100+ member cross-functional engineering organization across Automotive and Rail",
      "Drives new business in Software, IoT, and Digital services across Japan",
      "Leads cross-functional proposal teams responding to strategic customer needs",
    ],
  },
  {
    id: "nihon-nest",
    company: "Nihon NeST Corporation",
    initials: "NN",
    role: "Practice Manager",
    period: "2009 – 2014",
    current: false,
    bullets: [
      "Designated NVIDIA Technical Contact Manager for Japan — bridged GPU capabilities to market",
      "Developed sales collateral for Software, Algorithm, and GPU computing solutions",
      "Expanded the practice into Healthcare, Hitech, and Automotive verticals",
    ],
  },
  {
    id: "nest",
    company: "NeST",
    initials: "NT",
    role: "Onsite Manager",
    period: "2000 – 2009",
    current: false,
    bullets: [
      "Onsite engineering bridge for a major analytical instrument OEM in Japan",
      "Coordinated between Japanese client expectations and offshore delivery teams",
      "Expanded scope from core instrumentation into Medical and Semiconductor domains",
    ],
  },
];

export const portfolio = [
  {
    id: "10m-deals",
    metric: "$10M",
    headline: "Five Enterprise Deals Closed",
    period: "2014 – 2022",
    industry: "Automotive / Rail",
    story:
      "Over eight years, built the relationships and trust required to close five independent $10M engagements — each requiring multi-year cultivation with Japanese decision-makers in an industry where foreign engineering firms rarely earn that level of access.",
  },
  {
    id: "japan-team",
    metric: "25",
    headline: "Built a Japan Team from Zero",
    period: "2014 – Present",
    industry: "Organizational",
    story:
      "Arrived at Quest Global Japan when the local presence was a footprint, not a team. Systematically recruited, onboarded, and developed 25 local professionals — creating the operational foundation that made all subsequent enterprise wins possible.",
  },
  {
    id: "healthcare-hitech",
    metric: "10+",
    headline: "Healthcare & Hitech Pipeline Created",
    period: "2009 – 2014",
    industry: "Healthcare / Hitech",
    story:
      "Identified Healthcare and Hitech as underserved verticals in Japan and built the pipeline from scratch at Nihon NeST. Closed more than 10 qualified leads, permanently expanding the company's addressable market beyond its traditional base.",
  },
  {
    id: "gpu-nvidia",
    metric: "GPU",
    headline: "NVIDIA Technical Interface for Japan",
    period: "2009 – 2014",
    industry: "Semiconductor / AI",
    story:
      "Served as the designated NVIDIA Technical Contact Manager for Japan — translating complex GPU architecture and AI workload capabilities into the business context that Japanese engineering buyers needed to evaluate, trust, and procure.",
  },
  {
    id: "100-team",
    metric: "100+",
    headline: "Leading a 100-Member Global Organization",
    period: "2014 – Present",
    industry: "Delivery Leadership",
    story:
      "Manages 100+ engineers spanning multiple geographies — aligning delivery timelines, customer expectations, and technical outcomes in a high-context Japanese business environment where precision and trust are non-negotiable.",
  },
];

export const skills = {
  strategic: [
    "Stakeholder Management",
    "Customer Negotiation",
    "Business Development",
    "Team Leadership",
    "Cross-Cultural Communication",
    "P&L Ownership",
    "Account Management",
  ],
  domains: [
    "Automotive",
    "Rail",
    "Healthcare",
    "Hitech",
    "Software Engineering",
    "AI / Algorithm",
    "IoT",
    "Digital Transformation",
    "GPU Computing",
  ],
  credentials: [
    {
      label: "JLPT N2",
      description: "Business Japanese",
      accent: "gold" as const,
      detail: "日本語能力試験",
    },
    {
      label: "Executive MBA",
      description: "SP Jain School of Global Management",
      accent: "violet" as const,
      detail: "In Progress",
    },
    {
      label: "M.Tech",
      description: "Computer & Information Science",
      accent: "violet" as const,
      detail: "Cochin University, 2000",
    },
    {
      label: "B.Tech",
      description: "Electrical & Electronics Engineering",
      accent: "violet" as const,
      detail: "University of Calicut, 1998",
    },
  ],
};
