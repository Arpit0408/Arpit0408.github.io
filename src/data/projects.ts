import { getRepoDescriptions, repoPreviewImage, repoUrl } from "./github";

export interface PortfolioProject {
  repo: string; // Unique slug / GitHub repo name
  title: string;
  description: string;
  techTags: string[];
  liveUrl?: string;
  // "Live" for a running app, "Demo" for a recorded video or post.
  liveLabel?: "Live" | "Demo";
  // Source link when it isn't the repo root (e.g. a folder inside a repo).
  sourceUrl?: string;
  // Set false for private/client projects or projects without a public repo link yet.
  hasGithubRepo?: boolean;
  numbers?: string[];
  portfolio?: boolean;
  // Screenshot in /public/projects/.
  image?: string;
  video?: string;
  featured?: boolean;
  // One-line traction / Lighthouse stat shown on the featured card.
  highlight?: string;
}

export const projects: PortfolioProject[] = [
  {
    repo: "noormedicare",
    image: "/projects/noormedicare.jpg",
    featured: true,
    highlight: "99 Desktop · 84 Mobile Performance · 100 SEO (Lighthouse)",
    title: "NoorMedicare",
    description:
      "Full-stack healthcare travel web app with an admin panel, built with Next.js, TypeScript (TSX), MERN stack, Tailwind CSS, and Nodemailer. Fully responsive and hosted on Hostinger.",
    techTags: ["Next.js", "TypeScript", "MERN", "Tailwind CSS", "Nodemailer"],
    liveUrl: "https://noormedicare.com/",
    hasGithubRepo: false,
    portfolio: true,
  },
  {
    repo: "immunefiles",
    image: "/projects/immunefiles.jpg",
    highlight: "95 Desktop · 79 Mobile Performance · 92 SEO (Lighthouse)",
    title: "ImmuneFiles",
    description:
      "Privacy-first secure file sharing and real-time PII masking web app built with Next.js, TypeScript (TSX), Tailwind CSS, Framer Motion animations, and Nodemailer.",
    techTags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Nodemailer"],
    liveUrl: "https://immunefiles.com/",
    hasGithubRepo: false,
    portfolio: true,
  },
  {
    repo: "gmail-extension",
    title: "Gmail Extension",
    description:
      "Browser extension built at PrudentBit to extend Gmail workflows directly inside the inbox.",
    techTags: ["Browser Extension", "TypeScript", "Chrome APIs"],
    hasGithubRepo: false,
    portfolio: true,
  },
  {
    repo: "mern-chat-app",
    title: "Real-Time Chat App",
    description:
      "Full-stack MERN chat application supporting both 1-on-1 direct messaging and group chat.",
    techTags: ["MongoDB", "Express.js", "React", "Node.js"],
    hasGithubRepo: false,
    portfolio: true,
  },
  {
    repo: "mern-ecommerce",
    title: "Full-Stack E-Commerce",
    description:
      "End-to-end full-stack e-commerce web application built with the MERN stack.",
    techTags: ["MongoDB", "Express.js", "React", "Node.js"],
    hasGithubRepo: false,
    portfolio: true,
  },
];

export type ResolvedProject = PortfolioProject & { githubUrl?: string; image?: string };

export const sourceUrl = (project: PortfolioProject): string | undefined => {
  if (project.sourceUrl) return project.sourceUrl;
  if (project.hasGithubRepo === false) return undefined;
  return repoUrl(project.repo);
};

export const getProjects = async (): Promise<ResolvedProject[]> => {
  const hasAnyGithubRepo = projects.some((project) => project.hasGithubRepo !== false);
  const descriptions = hasAnyGithubRepo ? await getRepoDescriptions() : new Map<string, string>();

  return projects.map((project) => ({
    ...project,
    description:
      project.hasGithubRepo !== false
        ? descriptions.get(project.repo.toLowerCase()) ?? project.description
        : project.description,
    githubUrl: sourceUrl(project),
    image: project.image ?? (project.hasGithubRepo !== false ? repoPreviewImage(project.repo) : undefined),
  }));
};
