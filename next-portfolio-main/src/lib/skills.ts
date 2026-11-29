import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa";
import {
  SiCplusplus,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGit,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

export type Skill = {
  name: string;
  kind: string;
  icon?: IconType;
  color?: string;
};

export type SkillCategory = {
  id: string;
  label: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    label: "Languages",
    skills: [
      { name: "Python", kind: "Programming language", icon: SiPython, color: "#3776AB" },
      { name: "TypeScript", kind: "Programming language", icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", kind: "Programming language", icon: SiJavascript, color: "#F7DF1E" },
      { name: "C++", kind: "Programming language", icon: SiCplusplus, color: "#00599C" },
      { name: "SQL", kind: "Query language" },
    ],
  },
  {
    id: "development",
    label: "Development",
    skills: [
      { name: "React.js", kind: "UI library", icon: SiReact, color: "#61DAFB" },
      { name: "Node.js", kind: "Runtime", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", kind: "Backend framework", icon: SiExpress },
      { name: "FastAPI", kind: "Backend framework", icon: SiFastapi, color: "#009688" },
      { name: "Tailwind CSS", kind: "CSS framework", icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    id: "ai-ml",
    label: "AI / ML and NLP",
    skills: [
      { name: "Retrieval-Augmented Generation (RAG)", kind: "AI application pattern" },
      { name: "LangChain", kind: "LLM framework" },
      { name: "LangGraph", kind: "Agent workflow framework" },
      { name: "LlamaIndex", kind: "RAG framework" },
      { name: "Hugging Face", kind: "Model ecosystem" },
      { name: "Scikit-learn", kind: "Machine learning" },
      { name: "TF-IDF", kind: "Text representation" },
      { name: "Linear SVM", kind: "Classification model" },
      { name: "BART", kind: "Language model" },
      { name: "FLAN-T5", kind: "Language model" },
      { name: "NLP", kind: "Applied AI domain" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    skills: [
      { name: "MongoDB", kind: "Document database", icon: SiMongodb, color: "#47A248" },
      { name: "PostgreSQL", kind: "Relational database", icon: SiPostgresql, color: "#4169E1" },
      { name: "Redis", kind: "In-memory data store", icon: SiRedis, color: "#FF4438" },
    ],
  },
  {
    id: "tools",
    label: "Tools and Platforms",
    skills: [
      { name: "Git", kind: "Version control", icon: SiGit, color: "#F05032" },
      { name: "GitHub", kind: "Code hosting" },
      { name: "Docker", kind: "Containers", icon: SiDocker, color: "#2496ED" },
      { name: "AWS", kind: "Cloud platform", icon: FaAws, color: "#FF9900" },
      { name: "Postman", kind: "API development" },
      { name: "Streamlit", kind: "Python app framework" },
    ],
  },
  {
    id: "fundamentals",
    label: "Computer Science Fundamentals",
    skills: [
      { name: "Data Structures & Algorithms", kind: "Foundation" },
      { name: "Object-Oriented Programming", kind: "Foundation" },
      { name: "Database Management Systems", kind: "Foundation" },
      { name: "Operating Systems", kind: "Foundation" },
      { name: "Computer Networks", kind: "Foundation" },
    ],
  },
];

export const specialization = [
  "Backend & REST API development",
  "Full-stack application development",
  "Real-time collaboration systems",
  "Retrieval-augmented generation",
  "LangGraph-based AI workflows",
  "Applied NLP",
];

/** AI/ML techniques and tooling explicitly listed in the resume. */
export const aiToolchain = [
  "RAG",
  "LangChain",
  "LangGraph",
  "LlamaIndex",
  "Hugging Face",
  "Scikit-learn",
  "TF-IDF",
  "Linear SVM",
  "BART",
  "FLAN-T5",
  "NLP",
];

export const totalSkillCount = skillCategories.reduce(
  (sum, category) => sum + category.skills.length,
  0,
);
