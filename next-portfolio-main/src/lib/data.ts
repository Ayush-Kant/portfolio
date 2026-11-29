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
  { title: "[PROJECT_3_NAME]", points: ["[PROJECT_3_HIGHLIGHT_1]", "[PROJECT_3_HIGHLIGHT_2]", "[PROJECT_3_HIGHLIGHT_3]"], href: "https://[PROJECT_3_LIVE_URL]", repoHref: "https://github.com/[GITHUB_USERNAME]/[PROJECT_3_REPOSITORY]", featured: true, tags: [{ id: 1, name: "React", icon: SiReact }, { id: 2, name: "Node.js", icon: SiNodedotjs }, { id: 3, name: "Express.js", icon: SiExpress }, { id: 4, name: "MongoDB", icon: SiMongodb }] },
  { title: "[PROJECT_4_NAME]", points: ["[PROJECT_4_HIGHLIGHT_1]", "[PROJECT_4_HIGHLIGHT_2]", "[PROJECT_4_HIGHLIGHT_3]"], href: "#", repoHref: "https://github.com/[GITHUB_USERNAME]/[PROJECT_4_REPOSITORY]", tags: [{ id: 1, name: "React", icon: SiReact }, { id: 2, name: "Node.js", icon: SiNodedotjs }, { id: 3, name: "MongoDB", icon: SiMongodb }, { id: 4, name: "Redis", icon: SiRedis }] },
  { title: "[PROJECT_5_NAME]", points: ["[PROJECT_5_HIGHLIGHT_1]", "[PROJECT_5_HIGHLIGHT_2]", "[PROJECT_5_HIGHLIGHT_3]"], href: "#", repoHref: "https://github.com/[GITHUB_USERNAME]/[PROJECT_5_REPOSITORY]", tags: [{ id: 1, name: "React", icon: SiReact }, { id: 2, name: "Tailwind CSS", icon: SiTailwindcss }] },
] as const;
