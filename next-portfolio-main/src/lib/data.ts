import {
  SiClerk,
  SiExpress,
  SiFramer,
  SiGooglecalendar,
  SiMediapipe,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedis,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiZoom,
} from "react-icons/si";

export const links = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/experience" },
  { name: "Projects", href: "/projects" },
  { name: "Blog", href: "/blog" },
] as const;

export const sections = [
  { name: "Introduction", hash: "#introduction" },
  { name: "Skills", hash: "#skills" },
  { name: "Experience", hash: "#experience" },
  { name: "Education", hash: "#education" },
  { name: "Contact", hash: "#contact" },
] as const;

/** Compact identity metadata beside the hero. */
export const identityMeta = [
  { label: "Based in", value: "[YOUR_LOCATION]" },
  { label: "Timezone", value: "IST · UTC+5:30", mono: true },
  { label: "Now", value: "[CURRENT_ROLE_OR_FOCUS]" },
] as const;

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/[GITHUB_USERNAME]" },
  { label: "LinkedIn", href: "https://linkedin.com/in/[LINKEDIN_USERNAME]" },
  { label: "Peerlist", href: "https://peerlist.io/[PEERLIST_USERNAME]" },
  { label: "X", href: "https://x.com/[X_USERNAME]" },
  { label: "LeetCode", href: "https://leetcode.com/u/[LEETCODE_USERNAME]/" },
  { label: "Email", href: "mailto:[YOUR_EMAIL]" },
] as const;

