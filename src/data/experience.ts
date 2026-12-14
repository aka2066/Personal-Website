// Work history, taken from the 2027 resume. Newest first.
// Bullets are plain strings, so apostrophes are fine here.

export interface Job {
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  summary?: string;
  bullets: string[];
  stack: string[];
}

export const experience: Job[] = [
  {
    role: "Software Engineer",
    company: "Altercall",
    location: "Los Angeles, CA",
    start: "Jun 2025",
    end: "Present",
    summary: "Sales data platform, analytics and AI tools for a coaching company.",
    bullets: [
      "Built the sales data platform on AWS (Lambda, RDS PostgreSQL, CDK): a HubSpot-to-Postgres pipeline synced every 15 minutes, feeding every dashboard and Slack report from one set of metric definitions.",
      "Built a React sales analytics dashboard on Amplify with Cognito access control: 50+ views (lead funnel, dialer stats, speed-to-lead, cohort ROAS, Meta ad performance), each reconciled to HubSpot's reports.",
      "Shipped a gamified SDR and AE leaderboard with a weekly points system, call-recording playback, and HubSpot drill-downs, plus daily and weekly Slack leaderboards in Python.",
      "Built AI tools for sales leadership: an analyst chatbot (an LLM agent with read-only SQL over CRM data and call transcripts) and a generator that writes Claude pre-call briefs for every closer call.",
      "Cut the slowest leaderboard query from 178 s to 1.6 s, added Postgres response caching and query timeouts after a production outage, and hardened CI/CD with Secrets Manager.",
      "On the client coaching web app (React, Amplify, Cognito), built engagement grading, CBA call routing, and recording sharing to the AI virtual coach; built multi-agent features (LangGraph, MCP) for its backend.",
    ],
    stack: ["AWS CDK", "Lambda", "RDS PostgreSQL", "React", "Amplify", "Python", "Claude", "LangGraph"],
  },
  {
    role: "Software Engineer",
    company: "Carter Pierce",
    location: "New York, NY",
    start: "Jun 2026",
    end: "Dec 2026",
    summary: "Production recruiting platform for an executive search firm.",
    bullets: [
      "Built the production recruiting platform on Next.js, PostgreSQL, and Vercel that recruiters use to run email and text cadences, update Salesforce campaigns, and search parsed resumes.",
      "Replaced Inngest with a Postgres-backed job runner: a per-minute worker, fair scheduling across playbooks, and idempotent cadence steps so one large send cannot stall the others.",
      "Shipped bulk email on Azure Communication Services and one-to-one email through Outlook, with hourly and daily caps. A send is recorded as soon as Azure accepts it, so a cut-off job is not retried, and texts go out through Twilio from each recruiter's own number.",
      "Cut Salesforce API use from about 150 calls a minute to about 3 by reading contact names from a local mirror and a shared cache, and recovered invalid sessions so playbook pages kept loading.",
      "Built resume ingestion from the shared OneDrive folder. An LLM extracts each new file, matches it to an existing Salesforce contact, and each run stops at a limit so parsing spend stays capped.",
    ],
    stack: ["Next.js", "PostgreSQL", "Vercel", "Salesforce", "Azure", "Twilio", "LLMs"],
  },
  {
    role: "Software Engineer",
    company: "AskBubs",
    location: "Los Angeles, CA",
    start: "Jan 2023",
    end: "May 2025",
    summary: "AI writing products, including CoAuthor.ai.",
    bullets: [
      "Engineered an AI-powered text enhancement pipeline leveraging Python, Node.js, and Next.js, integrating OpenAI and Gemini LLM APIs with LangChain to drive seamless and dynamic content refinement for users.",
      "Designed and deployed sequential AI Agents for CoAuthor.ai to automate text processing, delivering polished outputs without user intervention and scaling the product to serve 10,000+ users.",
      "Developed and optimized API endpoints to coordinate multi-step LLM transformations, ensuring reliability through rigorous testing with Langfuse and Postman.",
    ],
    stack: ["Python", "Node.js", "Next.js", "OpenAI", "Gemini", "LangChain", "Langfuse"],
  },
  {
    role: "Software Engineer",
    company: "LeNgineer",
    location: "Titusville, FL",
    start: "Jan 2021",
    end: "Dec 2022",
    summary: "Defense and NASA contracts: UAV ground control and AI tooling.",
    bullets: [
      "Led the development of a portable ground control system and a UAV command and control center for a Department of Defense (DoD) contract, designed in Autodesk Inventor.",
      "Designed and developed data-driven solutions, including ETL pipelines and data modeling, for UAV command and control systems using Java and Python, improving data integrity.",
      "Collaborated in a three-person engineering team on a NASA SBIR Phase 1 contract to develop MITA (Multidisciplinary Instrument Tool and Analysis), an AI framework integrating machine learning algorithms.",
      "Constructed MITA's user interface using React, Node, Express, REST APIs, and AWS alongside a live data pipeline that processes unstructured telemetry and displays insights on Open MCT.",
    ],
    stack: ["Java", "Python", "React", "Node.js", "AWS", "ETL"],
  },
  {
    role: "Computer Engineering Intern",
    company: "Lennovation",
    location: "Titusville, FL",
    start: "Jan 2020",
    end: "Dec 2020",
    bullets: [
      "Engineered drone technologies incorporating LiDAR for 3D scans via computer vision, with performance assessed using CFD simulations in SolidWorks.",
      "Maintained a flight data pipeline ingesting transactional data across multiple data services, using CI/CD practices.",
      "Built proof-of-concept prototypes and testing tools with Arduino and Raspberry Pi.",
    ],
    stack: ["Computer Vision", "LiDAR", "SolidWorks", "Raspberry Pi", "Arduino"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "Java", "C", "SQL"] },
  { group: "Frontend", items: ["React", "Next.js", "React Native / Expo", "Tailwind", "shadcn/ui"] },
  { group: "Backend & Data", items: ["Node.js", "FastAPI", "PostgreSQL", "MongoDB", "MySQL", "Prisma / Drizzle", "ETL pipelines"] },
  { group: "Cloud", items: ["AWS (CDK, Lambda, RDS, Amplify, Cognito)", "Azure", "GCP", "Vercel", "Docker", "CI/CD"] },
  { group: "AI", items: ["LLM agents", "RAG", "LangChain / LangGraph", "MCP", "OpenAI / Claude / Gemini", "TensorFlow", "Computer vision"] },
  { group: "Integrations", items: ["Salesforce", "HubSpot", "Twilio", "Stripe", "Microsoft Graph"] },
  { group: "Hardware", items: ["AutoCAD", "SolidWorks", "Autodesk Inventor", "Raspberry Pi", "Arduino"] },
];
