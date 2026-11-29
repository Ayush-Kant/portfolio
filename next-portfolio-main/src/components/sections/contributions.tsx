import SectionHeading from "@/components/ui/section-heading";
import ContributionCalendar from "@/components/ui/contribution-calendar";
import {
  getGithubCalendar,
  type ContributionCalendar as Calendar,
} from "@/lib/contributions";

const GITHUB_LOGIN = process.env.GITHUB_USERNAME ?? "dikshaforsure";
const CODOLIO_PROFILE_URL = "https://codolio.com/profile/gAOkiraq";

function CodolioPanel() {
  return (
    <div>
      <div className="mb-3 flex items-baseline gap-3">
        <a
          href={CODOLIO_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="type-eyebrow inline-flex items-center text-muted-foreground transition-colors hover:text-foreground"
        >
          Codolio
        </a>

        <span aria-hidden className="h-px flex-1 translate-y-[-0.2em] bg-border" />

        <a
          href={CODOLIO_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="type-meta text-[var(--text-subtle)] transition-colors hover:text-foreground"
        >
          View profile ↗
        </a>
      </div>

      <p className="type-meta text-muted-foreground">
        Explore combined problem-solving stats, contest ratings, and development
        activity on my Codolio profile.
      </p>
    </div>
  );
}

function Panel({
  label,
  unit,
  calendar,
  href,
}: {
  label: string;
  unit: string;
  calendar: Calendar | null;
  href: string;
}) {
  return (
    <div>
      <div className="mb-3 flex items-baseline gap-3">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="type-eyebrow inline-flex items-center text-muted-foreground transition-colors hover:text-foreground"
        >
          {label}
        </a>

        <span aria-hidden className="h-px flex-1 translate-y-[-0.2em] bg-border" />

        {calendar ? (
          <span className="type-meta tabular-nums text-[var(--text-subtle)]">
            {calendar.total.toLocaleString()} in the last year
          </span>
        ) : null}
      </div>

      {calendar ? (
        <ContributionCalendar
          calendar={calendar}
          unit={unit}
          period="in the last year"
        />
      ) : (
        <p className="type-meta rounded-md border border-dashed border-border px-4 py-5 text-center text-muted-foreground">
          {label} activity is unavailable right now.
        </p>
      )}
    </div>
  );
}

/**
 * Codolio links to the combined coding profile; GitHub's contribution
 * calendar remains a separate, live view fetched server-side and cached daily.
 */
export default async function Contributions() {
  const github = await getGithubCalendar(GITHUB_LOGIN);

  return (
    <section id="contributions" className="scroll-mt-32">
      <SectionHeading index="01" rule>
        Contributions
      </SectionHeading>

      <div className="space-y-9">
        <CodolioPanel />

        <Panel
          label="GitHub"
          unit="contribution"
          calendar={github}
          href={`https://github.com/${GITHUB_LOGIN}`}
        />
      </div>

      {github ? (
        <div className="mt-6 flex items-center justify-end gap-1.5">
          <span className="type-eyebrow text-[var(--text-faint)]">Less</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <span
              key={level}
              aria-hidden
              className="h-[10px] w-[10px] rounded-[2px]"
              style={{ backgroundColor: `var(--activity-${level})` }}
            />
          ))}
          <span className="type-eyebrow text-[var(--text-faint)]">More</span>
        </div>
      ) : null}
    </section>
  );
}