export const myProjects = [
  { title: "[PROJECT_1_NAME]", shortTitle: "[PROJECT_1_SHORT_NAME]", summary: "[PROJECT_1_SUMMARY]", stack: "[PROJECT_1_TECH_STACK]", outcome: "[PROJECT_1_OUTCOME]", flagship: 1, points: ["[PROJECT_1_HIGHLIGHT_1]", "[PROJECT_1_HIGHLIGHT_2]", "[PROJECT_1_HIGHLIGHT_3]"], href: "https://[PROJECT_1_LIVE_URL]", repoHref: "https://github.com/[GITHUB_USERNAME]/[PROJECT_1_REPOSITORY]", featured: true, tags: [{ id: 1, name: "Next.js", icon: SiNextdotjs }, { id: 2, name: "TypeScript", icon: SiTypescript }, { id: 3, name: "Node.js", icon: SiNodedotjs }, { id: 4, name: "PostgreSQL", icon: SiPostgresql }] },
  { title: "[PROJECT_2_NAME]", shortTitle: "[PROJECT_2_SHORT_NAME]", summary: "[PROJECT_2_SUMMARY]", stack: "[PROJECT_2_TECH_STACK]", outcome: "[PROJECT_2_OUTCOME]", flagship: 2, points: ["[PROJECT_2_HIGHLIGHT_1]", "[PROJECT_2_HIGHLIGHT_2]", "[PROJECT_2_HIGHLIGHT_3]"], href: "https://[PROJECT_2_LIVE_URL]", repoHref: "https://github.com/[GITHUB_USERNAME]/[PROJECT_2_REPOSITORY]", featured: true, tags: [{ id: 1, name: "React", icon: SiReact }, { id: 2, name: "TypeScript", icon: SiTypescript }, { id: 3, name: "Node.js", icon: SiNodedotjs }, { id: 4, name: "Redis", icon: SiRedis }] },
  {
    title: "Vector-IDE",
    shortTitle: "Vector-IDE",
    summary:
      "An AI-assisted, browser-based development environment that turns natural-language requests into real project file operations through a LangGraph coding agent.",
    stack:
      "React · Vite · Redux Toolkit · Express · MongoDB · Redis · LangChain · LangGraph · OpenRouter · Monaco Editor · xterm.js · Socket.IO · node-pty · Razorpay",
    outcome:
      "A unified coding workspace combining AI-assisted file editing, a browser editor, terminal, preview, and credit-based usage.",
    points: [
      "Designed a service-oriented backend with an API gateway and separate authentication, project, file, AI, terminal, and payment services.",
      "Built a LangGraph agent with six schema-validated tools to inspect project trees, read files, create folders/files, update files, and delete files through the file service.",
      "Streamed AI progress and file-operation events to the React client over Server-Sent Events, allowing the workspace to display execution progress and refresh the file explorer.",
      "Implemented Firebase Google sign-in with backend ID-token verification and Redis-backed, HTTP-only application sessions; stored user, project, file, and payment records in MongoDB.",
      "Integrated Monaco Editor, an interactive terminal using xterm.js, Socket.IO and node-pty, a lightweight HTML/CSS/JavaScript iframe preview, and Razorpay-based credit purchases."
    ],
    href: "#",
    repoHref: "https://github.com/Ayush-Kant/Vector-IDE",
    featured: true,
    flagship: 3,
    tags: [
      { id: 1, name: "React", icon: SiReact },
      { id: 2, name: "Vite", icon: SiReact },
      { id: 3, name: "Redux Toolkit", icon: SiReact },
      { id: 4, name: "Node.js", icon: SiNodedotjs },
      { id: 5, name: "Express.js", icon: SiExpress },
      { id: 6, name: "MongoDB", icon: SiMongodb },
      { id: 7, name: "Redis", icon: SiRedis },
      { id: 8, name: "LangChain", icon: SiNodedotjs },
      { id: 9, name: "LangGraph", icon: SiNodedotjs },
      { id: 10, name: "Monaco Editor", icon: SiTypescript },
      { id: 11, name: "Socket.IO", icon: SiReact },
      { id: 12, name: "node-pty", icon: SiTypescript },
      { id: 13, name: "Razorpay", icon: SiVercel }
    ]
  },
  {
    title: "PostPilot",
    shortTitle: "PostPilot",
    summary:
      "An AI-powered social media publishing platform for generating branded post copy and images, connecting social accounts, and scheduling posts for automated publishing.",
    stack:
      "React 19 · TypeScript · Vite · Tailwind CSS · Node.js · Express 5 · MongoDB · Mongoose · Groq · Google Gemini · Stability AI · Cloudinary · Zernio · node-cron · JWT",
    outcome:
      "A deployed full-stack social publishing workflow with AI-assisted content creation, connected social accounts, and scheduled post delivery.",
    points: [
      "Built a full-stack TypeScript application with a React/Vite client and an Express REST API, separating browser UI, authenticated server operations, persistent data, and third-party integrations.",
      "Implemented AI post generation through Groq with Gemini fallback, structured post and image-prompt output, selectable writing tones, and optional Stability AI image generation; generated media is uploaded to Cloudinary.",
      "Integrated Zernio OAuth connection and account synchronization so users can connect supported social platforms and manage the accounts linked to their PostPilot workspace.",
      "Designed MongoDB models and protected API routes for users, connected accounts, generated content, scheduled posts, and activity records, using bcrypt password hashing and JWT-based authentication.",
      "Implemented a node-cron publishing worker that checks due posts every minute, resolves the user's connected platform accounts, submits publishing requests through Zernio, and updates post status and activity records."
    ],
    href: "https://post-pilot-six-beta.vercel.app/",
    repoHref: "https://github.com/dikshaforsure/PostPilot",
    featured: true,
    flagship: 4,
    tags: [
      { id: 1, name: "React", icon: SiReact },
      { id: 2, name: "TypeScript", icon: SiTypescript },
      { id: 3, name: "Node.js", icon: SiNodedotjs },
      { id: 4, name: "Express.js", icon: SiExpress },
      { id: 5, name: "MongoDB", icon: SiMongodb },
      { id: 6, name: "Groq", icon: SiPython },
      { id: 7, name: "Gemini", icon: SiGooglecalendar },
      { id: 8, name: "Cloudinary", icon: SiVercel },
      { id: 9, name: "Zernio", icon: SiVercel }
    ]
  },
  {
    title: "RepoGPT",
    shortTitle: "RepoGPT",
    summary:
      "A Streamlit-based RAG application that lets developers explore GitHub repositories through natural-language questions, retrieving relevant code context and generating source-aware explanations.",
    stack:
      "Python · Streamlit · LlamaIndex · Hugging Face · BAAI/bge-small-en-v1.5 · Groq · GitHub API · python-dotenv · NLTK",
    outcome:
      "A deployed codebase Q&A tool with configurable retrieval depth, streamed answers, and source-file references.",
    points: [
      "Built a GitHub ingestion pipeline that parses repository and branch URLs, fetches supported source and documentation files through LlamaIndex's GitHub reader, and converts them into documents for indexing.",
      "Implemented a retrieval-augmented generation workflow using LlamaIndex VectorStoreIndex and the locally loaded BAAI/bge-small-en-v1.5 Hugging Face embedding model, keeping document embeddings local after the model download.",
      "Integrated Groq-hosted LLM answer synthesis with a custom QA prompt that grounds responses in retrieved repository excerpts and instructs the model to acknowledge missing evidence rather than guess.",
      "Added configurable top-k retrieval, streamed answer rendering, source-file path display, chat history in Streamlit session state, and Markdown answer downloads.",
      "Used Streamlit resource caching for the embedding model, repository documents, and vector index; compared retrieval at top-k values of 2, 5, and 10, recording observed answer and source-path differences, and documented cache behavior, the in-memory index lifecycle, provider data-sharing, and security limitations."
    ],
    href: "https://repogpt-n58ndw9ykzbamjjtayaza8.streamlit.app/",
    repoHref: "https://github.com/dikshaforsure/RepoGPT",
    featured: true,
    flagship: 5,
    tags: [
      { id: 1, name: "Python", icon: SiPython },
      { id: 2, name: "Streamlit", icon: SiReact },
      { id: 3, name: "LlamaIndex", icon: SiReact },
      { id: 4, name: "Hugging Face", icon: SiReact },
      { id: 5, name: "Groq", icon: SiReact },
      { id: 6, name: "RAG", icon: SiReact },
      { id: 7, name: "GitHub API", icon: SiVercel },
      { id: 8, name: "NLTK", icon: SiPython }
    ]
  },
  { title: "[PROJECT_5_NAME]", points: ["[PROJECT_5_HIGHLIGHT_1]", "[PROJECT_5_HIGHLIGHT_2]", "[PROJECT_5_HIGHLIGHT_3]"], href: "#", repoHref: "https://github.com/[GITHUB_USERNAME]/[PROJECT_5_REPOSITORY]", tags: [{ id: 1, name: "React", icon: SiReact }, { id: 2, name: "Tailwind CSS", icon: SiTailwindcss }] },
] as const;
