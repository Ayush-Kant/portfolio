/**
 * Work history and education.
 *
 * Content is taken from the current resume. Dates retain month-level
 * precision where the resume does not state an exact day.
 */

export type ExperienceLink = {
  label: string;
  href: string;
};

export type ExperienceMetric = {
  value: string;
  label: string;
};

export type WorkRow = {
  title: string;
  body: string;
  links?: ExperienceLink[];
};

export type FeaturedWork = {
  name: string;
  kicker: string;
  summary: string[];
  engineeringFocus: string[];
  technologies: string[];
  architecture: ExperienceMetric[];
  architectureNote?: string;
  proof: ExperienceMetric[];
  proofNote?: string;
  contribution?: string;
  links: ExperienceLink[];
};

export type SpotlightWork = {
  name: string;
  kicker: string;
  summary: string[];
  headline?: ExperienceMetric & { note: string };
  points: string[];
  technologies: string[];
  links?: ExperienceLink[];
};

export type Experience = {
  slug: string;
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  startISO: string;
  endISO?: string;
  current: boolean;
  descriptor: string;
  intro: string;
  alsoWorkingWith?: string[];
  technologies: string[];
  highlights: string[];
  featured?: FeaturedWork;
  selectedWork?: WorkRow[];
  spotlight?: SpotlightWork;
  projects?: WorkRow[];
  metrics?: ExperienceMetric[];
  links: ExperienceLink[];
};

export const experiences: Experience[] = [
  {
    slug: "uptoskills",
    company: "UptoSkills",
    role: "Full Stack Developer Intern (Backend Captain)",
    location: "Remote",
    start: "Aug 2026",
    end: "Present",
    startISO: "2026-08",
    current: true,
    descriptor:
      "Led backend delivery for Syncaura across project management, attendance, leave, and team communication workflows.",
    intro:
      "Worked across backend delivery and full-stack integration for Syncaura, building REST APIs and real-time collaboration workflows while coordinating implementation across a team of interns.",
    technologies: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Socket.IO",
      "React",
      "Git",
      "GitHub",
    ],
    highlights: [
      "Led backend delivery for Syncaura across four workflows: project management, attendance, leave, and team communication.",
      "Developed REST APIs with Node.js, Express.js, and PostgreSQL; integrated Socket.IO for real-time collaboration and built a React admin Issue Status module.",
      "Coordinated 20+ interns through feature planning, code reviews, Git/GitHub branching, and pull-request integration.",
    ],
    links: [
      {
        label: "Syncaura repository",
        href: "https://github.com/dikshaforsure/Syncaura-main",
      },
      {
        label: "Pull request",
        href: "https://github.com/dikshaforsure/Syncaura-main/pull/1",
      },
    ],
  },
  {
    slug: "iit-madras",
    company: "Indian Institute of Technology Madras",
    role: "Research Intern · Department of Data Science and Artificial Intelligence",
    location: "Chennai, Tamil Nadu",
    start: "May 2026",
    end: "July 2026",
    startISO: "2026-05",
    endISO: "2026-07",
    current: false,
    descriptor:
      "Worked on adaptive learning workflows combining Bayesian Knowledge Tracing, curriculum-grounded RAG, analytics, and gamified practice.",
    intro:
      "As a research intern in the Department of Data Science and Artificial Intelligence, contributed to an educational technology workflow focused on estimating student concept mastery, providing contextual learning support, and tracking academic progress.",
    technologies: [
      "Bayesian Knowledge Tracing",
      "Retrieval-Augmented Generation",
      "NLP",
      "Learning Analytics",
      "Data Science",
    ],
    highlights: [
      "Implemented Bayesian Knowledge Tracing (BKT) to estimate concept mastery and personalize student revision paths.",
      "Integrated a curriculum-grounded RAG assistant for contextual explanations, quiz generation, and targeted practice.",
      "Built role-based analytics dashboards and gamified learning modules to track class-, subject-, and school-level progress.",
    ],
    links: [],
  },
];

export type Education = {
  school: string;
  qualifier?: string;
  degree: string;
  start: string;
  end: string;
  resultLabel?: string;
  result?: string;
  location: string;
};

export const education: Education[] = [
  {
    school: "National Institute of Advanced Manufacturing Technology (NIAMT)",
    degree: "B.Tech. in Computer Science and Engineering",
    start: "2023",
    end: "2027",
    resultLabel: "CGPA",
    result: "9.25/10",
    location: "Ranchi, India",
  },
  {
    school: "Munam Public School, Hazaribagh",
    qualifier: "CBSE · Class XII",
    degree: "Senior Secondary",
    start: "May 2022",
    end: "",
    resultLabel: "Percentage",
    result: "87.0%",
    location: "Hazaribagh, India",
  },
  {
    school: "Nazareth School, Chatra",
    qualifier: "CBSE · Class X",
    degree: "Secondary",
    start: "May 2020",
    end: "",
    resultLabel: "Percentage",
    result: "93.6%",
    location: "Chatra, India",
  },
];

/** Computer science foundations listed in the resume. */
export const coursework = [
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "Database Management Systems",
  "Operating Systems",
  "Computer Networks",
];
