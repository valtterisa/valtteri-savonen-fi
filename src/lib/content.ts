export type PositionIconName = "code" | "lightbulb";

export type ExperienceLink = {
  label: string;
  href: string;
};

export type ExperiencePosition = {
  id: string;
  title: string;
  summary?: string;
  employmentPeriod?: {
    start: string;
    end?: string;
  };
  employmentType?: string;
  description?: string;
  icon?: PositionIconName;
  skills?: string[];
  isExpanded?: boolean;
};

export type ExperienceItem = {
  id: string;
  companyName: string;
  companyLogo?: string;
  companyWebsite?: string;
  positions: ExperiencePosition[];
  isCurrentEmployer?: boolean;
  links?: ExperienceLink[];
};

export type Project = ExperienceItem;
export type Experience = ExperienceItem;

export const products: Project[] = [
  {
    id: "quickshops",
    companyName: "quickshops.app",
    companyWebsite: "https://quickshops.app",
    isCurrentEmployer: true,
    links: [{ label: "view", href: "https://quickshops.app" }],
    positions: [
      {
        id: "quickshops-product",
        title: "quickshops.app",
        summary:
          "run an online store through chat: products, orders, and delivery for digital and physical goods.",
        icon: "code",
        description: `- Designed the storefront and how the pieces fit together.
- Sellers manage products, inventory, orders, and payouts, including digital downloads and physical shipping.
- Much of the shop runs through chat: update the catalog, change pages, adjust pricing, handle orders (from the dashboard, Telegram, or other connected tools).
- Custom storefronts and outside tools can talk to the same backend.`,
        skills: [
          "Next.js",
          "TypeScript",
          "Convex",
          "Elysia.js",
          "Stripe",
          "MCP",
          "SDK",
          "Tailwind CSS",
          "Vercel",
        ],
      },
    ],
  },
  {
    id: "drophost",
    companyName: "drophost.space",
    companyWebsite: "https://drophost.space",
    isCurrentEmployer: true,
    links: [{ label: "view", href: "https://drophost.space" }],
    positions: [
      {
        id: "drophost-product",
        title: "drophost.space",
        summary:
          "upload a file or a site, get a link that stays put. hosting without the usual setup.",
        icon: "code",
        description: `- Upload a file or a zipped site and get a page on drophost.space (or your own domain).
- Automated tools can publish the same way you do from the dashboard.`,
        skills: [
          "Next.js",
          "Cloudflare R2",
          "PostgreSQL",
          "Drizzle",
          "Clerk",
          "Autumn",
          "MCP",
        ],
      },
    ],
  },
  {
    id: "floras",
    companyName: "floras.app",
    companyWebsite: "https://floras.app",
    isCurrentEmployer: true,
    links: [
      { label: "github", href: "https://github.com/valtterisa/floras" },
      { label: "view", href: "https://floras.app" },
    ],
    positions: [
      {
        id: "floras-product",
        title: "floras.app",
        summary:
          "describe the site you want in chat; it designs, builds, and publishes it.",
        icon: "code",
        description: `- You talk through what you want; it turns the conversation into a real site you can edit, not a one-shot blob of HTML.
- Each session gets its own preview environment so you can see the live site before you ship.
- Publish to an address on floras.app and point DNS there when you are ready.`,
        skills: [
          "Next.js",
          "TypeScript",
          "Convex",
          "AI SDK",
          "Blaxel",
          "Astro",
          "Cloudflare",
          "Autumn",
        ],
      },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "haalarikone",
    companyName: "haalarikone.fi",
    companyWebsite: "https://haalarikone.fi",
    isCurrentEmployer: true,
    links: [
      {
        label: "github",
        href: "https://github.com/valtterisa/haalarikone-fi",
      },
      { label: "view", href: "https://haalarikone.fi" },
      {
        label: "analytics",
        href: "https://app.databuddy.cc/public/Uu3N9TuBuUAa3wAS4pHNw",
      },
    ],
    positions: [
      {
        id: "haalarikone-product",
        title: "haalarikone.fi",
        summary:
          "about 10k monthly users. guess what someone studies from the colors on their finnish student overall.",
        icon: "code",
        description: `- About 10k people a month use it to match overall colors to a field of study.
- Catalog of overall patterns, with the site in Finnish, English, and Swedish.
- Search understands color words and school names; if nothing matches, a small language model tries once as a fallback.`,
        skills: [
          "Next.js",
          "TypeScript",
          "next-intl",
          "Fuse.js",
          "Vercel AI SDK",
          "Tailwind CSS",
          "Vercel",
        ],
      },
    ],
  },
  {
    id: "landrr",
    companyName: "landrr.js",
    companyWebsite: "https://valtterisa.github.io/landrr.js/",
    isCurrentEmployer: true,
    links: [
      {
        label: "github",
        href: "https://github.com/valtterisa/landrr.js",
      },
      { label: "npm", href: "https://www.npmjs.com/org/landrr" },
      { label: "view", href: "https://valtterisa.github.io/landrr.js/" },
      { label: "docs", href: "https://valtterisa.github.io/landrr.js/docs/" },
    ],
    positions: [
      {
        id: "landrr-product",
        title: "landrr.js",
        summary:
          "a starter kit for fast websites that show up well in search, without the usual boilerplate.",
        icon: "code",
        description: `- Monorepo with a core library and a one-command app scaffold.
- Built-in SEO helpers, routing, and a block-based page builder.
- Run \`npx create-landrr-app\` to start; packages live on [npm/@landrr](https://www.npmjs.com/org/landrr).`,
        skills: [
          "React",
          "TypeScript",
          "Vite",
          "SSR",
          "Elysia.js",
          "Turborepo",
        ],
      },
    ],
  },
];

export const contributions: Project[] = [
  {
    id: "marblecms",
    companyName: "marblecms",
    companyWebsite: "https://marblecms.com",
    isCurrentEmployer: true,
    links: [
      {
        label: "github",
        href: "https://github.com/usemarble/marble",
      },
      { label: "view", href: "https://marblecms.com" },
    ],
    positions: [
      {
        id: "marblecms-contrib",
        title: "marblecms",
        summary:
          "open-source publishing cms. part of the vercel open-source program.",
        icon: "code",
        description: `- Bug fixes across the [Marble](https://marblecms.com) project.
- Helped move the database layer from Prisma to Drizzle.
- This site's blog runs on Marble's API.
- Supported through the Vercel open-source program.`,
        skills: ["TypeScript", "Drizzle", "PostgreSQL", "Next.js", "Hono"],
      },
    ],
  },
];

export const experiences: Experience[] = [
  {
    id: "trustmary",
    companyName: "trustmary",
    companyWebsite: "https://trustmary.com",
    isCurrentEmployer: true,
    links: [{ label: "view", href: "https://trustmary.com" }],
    positions: [
      {
        id: "trustmary-product-engineer",
        title: "product engineer",
        summary: "product engineer. 10.2026 - present.",
        employmentPeriod: {
          start: "10.2026",
        },
        employmentType: "full-time",
        icon: "code",
        description: `- Building [Trustmary](https://trustmary.com), where Finnish companies collect and use customer feedback.
- Works with 1800+ companies on turning reviews into material they can use in marketing and search.`,
        skills: ["TypeScript", "React", "Next.js", "Product"],
        isExpanded: true,
      },
    ],
  },
  {
    id: "self-employed",
    companyName: "self-employed",
    links: [
      {
        label: "freedomly",
        href: "https://freedomly.io/u/6790f803-65f2-45e9-ad42-4e3d843d98ae",
      },
      { label: "bittive", href: "https://bittive.com" },
    ],
    positions: [
      {
        id: "self-employed-engineer",
        title: "full-stack engineer",
        summary: "full-stack engineer, founder. 09.2024 - 10.2026.",
        employmentPeriod: {
          start: "09.2024",
          end: "10.2026",
        },
        employmentType: "full-time",
        icon: "code",
        description: `- Designed and shipped [quickshops.app](https://quickshops.app), [drophost.space](https://drophost.space), [floras.app](https://floras.app), [haalarikone.fi](https://haalarikone.fi), and [landrr.js](https://github.com/valtterisa/landrr.js).
- Client web projects on the side.
- Contributes to [MarbleCMS](https://marblecms.com) (fixes and a database migration).`,
        skills: [
          "Next.js",
          "TypeScript",
          "React",
          "Node.js",
          "PostgreSQL",
          "Convex",
        ],
        isExpanded: true,
      },
      {
        id: "self-employed-founder",
        title: "founder",
        employmentPeriod: {
          start: "09.2024",
          end: "10.2026",
        },
        employmentType: "full-time",
        icon: "lightbulb",
        skills: ["Business Ownership", "Product", "Freelance"],
      },
    ],
  },
  {
    id: "ikius",
    companyName: "ikius oy",
    companyWebsite: "https://ikius.com",
    positions: [
      {
        id: "ikius-web-developer",
        title: "web developer",
        summary: "web developer. 02.2023 - 09.2024.",
        employmentPeriod: {
          start: "02.2023",
          end: "09.2024",
        },
        employmentType: "full-time",
        icon: "code",
        description: `- Built and shipped web apps for international clients.
- One of those clients was Teleport (US), before it hit unicorn status.`,
        skills: ["Next.js", "TypeScript", "React", "Node.js"],
        isExpanded: true,
      },
    ],
  },
];

export type Tab = "products" | "projects" | "experience" | "blog";

export function normalizeTab(tab: string | null): Tab {
  if (tab === "projects" || tab === "experience" || tab === "blog") {
    return tab;
  }
  return "products";
}
