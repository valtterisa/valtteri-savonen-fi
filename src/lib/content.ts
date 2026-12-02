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
        summary: "run a store through chat, digital or physical goods.",
        icon: "code",
        description: `- Designed the storefront.
- Products, inventory, orders, payouts, digital and physical delivery.
- Chat updates catalog, pages, pricing, and orders.
- Custom storefronts share the same backend.`,
        skills: [
          "Online store",
          "Chat",
          "Payments",
          "Digital delivery",
          "Physical shipping",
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
        summary: "upload a file or site, get a link that stays.",
        icon: "code",
        description: `- File or zip becomes a page on drophost.space or your domain.
- Tools publish the same way as the dashboard.`,
        skills: ["File hosting", "Static sites", "Custom domains", "Sign-in"],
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
        summary: "chat designs, builds, and publishes a site.",
        icon: "code",
        description: `- Chat turns into a site you can keep editing.
- Preview in an isolated session before you ship.
- Publish on floras.app with your own DNS.`,
        skills: ["AI", "Websites", "Live preview", "Publish"],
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
          "~10k monthly users. overall colors to a field of study.",
        icon: "code",
        description: `- Match Finnish student overall colors to a field.
- Site in Finnish, English, and Swedish.
- Search by color and school; small language model if nothing matches.`,
        skills: [
          "Search",
          "Student overalls",
          "Finnish",
          "English",
          "Swedish",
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
        summary: "starter kit for fast, search-friendly sites.",
        icon: "code",
        description: `- Core library and \`npx create-landrr-app\` scaffold.
- Built-in SEO, routing, and block pages.
- Packages on [npm/@landrr](https://www.npmjs.com/org/landrr).`,
        skills: ["Websites", "SEO", "React", "npm packages"],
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
        summary: "open-source cms. vercel oss program.",
        icon: "code",
        description: `- Bug fixes on [Marble](https://marblecms.com).
- Moved the data layer to Drizzle.
- This blog runs on Marble's API and webhooks.`,
        skills: ["Open source", "CMS", "Publishing", "TypeScript"],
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
        description: `- Building [Trustmary](https://trustmary.com), a Finnish platform that collects, analyzes, and showcases customer feedback.
- Trustmary works with 1800+ companies. He helps turn customer experience into material they can use in marketing and search.`,
        skills: ["Product", "Web app", "TypeScript", "React"],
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
        description: `- Shipped [quickshops.app](https://quickshops.app), [drophost.space](https://drophost.space), [floras.app](https://floras.app), [haalarikone.fi](https://haalarikone.fi), and [landrr.js](https://github.com/valtterisa/landrr.js).
- Client web work.
- [MarbleCMS](https://marblecms.com) fixes and a database migration.`,
        skills: ["Web apps", "Products", "Client work", "Databases"],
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
        description: `- Web apps for international clients, including production deploys.
- Client included Teleport (US), later a unicorn.`,
        skills: ["Web apps", "Client work", "International", "Production"],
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