/**
 * Work history and education.
 *
 * Two consumers read this file and they want different amounts of it:
 *
 *   - the homepage section renders company, role, dates and `descriptor`
 *   - /experience renders the full record — `intro`, `featured`,
 *     `selectedWork`, `spotlight`, `projects`, `metrics`, `links`
 *
 * Keeping both shapes here rather than in the components is what stops the
 * two surfaces drifting apart, and it means a future /experience/[slug]
 * route can be added without moving content again.
 *
 * Everything is résumé-supported. No invented metrics, outcomes, links,
 * client names, team sizes or user counts. Nothing here identifies private
 * infrastructure: no hosts, endpoints, repository names, credentials or
 * internal identifiers.
 */

export type ExperienceLink = {
  label: string;
  href: string;
};

/** A single supported figure. Value stays a string so units travel with it. */
export type ExperienceMetric = {
  value: string;
  label: string;
};

/** A hairline-separated row under a role. Title plus one compact paragraph. */
export type WorkRow = {
  title: string;
  body: string;
  /** Optional per-row link — a store listing, a live surface, a recording. */
  links?: ExperienceLink[];
};

/** The one project a role leads with. */
export type FeaturedWork = {
  name: string;
  /** Mono kicker above the name. */
  kicker: string;
  /** Short paragraphs. Two is the ceiling — this is a scan, not a case study. */
  summary: string[];
  engineeringFocus: string[];
  technologies: string[];
  /** Shape of the tool surface. Counts, not outcomes. */
  architecture: ExperienceMetric[];
  /** One sentence on why the architecture numbers are the interesting part. */
  architectureNote?: string;
  /**
   * Engineering-process figures only. Deliberately never restated as business
   * impact — a test count is evidence of rigour, not of revenue.
   */
  proof: ExperienceMetric[];
  proofNote?: string;
  /**
   * Stated rather than implied. This is a production codebase with other
   * hands on it, and claiming every line would be the one dishonest thing on
   * an otherwise verifiable page.
   */
  contribution?: string;
  links: ExperienceLink[];
};

/** A secondary body of work inside the same role. */
export type SpotlightWork = {
  name: string;
  kicker: string;
  summary: string[];
  /** The single strongest supported result. Rendered larger than the rest. */
  headline?: ExperienceMetric & { note: string };
  points: string[];
  technologies: string[];
  /**
   * Links belonging to this work rather than to the role's featured project.
   *
   * Added because the demo recording is of the vision engine, and it had been
   * sitting under the storefront builder — so the one video on the page was
   * filed against the wrong system.
   */
  links?: ExperienceLink[];
};

export type Experience = {
  /** Stable key, and the slug a future detail route would use. */
  slug: string;
  company: string;
  role: string;
  location: string;
  /** Display strings, not Dates: these are ranges, not instants. */
  start: string;
  end: string;
  /** Machine-readable counterparts for <time dateTime>. */
  startISO: string;
  /** Absent while the role is current — an open range has no end. */
  endISO?: string;
  current: boolean;
  /** The one line the homepage renders. Leads with engineering, not domain. */
  descriptor: string;
  /** The paragraph /experience opens the role with. */
  intro: string;
  /**
   * Secondary specialization. Kept apart from the descriptor so the
   * computer-vision work is represented without leading the positioning.
   */
  alsoWorkingWith?: string[];
  technologies: string[];
  /** Résumé-level bullets. Homepage does not render these; /experience does
      not either — they exist for a future detail route and for parity with
      the printed record. */
  highlights: string[];
  featured?: FeaturedWork;
  /** Rows under the featured project, inside the same role. */
  selectedWork?: WorkRow[];
  spotlight?: SpotlightWork;
  /** Roles that are a set of shipped surfaces rather than one flagship. */
  projects?: WorkRow[];
  metrics?: ExperienceMetric[];
  /**
   * Role-level links, read by the homepage section only.
   *
   * Left empty deliberately. The real destinations belong to the work that
   * produced them and are attached to `featured` and `projects`, where
   * /experience renders them beside the thing they point at; promoting them
   * here would put two outbound links into a homepage summary that is meant
   * to be four lines and a date.
   */
  links: ExperienceLink[];
};

export const experiences: Experience[] = [
  { slug: "[EXPERIENCE_1_SLUG]", company: "[COMPANY_1_NAME]", role: "[JOB_TITLE_1]", location: "[JOB_LOCATION_1]", start: "[START_DATE_1]", end: "[END_DATE_1]", startISO: "[START_DATE_1_ISO]", endISO: "[END_DATE_1_ISO]", current: false, descriptor: "[EXPERIENCE_1_SHORT_DESCRIPTION]", intro: "[EXPERIENCE_1_OVERVIEW]", technologies: ["[TECHNOLOGY_1]", "[TECHNOLOGY_2]"], highlights: ["[EXPERIENCE_1_HIGHLIGHT_1]", "[EXPERIENCE_1_HIGHLIGHT_2]"], links: [{ label: "Company", href: "https://[COMPANY_1_WEBSITE]" }] },
  { slug: "[EXPERIENCE_2_SLUG]", company: "[COMPANY_2_NAME]", role: "[JOB_TITLE_2]", location: "[JOB_LOCATION_2]", start: "[START_DATE_2]", end: "[END_DATE_2]", startISO: "[START_DATE_2_ISO]", endISO: "[END_DATE_2_ISO]", current: false, descriptor: "[EXPERIENCE_2_SHORT_DESCRIPTION]", intro: "[EXPERIENCE_2_OVERVIEW]", technologies: ["[TECHNOLOGY_1]", "[TECHNOLOGY_2]"], highlights: ["[EXPERIENCE_2_HIGHLIGHT_1]", "[EXPERIENCE_2_HIGHLIGHT_2]"], links: [{ label: "Company", href: "https://[COMPANY_2_WEBSITE]" }] },
];

export type Education = {
  school: string;
  qualifier?: string;
  degree: string;
  start: string;
  end: string;
  /**
   * Label and value kept apart so the figure can be set in tabular figures.
   * Optional as a pair — an entry without one renders no result cell rather
   * than an empty column.
   */
  resultLabel?: string;
  result?: string;
  location: string;
};

export const education: Education[] = [
  { school: "[UNIVERSITY_NAME]", qualifier: "[AFFILIATING_UNIVERSITY_OR_BOARD]", degree: "[DEGREE_AND_BRANCH]", start: "[EDUCATION_START_DATE]", end: "[EDUCATION_END_DATE]", resultLabel: "[RESULT_LABEL]", result: "[CGPA_OR_PERCENTAGE]", location: "[EDUCATION_LOCATION]" },
];

/** Shown once under the record rather than as a list per entry. */
export const coursework = ["[COURSEWORK_1]", "[COURSEWORK_2]", "[COURSEWORK_3]"];
