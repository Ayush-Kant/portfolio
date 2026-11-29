"use client";

import { useState } from "react";

import type { ProjectView } from "@/lib/projects";

import ProjectLinks from "./project-links";
import ProjectLivePreview from "./project-live-preview";

export default function ProjectArchive({
  projects,
}: {
  projects: ProjectView[];
}) {
  return (
    <ol className="m-0 list-none border-t border-border p-0">
      {projects.map((project, index) => (
        <li key={project.slug} className="border-b border-border">
          <div
            className="
              group grid gap-x-8 gap-y-3 py-6
              transition-colors
              lg:grid-cols-[2.5rem_minmax(0,1fr)_minmax(0,15rem)_auto]
              lg:items-baseline lg:py-5
            "
          >
            <span
              aria-hidden
              className="type-eyebrow tabular-nums text-[var(--text-faint)]"
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="min-w-0">
              <h3 className="type-h3 text-foreground transition-colors group-hover:text-primary">
                {project.title}
              </h3>
              <p className="type-meta type-prose mt-1.5 text-muted-foreground">
                {project.summary}
              </p>
            </div>

            <p className="type-eyebrow leading-[1.9] text-[var(--text-subtle)]">
              {project.stack.join("  ·  ")}
            </p>

            <ProjectLinks project={project} className="lg:justify-end" />
          </div>

          {project.liveHref && !project.featured ? (
            <ProjectSandbox project={project} />
          ) : null}
        </li>
      ))}
    </ol>
  );
}

function ProjectSandbox({ project }: { project: ProjectView }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!project.liveHref) return null;

  const panelId = `project-sandbox-${project.slug}`;

  return (
    <div className="pb-6 pl-0 lg:pl-10">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((current) => !current)}
        className="inline-flex min-h-10 items-center gap-2 rounded-md border border-border px-4 type-eyebrow text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--foreground)]"
      >
        <span aria-hidden>{isOpen ? "−" : "▶"}</span>
        {isOpen ? "Close sandbox" : "Click to Run"}
      </button>

      {isOpen ? (
        <div id={panelId} className="mt-4 max-w-4xl">
          <ProjectLivePreview
            href={project.liveHref}
            title={project.title}
            activateOnLoad
            fallback={
              <div className="rounded-lg border border-border bg-[var(--surface-glass)] p-6">
                <p className="type-body text-muted-foreground">
                  This project could not be opened inside the embedded sandbox.
                </p>
                <a
                  href={project.liveHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-eyebrow mt-3 inline-flex min-h-10 items-center text-foreground underline underline-offset-4"
                >
                  Open live project ↗
                </a>
              </div>
            }
          />
        </div>
      ) : null}
    </div>
  );
}
