import type { Metadata } from "next";
import { posts } from "#site/content";
import SectionHeading from "@/components/ui/section-heading";
import { achievements, publication } from "@/lib/data";

import { ROLE_PRIMARY, ROLE_SECONDARY, SITE_NAME, SITE_URL } from "@/lib/site";
import BuildNotes from "@/components/sections/build-notes";
import Contact from "@/components/sections/contact";
import Contributions from "@/components/sections/contributions";
import SelectedWork from "@/components/sections/selected-work";
import Intro from "@/components/sections/intro";
import Education from "@/components/sections/education";
import Experience from "@/components/sections/experience";
import Skills from "@/components/sections/skills";

const siteUrl = SITE_URL;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: siteUrl,
  image: "https://github.com/dikshaforsure.png",
  /* schema.org allows repeated values for jobTitle, so the two roles go in
     as separate strings rather than one slash-joined label a parser would
     have to split. */
  jobTitle: [ROLE_PRIMARY, ROLE_SECONDARY],
  email: "mailto:dikshaax3@gmail.com",
  sameAs: [
    "https://github.com/dikshaforsure",
    "https://www.linkedin.com/in/diksha-anand-b46739303/",
    "https://codolio.com/profile/gAOkiraq",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: siteUrl,
  author: { "@type": "Person", name: SITE_NAME },
};

export default function Home() {
  const notes = posts
    .filter((post) => post.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3)
    .map((post) => ({
      title: post.title,
      slugAsParams: post.slugAsParams,
      readingTime: post.readingTime,
      date: post.date,
    }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([personJsonLd, websiteJsonLd]).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />

      <div className="page-shell section-rhythm">
        <Intro />
        <Contributions />
        <SelectedWork />
        <Skills />
        <Experience />
        <Education />
        <section id="recognition" className="scroll-mt-32">
          <SectionHeading index="06" rule>
            Publication &amp; achievements
          </SectionHeading>

          <article className="border-t border-border py-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2">
              <div>
                <h3 className="type-h3 text-foreground">{publication.title}</h3>
                <p className="type-eyebrow mt-1.5 text-[var(--text-faint)]">
                  {publication.attribution}
                </p>
              </div>
              <a
                href={publication.href}
                target="_blank"
                rel="noopener noreferrer"
                className="type-eyebrow inline-flex min-h-11 items-center text-muted-foreground transition hover:text-foreground"
              >
                View on IEEE ↗
              </a>
            </div>
            <p className="type-prose type-body mt-3 text-muted-foreground">
              {publication.description}
            </p>
            <ul className="mt-3 space-y-2 border-t border-border pt-4">
              {publication.findings.map((finding) => (
                <li key={finding} className="type-meta type-prose text-muted-foreground">
                  {finding}
                </li>
              ))}
            </ul>
          </article>

          <ul className="m-0 list-none border-t border-border p-0">
            {achievements.map((achievement) => (
              <li key={achievement} className="type-prose type-body border-b border-border py-3.5 text-muted-foreground">
                {achievement}
              </li>
            ))}
          </ul>
        </section>
        <BuildNotes notes={notes} />
        <Contact />
      </div>
    </>
  );
}
