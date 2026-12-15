/*
  Everything you'll want to edit lives here: links, highlights and projects.
  Swap the placeholder values (marked TODO) for your own.
*/

export const links = {
  email: "mailto:you@example.com", // TODO: your email
  linkedin: "https://www.linkedin.com/in/aashita-jain9/",
  github: "https://github.com/aashitajain09",
  devpost: "https://devpost.com/jainaashita109",
  resume: "/resume.pdf", // replace public/resume.pdf with your real resume
};

export type Accent = "sage" | "coral" | "mustard" | "dusty";

export type Highlight = {
  id: string;
  title: string;
  role: string;
  icon: "plane" | "sparkles" | "trending";
  accent: Accent;
  /* Personal photo for the card, e.g. "/highlights/southwest.jpg" (put files in public/highlights/). */
  image?: string;
  imageAlt: string;
  summary: string;
  points?: string[];
  cta?: { label: string; href: string };
};

export const highlights: Highlight[] = [
  {
    id: "southwest",
    title: "Southwest Airlines",
    role: "Technology Intern",
    icon: "plane",
    accent: "dusty",
    image: "/highlights/southwest.jpg",
    imageAlt: "Aashita at Southwest Airlines",
    summary:
      "I spent my summer in Dallas helping ensure smooth, reliable travel experiences for millions of Southwest passengers. Beyond the technical work, I gained invaluable mentorship from airline leadership while growing in a fast-paced, people-first culture.",
  },
  {
    id: "girl-math-stocks",
    title: "Girl Math Stocks",
    role: "Featured project",
    icon: "trending",
    accent: "mustard",
    image: "/highlights/girl-math-stocks.svg",
    imageAlt: "Girl Math Stocks project",
    summary:
      "A full-stack web app that spotlights women-owned companies and teaches stock investing concepts.",
    points: [
      "React and Next.js front end",
      "Node.js / Express and Spring Boot services",
    ],
    cta: { label: "See the project", href: "#girl-math-stocks" },
  },
  {
    id: "laksh",
    title: "UTD Laksh",
    role: "Manager",
    icon: "sparkles",
    accent: "coral",
    image: "/highlights/laksh.jpg",
    imageAlt: "Aashita with UTD Laksh",
    summary: "Manager of UTD Laksh, keeping the team organized from practice to stage.", // TODO
    points: [
      "TODO: what managing the team involves",
      "TODO: a competition or performance highlight",
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  description: string;
  icon: "trending" | "chef";
  accent: Accent;
  tags: string[];
  links: { github: string; devpost: string; demo: string };
};

export const projects: Project[] = [
  {
    id: "girl-math-stocks",
    title: "Girl Math Stocks",
    description:
      "A full-stack web application that highlights women-owned companies and teaches stock investing concepts in a friendly, approachable way.",
    icon: "trending",
    accent: "mustard",
    tags: ["React", "Next.js", "Node.js", "Express", "Spring Boot"],
    links: { github: "#", devpost: "#", demo: "#" }, // TODO
  },
  {
    id: "voice-recipe-assistant",
    title: "AI Voice Recipe Assistant",
    description:
      "A voice-enabled cooking assistant and recipe platform. Ask a culinary question out loud and get a spoken answer back while your hands stay on the cutting board.",
    icon: "chef",
    accent: "coral",
    tags: ["React", "FastAPI", "Python", "Firebase", "Gemini API", "ElevenLabs"],
    links: { github: "#", devpost: "#", demo: "#" }, // TODO
  },
];

/* Tailwind needs full class names written out, so accents map to them here. */
export const accentClasses: Record<
  Accent,
  { soft: string; solid: string; text: string; hoverBorder: string }
> = {
  sage: { soft: "bg-sage-soft", solid: "bg-sage", text: "text-sage-deep", hoverBorder: "hover:border-sage" },
  coral: { soft: "bg-coral-soft", solid: "bg-coral", text: "text-coral-deep", hoverBorder: "hover:border-coral" },
  mustard: { soft: "bg-mustard-soft", solid: "bg-mustard", text: "text-mustard-deep", hoverBorder: "hover:border-mustard" },
  dusty: { soft: "bg-dusty-soft", solid: "bg-dusty", text: "text-dusty-deep", hoverBorder: "hover:border-dusty" },
};
