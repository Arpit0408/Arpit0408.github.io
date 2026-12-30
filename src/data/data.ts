export const data = {
  name: "Arpit Paliwal",
  headline: "Frontend Engineer building full-stack MERN & Next.js apps.",
  shortBio:
    "Frontend Engineer working at PrudentBit with Next.js, TypeScript (TSX), Tailwind CSS, and the MERN stack. I build responsive web apps, admin panels, and browser extensions.",
  currentlyBuilding:
    "Building production web apps, browser extensions, and optimizing Core Web Vitals.",
  location: "Noida, India",
  availability: "Available for work",
  email: "paliwalarpit180@gmail.com",

  socialLinks: {
    github: "https://github.com/Arpit0408",
    githubHandle: "@Arpit0408",
    twitter: "",
    linkedin: "https://www.linkedin.com/in/arpit-paliwal-47b660248/",
    medium: "https://medium.com/@paliwalarpit180",
    portfolio: "https://arpit0408.github.io/",
  },

  resume: {
    url: "/arpit.pdf",
    updated: "Dec 2026",
  },

  // Tall card on the right. The lead's second half is emphasised; **text** in a paragraph is highlighted.
  bio: {
    lead: "I'm a frontend engineer who ships responsive full-stack web apps,",
    leadEmphasis: "focused on clean UI and fast performance.",
    paragraphs: [
      "Currently working as a **Frontend Engineer at PrudentBit** (since Apr 2026), building production web applications, admin panels, and browser extensions.",
      "I work across **Next.js, TypeScript (TSX), Tailwind CSS, and the MERN stack**, with hands-on experience in Framer Motion, Nodemailer, and Hostinger deployments.",
      "Completed **BCA from CSJM University (2022–2025)** and also exploring AI workflows with LLM agents, tool calling, OpenAI/Gemini APIs, LiveKit, Playwright, RAG, and E2B.",
    ],
  },

  experience: [
    {
      company: "PrudentBit",
      role: "Frontend Engineer",
      period: "Apr 2026 – Present",
      summary:
        "Built NoorMedicare (full-stack web app + admin panel hosted on Hostinger; 99 Desktop / 84 Mobile Lighthouse Performance, 100 SEO), ImmuneFiles (Next.js, TSX, Tailwind, Framer Motion, Nodemailer; 95 Desktop / 79 Mobile Performance), and a Gmail browser extension.",
    },
  ],

  tweets: [] as string[],
};

export type Experience = (typeof data.experience)[number];
