import {
  SiExpress,
  SiMongodb,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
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
  { label: "Focus", value: "Backend Engineering · Applied AI" },
  { label: "Timezone", value: "IST · UTC+5:30", mono: true },
  { label: "Now", value: "B.Tech. CSE · Class of 2027" },
] as const;

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/dikshaforsure" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/diksha-anand-b46739303/" },
  { label: "Codolio", href: "https://codolio.com/profile/gAOkiraq" },
  { label: "Email", href: "mailto:dikshaax3@gmail.com" },
  { label: "Phone", href: "tel:+919334212799" },
] as const;

export const myProjects = [
  {
    title: "Vector IDE",
    shortTitle: "Vector IDE",
    summary:
      "An AI-assisted browser IDE that combines a multi-service development workspace with a LangGraph agent for natural-language code changes.",
    stack:
      "LangGraph · React · Node.js · Express · MongoDB · Redis · Socket.IO · Monaco Editor · xterm.js · Firebase · Razorpay",
    outcome:
      "A deployed browser-based development environment with AI-assisted file operations, an editor, terminal, and live preview.",
    points: [
      "Integrated Monaco Editor and xterm.js to provide browser-based code editing, execution, and terminal workflows.",
      "Designed a stateful LangGraph workflow to orchestrate agent tasks and tool calls for LLM-driven code generation in the IDE.",
      "Developed a service-oriented backend with an API gateway and separate authentication, project, file, AI, terminal, and payment services.",
      "Added Redis-backed sessions, MongoDB persistence, Firebase Authentication, Socket.IO/SSE communication, and credit billing.",
    ],
    href: "https://d1wa0scm259ped.cloudfront.net/",
    repoHref: "https://github.com/dikshaforsure/Vector-IDE",
    featured: true,
    flagship: 1,
    tags: [
      { id: 1, name: "React", icon: SiReact },
      { id: 2, name: "LangGraph", icon: SiPython },
      { id: 3, name: "Node.js", icon: SiNodedotjs },
      { id: 4, name: "Express.js", icon: SiExpress },
      { id: 5, name: "MongoDB", icon: SiMongodb },
      { id: 6, name: "Redis", icon: SiRedis },
      { id: 7, name: "Socket.IO", icon: SiReact },
      { id: 8, name: "Monaco Editor", icon: SiTypescript },
    ],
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
      "Implemented a node-cron publishing worker that checks due posts every minute, resolves the user's connected platform accounts, submits publishing requests through Zernio, and updates post status and activity records.",
    ],
    href: "https://post-pilot-six-beta.vercel.app/",
    repoHref: "https://github.com/dikshaforsure/PostPilot",
    featured: true,
    flagship: 3,
    tags: [
      { id: 1, name: "React", icon: SiReact },
      { id: 2, name: "TypeScript", icon: SiTypescript },
      { id: 3, name: "Node.js", icon: SiNodedotjs },
      { id: 4, name: "Express.js", icon: SiExpress },
      { id: 5, name: "MongoDB", icon: SiMongodb },
      { id: 6, name: "Groq", icon: SiPython },
      { id: 7, name: "Cloudinary", icon: SiVercel },
      { id: 8, name: "Tailwind CSS", icon: SiTailwindcss },
    ],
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
      "Built a RAG pipeline that ingests GitHub repositories, embeds supported files locally with BAAI/bge-small-en-v1.5, and retrieves code context for Groq-generated answers via LlamaIndex.",
      "Implemented a bring-your-own-key workflow, allowing users to provide a Groq API key and GitHub token for repository indexing and answer generation.",
      "Added configurable top-k retrieval, streamed answer rendering, source-file path display, chat history in Streamlit session state, and Markdown answer downloads.",
      "Used Streamlit resource caching for the embedding model, repository documents, and vector index; compared retrieval at top-k values of 2, 5, and 10 and documented the in-memory index lifecycle and provider data-sharing considerations.",
    ],
    href: "https://repogpt-n58ndw9ykzbamjjtayaza8.streamlit.app/",
    repoHref: "https://github.com/dikshaforsure/RepoGPT",
    featured: true,
    flagship: 2,
    tags: [
      { id: 1, name: "Python", icon: SiPython },
      { id: 2, name: "Streamlit", icon: SiPython },
      { id: 3, name: "LlamaIndex", icon: SiPython },
      { id: 4, name: "Hugging Face", icon: SiPython },
      { id: 5, name: "Groq", icon: SiPython },
      { id: 6, name: "RAG", icon: SiPython },
    ],
  },
] as const;

export const publication = {
  title: "Rage vs Reason",
  attribution: "First author · IEEE CICN 2026",
  href: "https://doi.org/10.1109/CICN70047.2026.11594384",
  description:
    "A comparative NLP study of negative Steam reviews across three games.",
  findings: [
    "Annotated 1,001 negative Steam reviews across three games.",
    "Benchmarked TF-IDF + Linear SVM (82.1% accuracy) against zero-shot BART (59%) and few-shot FLAN-T5 (54%).",
  ],
} as const;

export const achievements = [
  "Selected for the IIT Madras Summer Research Fellowship Program among 10,000+ applicants.",
  "Grand Finalist, Smart India Hackathon 2024.",
  "Winner, Technovate Grand Ideas Challenge by INAE NRF.",
  "Solved 400+ DSA problems across multiple coding platforms.",
  "Leadership: Secretary, IEEE Student Chapter; Co-Lead, Data Science & AI Community, CodeForge, NIAMT.",
] as const;
