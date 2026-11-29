import SectionHeading from "@/components/ui/section-heading";
import ContributionCalendar from "@/components/ui/contribution-calendar";
import {
  getGithubCalendar,
  getLeetCodeCalendar,
  type ContributionCalendar as Calendar,
} from "@/lib/contributions";

const GITHUB_LOGIN = process.env.GITHUB_USERNAME ?? "dikshaforsure";
const LEETCODE_USERNAME = "dikshaforsure";

function Panel({
  label,
  unit,
  calendar,
  href,
  metric,
}: {
  label: string;
  unit: string;
  calendar: Calendar | null;
  href: string;
  metric: string;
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
            {calendar.total.toLocaleString()} {metric} in the last year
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
 * LeetCode is shown first as the DSA activity calendar. GitHub remains a
 * separate development-contribution calendar below it.
 */
export default async function Contributions() {
  const [leetcode, github] = await Promise.all([
    getLeetCodeCalendar(LEETCODE_USERNAME),
    getGithubCalendar(GITHUB_LOGIN),
  ]);

  return (
    <section id="contributions" className="scroll-mt-32">
      <SectionHeading index="01" rule>
        Contributions
      </SectionHeading>

      <div className="space-y-9">
        <Panel
          label="LeetCode"
          unit="submission"
          calendar={leetcode}
          href={`https://leetcode.com/u/${LEETCODE_USERNAME}/`}
          metric="submissions"
        />

        <Panel
          label="GitHub"
          unit="contribution"
          calendar={github}
          href={`https://github.com/${GITHUB_LOGIN}`}
          metric="contributions"
        />
      </div>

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
    </section>
  );
}
