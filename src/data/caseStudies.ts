// Long-form write-ups for the top projects, rendered at /projects/<slug>.

export interface FlowStage {
  label: string;
  items: string[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  company: string;
  role: string;
  period: string;
  tagline: string;
  metrics: { value: string; label: string }[];
  problem: string[];
  built: { heading: string; body: string }[];
  architecture?: { caption: string; stages: FlowStage[]; footnote?: string };
  stack: string[];
  links?: { label: string; href: string }[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "altercall",
    title: "Sales & Coaching Analytics Platform",
    company: "Altercall",
    role: "Software Engineer",
    period: "Jun 2025 – Present",
    tagline:
      "One source of truth for a sales org: a serverless data platform on AWS, a 50+ view analytics dashboard, and AI tools that sales leadership uses every day.",
    metrics: [
      { value: "178s → 1.6s", label: "slowest leaderboard query" },
      { value: "50+", label: "dashboard views, reconciled to HubSpot" },
      { value: "15 min", label: "CRM-to-warehouse freshness" },
      { value: "1,200+", label: "commits across the platform" },
    ],
    problem: [
      "Sales data lived in HubSpot, the dialer and billing, and every report computed its numbers a little differently. Leaders couldn't trust that a dashboard, a Slack update and HubSpot's own reports agreed.",
      "HubSpot's reporting was also too slow and too rigid for the questions the team actually asked: speed-to-lead, dialer coverage, cohort ROAS and rep performance.",
    ],
    built: [
      {
        heading: "A single data platform on AWS",
        body: "Infrastructure as code with AWS CDK: Lambda functions sync HubSpot into RDS PostgreSQL every 15 minutes, with a watermark lag guard so edits that land late in HubSpot's index are never dropped. Webhook pipelines have CloudWatch alarms, so a silent failure pages someone instead of quietly zeroing a metric.",
      },
      {
        heading: "One set of metric definitions",
        body: "Every dashboard view and Slack report reads from the same SQL metric definitions, so 'untouched lead' or 'new revenue' means the same thing everywhere, and each view is reconciled against HubSpot's own reports.",
      },
      {
        heading: "A React analytics dashboard",
        body: "50+ views on Amplify with Cognito access control: lead funnel, dialer stats, speed-to-lead, cohort ROAS and Meta ad performance, with drill-downs into the underlying HubSpot records.",
      },
      {
        heading: "A gamified SDR and AE leaderboard",
        body: "A weekly points system, call-recording playback and HubSpot drill-downs, plus daily and weekly leaderboards posted to Slack by Python jobs.",
      },
      {
        heading: "AI tools for sales leadership",
        body: "An analyst chatbot (an LLM agent with read-only SQL over CRM data and call transcripts) and a generator that writes Claude pre-call briefs for every closer call.",
      },
      {
        heading: "Performance and reliability",
        body: "Cut the slowest leaderboard query from 178 s to 1.6 s by materializing expensive CTEs. After a production outage, added Postgres response caching and query timeouts, and moved CI/CD secrets into AWS Secrets Manager.",
      },
    ],
    architecture: {
      caption: "How data flows through the platform",
      stages: [
        { label: "Sources", items: ["HubSpot CRM", "Dialer", "Billing", "Call transcripts"] },
        { label: "Ingest", items: ["Lambda ETL every 15 min", "Webhooks", "CloudWatch alarms"] },
        { label: "Warehouse", items: ["RDS PostgreSQL", "Shared metric definitions", "Response cache"] },
        { label: "Consumers", items: ["React dashboard (Amplify + Cognito)", "Slack leaderboards", "Claude pre-call briefs", "Analyst chatbot (read-only SQL)"] },
      ],
      footnote: "Everything above is defined in AWS CDK and deployed through CI/CD.",
    },
    stack: ["AWS CDK", "Lambda", "RDS PostgreSQL", "CloudWatch", "Secrets Manager", "React", "Amplify", "Cognito", "Python", "TypeScript", "HubSpot API", "Claude", "LangGraph", "MCP"],
    links: [{ label: "altercall.com", href: "https://altercall.com" }],
  },
  {
    slug: "carter-pierce",
    title: "Recruiting Platform",
    company: "Carter Pierce",
    role: "Software Engineer",
    period: "Jun 2026 – Dec 2026",
    tagline:
      "A production platform recruiters use to run multi-channel outreach on top of Salesforce, without hitting its API limits.",
    metrics: [
      { value: "150 → 3", label: "Salesforce API calls per minute" },
      { value: "3", label: "outreach channels: bulk email, Outlook, SMS" },
      { value: "400+", label: "commits" },
    ],
    problem: [
      "Recruiters at an executive search firm ran outreach across Salesforce, Outlook and their phones by hand. Salesforce was the system of record, but every page that touched it ate into a tight API budget.",
      "Large email sends had to go out reliably without blocking smaller ones, never double-send, and respect per-sender limits.",
    ],
    built: [
      {
        heading: "The recruiting platform",
        body: "Next.js, PostgreSQL and Vercel, with Salesforce SSO. Recruiters run email and text cadences, update Salesforce campaigns, and search parsed resumes from one place.",
      },
      {
        heading: "A Postgres-backed job runner",
        body: "Replaced Inngest with a per-minute worker on Postgres: fair scheduling across playbooks and idempotent cadence steps, so one large send cannot stall the others.",
      },
      {
        heading: "Email and SMS delivery",
        body: "Bulk email through Azure Communication Services and one-to-one email through Outlook, with hourly and daily caps. A send is recorded as soon as Azure accepts it, so a cut-off job is never retried into a duplicate. Texts go out through Twilio from each recruiter's own number.",
      },
      {
        heading: "Staying inside Salesforce's limits",
        body: "Cut Salesforce API use from about 150 calls a minute to about 3 by reading contact names from a local mirror and a shared cache, and recovered invalid sessions so playbook pages kept loading.",
      },
      {
        heading: "Resume ingestion",
        body: "New resumes in the shared OneDrive folder are extracted by an LLM and matched to existing Salesforce contacts. Each run stops at a limit so parsing spend stays capped.",
      },
    ],
    architecture: {
      caption: "From a recruiter's playbook to a delivered message",
      stages: [
        { label: "Inputs", items: ["Salesforce (system of record)", "OneDrive resumes", "Recruiter playbooks"] },
        { label: "App", items: ["Next.js on Vercel", "Salesforce SSO", "Salesforce mirror + cache"] },
        { label: "Jobs", items: ["Postgres job queue", "Per-minute worker", "Fair scheduling", "Idempotent steps"] },
        { label: "Delivery", items: ["Azure Communication Services (bulk)", "Outlook via Microsoft Graph", "Twilio SMS"] },
      ],
    },
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Vercel", "Salesforce", "Azure Communication Services", "Microsoft Graph", "Twilio", "LLMs"],
    links: [{ label: "Candidate portal", href: "https://carterpierce-website.vercel.app" }],
  },
  {
    slug: "coauthor",
    title: "CoAuthor.ai",
    company: "AskBubs",
    role: "Software Engineer",
    period: "Jan 2023 – May 2025",
    tagline:
      "An AI writing and self-publishing platform that takes authors from manuscript to an Amazon KDP-ready book, used by 10,000+ people.",
    metrics: [
      { value: "10,000+", label: "users" },
      { value: "124", label: "pull requests" },
      { value: "3", label: "LLM providers orchestrated" },
    ],
    problem: [
      "Self-publishing authors need polished text and a print-ready cover, and Amazon KDP rejects files whose art breaks trim or safe-zone rules. Most authors can't do either alone.",
    ],
    built: [
      {
        heading: "Sequential AI agents",
        body: "A text enhancement pipeline in Python, Node.js and Next.js that chains OpenAI and Gemini models through LangChain, refining a manuscript step by step without the author having to intervene.",
      },
      {
        heading: "Reliable multi-step LLM APIs",
        body: "API endpoints that coordinate multi-step LLM transformations, tested and traced with Langfuse and Postman.",
      },
      {
        heading: "An AI cover generator built for KDP",
        body: "Front, back and spine design with hardcover export, automatic trim and safe-zone checks that prevent rejections, custom cover upload, and spine colors sampled from the uploaded art.",
      },
      {
        heading: "More author tools",
        body: "Book translation with a confirmed glossary, an image studio, and an AI assistant for manuscripts.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Python", "Node.js", "OpenAI", "Gemini", "LangChain", "Langfuse", "Prisma", "PostgreSQL", "Stripe"],
    links: [{ label: "coauthor.ai", href: "https://coauthor.ai" }],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
