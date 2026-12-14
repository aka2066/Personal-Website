// All portfolio projects, gathered from my four GitHub accounts
// (aka2066, Ryanbubs, Arkan-Rahrooh, ry185960) and the organizations they belong to.
//
// To add a project: copy an entry below and fill it in.
// To add a screenshot: put the image in /public/projects/ and set `image` to "/projects/<file>".
// Private repos: leave `repo` empty and set `isPrivate: true`. The card shows a
// "Private codebase" badge instead of a GitHub link.

export type Category = "AI" | "Full-Stack" | "Cloud & Data" | "Mobile" | "Research";

export interface Project {
  title: string;
  org?: string; // company or team the work was for
  period?: string;
  summary: string;
  highlights: string[];
  tech: string[];
  categories: Category[];
  isPrivate?: boolean;
  repo?: string; // public GitHub URL
  live?: string; // live site / demo URL
  liveLabel?: string;
  image?: string; // screenshot under /public
  imageAlt?: string;
  accent: "blue" | "emerald" | "violet" | "amber" | "rose" | "cyan" | "slate";
  stat?: string; // e.g. "1,200+ commits"
  featured?: boolean;
  caseStudy?: string; // slug of a page under /projects/
}

export const projects: Project[] = [
  {
    title: "Sales & Coaching Analytics Platform",
    org: "Altercall",
    period: "2025 – Present",
    summary:
      "Serverless data platform and internal dashboards for an AI-powered coaching company. It syncs CRM, dialer and billing data into Postgres and turns it into sales metrics the team uses every day.",
    highlights: [
      "Built AWS CDK infrastructure with Lambda-based ETL that syncs HubSpot CRM into Postgres, with watermark lag guards and CloudWatch alarms on webhook pipelines",
      "Shipped SDR leaderboards, speed-to-lead, funnel and revenue metrics APIs behind a React lead-delegation dashboard",
      "Created a Claude-powered generator that writes client briefs for closer calls, plus renewal-report automation",
      "Cut the slowest leaderboard query from 178 s to 1.6 s and added Postgres response caching and query timeouts",
    ],
    tech: ["AWS CDK", "Lambda", "PostgreSQL", "TypeScript", "Python", "React", "HubSpot API", "Anthropic Claude"],
    categories: ["Cloud & Data", "Full-Stack", "AI"],
    isPrivate: true,
    live: "https://altercall.com",
    liveLabel: "Company site",
    image: "/projects/altercall-site.jpg",
    imageAlt: "AlterCall homepage",
    accent: "blue",
    stat: "1,200+ commits · 77 PRs",
    featured: true,
    caseStudy: "altercall",
  },
  {
    title: "Carter Pierce Recruiting Platform",
    org: "Carter Pierce",
    period: "Jun – Dec 2026",
    summary:
      "Recruiting operations platform plus a public candidate portal for an executive search firm. Salesforce stays the system of record while recruiters work in a faster custom app.",
    highlights: [
      "Built a Next.js 14 app with Salesforce SSO, role-based page access, and read/write sync of Contacts, Accounts, Opportunities and Campaigns",
      "Designed a multi-step outreach cadence engine across email (Microsoft Graph and Azure Communication Services), SMS (Twilio) and LinkedIn, with replies and opt-outs pausing sequences",
      "Added human-in-the-loop contact enrichment using Apollo and Apify, with a review queue before write-back",
      "Replaced Inngest with a Postgres-backed job runner and cut Salesforce API calls from ~150 a minute to ~3 with a local mirror and shared cache",
    ],
    tech: ["Next.js", "TypeScript", "Salesforce", "PostgreSQL", "Drizzle", "Azure", "Twilio", "FastAPI", "Claude"],
    categories: ["Full-Stack", "Cloud & Data", "AI"],
    isPrivate: true,
    live: "https://carterpierce-website.vercel.app",
    liveLabel: "Candidate portal",
    image: "/projects/carterpierce-site.jpg",
    imageAlt: "CarterPierce candidate portal homepage",
    accent: "emerald",
    stat: "400+ commits",
    featured: true,
    caseStudy: "carter-pierce",
  },
  {
    title: "CoAuthor.ai",
    org: "AskBubs",
    period: "2023 – 2025",
    summary:
      "AI writing and self-publishing platform that helps authors take a book from manuscript to an Amazon KDP-ready print file, serving 10,000+ users.",
    highlights: [
      "Built the AI cover generator: front, back and spine design, hardcover export, and automatic KDP trim and safe-zone checks to prevent rejections",
      "Developed the AI manuscript assistant and chatbot using sequential LLM agents (OpenAI, Gemini, LangChain)",
      "Shipped book translation with a confirmed glossary, an image studio, and custom cover upload with spine-color sampling",
      "Worked across the Next.js, Prisma and Postgres stack with Stripe billing, Sanity CMS and a companion Chrome extension",
    ],
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "OpenAI", "Gemini", "LangChain", "Stripe", "Docker"],
    categories: ["AI", "Full-Stack"],
    isPrivate: true,
    live: "https://coauthor.ai",
    liveLabel: "coauthor.ai",
    accent: "violet",
    stat: "124 PRs · 350+ commits",
    featured: true,
    caseStudy: "coauthor",
  },
  {
    title: "8bit Coverage",
    period: "2025 – 2026",
    summary:
      "NBA-first stats app inspired by StatMuse, with natural-language stat search, plus a built-in studio for producing and publishing short-form sports videos.",
    highlights: [
      "Expo / React Native mobile app with a stat-card home feed, standings, and player, team and game pages",
      "FastAPI backend with a natural-language search endpoint enhanced by Claude, plus Redis caching and graceful fallbacks",
      "Studio dashboard (Express on Vercel, Postgres, Vercel Blob) for multi-account YouTube and TikTok publishing and analytics",
    ],
    tech: ["React Native", "Expo", "FastAPI", "Python", "Anthropic Claude", "Redis", "PostgreSQL", "Vercel"],
    categories: ["Mobile", "AI", "Full-Stack"],
    isPrivate: true,
    accent: "amber",
  },
  {
    title: "SideShorts: AI Short-Form Video Generator",
    org: "RUMCAN Studios",
    period: "2026",
    summary:
      "End-to-end pipeline that turns a topic into a finished 9:16 Short with an AI script, voiceover, visuals and captions, then publishes it automatically.",
    highlights: [
      "Modular Python pipeline: script (LLM) → voice (TTS) → visuals → timed captions → ffmpeg render → publish",
      "Pluggable storage backend (local or Azure Blob) and real YouTube OAuth uploads",
      "Dashboard with analytics, video library and a scheduled daily production queue",
    ],
    tech: ["Python", "LLMs", "Text-to-Speech", "ffmpeg", "Azure Blob Storage", "YouTube API"],
    categories: ["AI", "Cloud & Data"],
    isPrivate: true,
    accent: "rose",
  },
  {
    title: "CheckAI: AI Financial Assistant",
    period: "2025",
    summary:
      "Cross-platform personal finance app with an AI chat assistant, daily financial health reports, budgeting, and spending insights.",
    highlights: [
      "Topic-based GPT-4 chat assistant that uses the user's own budget and bill data as context",
      "Offline-first architecture: local AsyncStorage with background Firebase sync across devices",
      "Native iOS Screen Time module to relate app usage to spending habits",
    ],
    tech: ["React Native", "Expo", "TypeScript", "Firebase", "OpenAI GPT-4", "iOS Native"],
    categories: ["Mobile", "AI"],
    isPrivate: true,
    accent: "cyan",
  },
  {
    title: "AI Fitness & Nutrition Assistant",
    period: "2025",
    summary:
      "Full-stack RAG fitness coach that remembers each user's profile, workouts and meals and gives personalized advice.",
    highlights: [
      "AWS Amplify Gen 2 backend: Cognito auth, DynamoDB and GraphQL with owner-based access rules",
      "Embeddings Lambda writes user data to Pinecone with per-user namespaces; the chatbot Lambda retrieves it for RAG",
      "Next.js frontend for logging workouts and meals and chatting with the coach",
    ],
    tech: ["Next.js", "AWS Amplify", "Lambda", "DynamoDB", "Pinecone", "OpenAI", "RAG"],
    categories: ["AI", "Full-Stack", "Cloud & Data"],
    repo: "https://github.com/aka2066/Fitness-assistant-ai",
    live: "https://www.loom.com/share/5602ce9328c344e6b129ddffbaf2fc53",
    liveLabel: "Demo video",
    accent: "emerald",
  },
  {
    title: "SignFlex",
    org: "UCF Senior Design",
    period: "2025",
    summary:
      "Wearable glove that translates American Sign Language gestures into text and speech in real time.",
    highlights: [
      "Designed and prototyped the wearable ASL translation device",
      "Built the companion app: Bluetooth/Wi-Fi link to the glove, text-to-speech, gesture visualizations and calibration",
      "Used TensorFlow models to improve recognition accuracy",
    ],
    tech: ["React", "Android Native", "Bluetooth", "TensorFlow"],
    categories: ["Mobile", "AI", "Research"],
    repo: "https://github.com/aka2066/Sign-Flex-app",
    accent: "blue",
  },
  {
    title: "Autonomous Intelligent Systems Research",
    org: "UCF AIS Lab (Dr. Chinwendu Enyioha)",
    period: "2024",
    summary:
      "Research on reachability-based safe navigation for autonomous vehicles in unknown environments.",
    highlights: [
      "Led translation of the MATLAB codebase to Python for advanced control applications",
      "Built modular Python classes for grid creation and obstacle avoidance",
      "Extended the simulation to multiple vehicles with noisy sensor readings",
    ],
    tech: ["Python", "MATLAB", "Control Systems", "Robotics"],
    categories: ["Research"],
    repo: "https://github.com/TopelJL/Autonomous-Intelligent-Systems",
    accent: "slate",
  },
  {
    title: "NASA MITA",
    org: "LeNgineer · NASA SBIR Phase I",
    period: "2021 – 2022",
    summary:
      "Multidisciplinary Instrument Tool and Analysis: an AI framework combining machine learning, ETL pipelines and telemetry processing.",
    highlights: [
      "Worked in a three-person engineering team on a NASA SBIR Phase I contract",
      "Built the UI with React, Node, Express and REST APIs on AWS",
      "Built a live pipeline that processes unstructured telemetry data and displays insights in Open MCT",
    ],
    tech: ["React", "Node.js", "Express", "AWS", "Machine Learning", "ETL"],
    categories: ["Cloud & Data", "Full-Stack", "AI"],
    isPrivate: true,
    accent: "rose",
  },
];

export const githubAccounts = [
  { handle: "aka2066", url: "https://github.com/aka2066" },
  { handle: "Ryanbubs", url: "https://github.com/Ryanbubs" },
  { handle: "Arkan-Rahrooh", url: "https://github.com/Arkan-Rahrooh" },
  { handle: "ry185960", url: "https://github.com/ry185960" },
];
