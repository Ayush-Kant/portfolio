/**
 * Presentation view-model for the projects route.
 *
 * myProjects in data.ts is the source of truth. Its entries share a consistent
 * shape, so this module normalises each entry into the presentation view-model
 * used by the projects route.
 *
 * Nothing is invented. Display fields are read from the authored project
 * data; the stack is split into individual labels for the UI. Fields with no
 * source (year, category) are absent rather than guessed.
 */

import { myProjects } from "./data";

export type ProjectView = {
  slug: string;
  /** Short display name: "Clutchly", not "Clutchly - AI Voice Interview Coach". */
  title: string;
  /** Authored one-line project summary. */
  summary: string;
  /** The authored bullets, used for the featured entries' detail. */
  detail: readonly string[];
  stack: string[];
  outcome?: string;
  /** Absent when the project has no deployment (data stores "#" for those). */
  liveHref?: string;
  repoHref: string;
  featured: boolean;
  /**
   * Screenshot path under /public. No project has one yet, so every entry
   * currently renders the typographic fallback. Adding a real screenshot is a
   * one-line change here — no component edits.
   */
  image?: string;
};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

type RawProject = (typeof myProjects)[number];

function toView(project: RawProject): ProjectView {
  const summary = project.summary;
  const stack = project.stack.split("·").map((part) => part.trim());
  const title = project.shortTitle;

  return {
    slug: slugify(title),
    title,
    summary,
    detail: project.points,
    stack,
    outcome: project.outcome,
    liveHref:
      /^https?:\/\/\S+$/i.test(project.href) && !project.href.includes("[")
        ? project.href
        : undefined,
    repoHref: project.repoHref,
    featured: project.featured,
  };
}

/**
 * Featured first, ranked by the authored `flagship` order rather than by
 * position in the array. Everything else keeps its original order.
 */
function rank(project: RawProject) {
  return project.flagship;
}

export const allProjects: ProjectView[] = myProjects.map(toView);

export const featuredProjects: ProjectView[] = myProjects
  .filter((project) => project.featured === true)
  .slice()
  .sort((a, b) => rank(a) - rank(b))
  .map(toView);
