import { AuthorHoverCard } from "@/components/author-hover-card";
import { CorrespondenceFooter } from "@/components/correspondence-footer";
import { posters, talks, teaching } from "@/lib/constants";
import { dissertation } from "@/lib/publications";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Keegan Yao" },
      {
        name: "description",
        content:
          "Background, dissertation, talks, posters, and teaching by Keegan Yao.",
      },
    ],
  }),
  component: AboutPage,
});

function Figure({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="w-full">
      <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-surface-container-low">
        <img
          src={src}
          alt={alt}
          className="size-full object-cover"
          loading="lazy"
        />
      </div>
      <figcaption className="mt-2.5 text-xs leading-relaxed text-on-surface-variant">
        {caption}
      </figcaption>
    </figure>
  );
}

function AboutPage() {
  const termsOf = (t: string | readonly string[]) =>
    typeof t === "string" ? [t] : t;

  const teachingRows = teaching.flatMap((group) =>
    group.courses.map((course) => ({
      institution: group.institution,
      name: course.name,
      terms: termsOf(course.term).join(", "),
      termCount: termsOf(course.term).length,
    }))
  );

  const termCount = teachingRows.reduce((n, row) => n + row.termCount, 0);

  return (
    <div className="flex flex-col">
      {/* Band 1: Full-bleed Editorial Header */}
      <header className="w-full border-b border-outline-variant/60 bg-hero-surface text-on-hero-surface">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 m3-md:gap-10 m3-md:px-6 m3-md:py-12 m3-exp:px-8 m3-exp:py-14 m3-lg:px-12 m3-lg:py-16">
          <div>
            <p className="font-sans text-lg font-normal tracking-[-0.02em] text-on-hero-surface/60 m3-md:text-2xl">
              About
            </p>
            <h1 className="mt-2 max-w-[20ch] font-sans text-[clamp(2rem,8.5vw,3.75rem)] leading-[1.04] font-normal tracking-[-0.035em] text-balance text-on-hero-surface">
              Lifting pointwise geometry to dataset geometry
            </h1>
            <p className="mt-5 max-w-[48ch] text-base leading-[1.65] text-pretty text-on-hero-surface/85 m3-md:text-lg m3-exp:text-xl m3-exp:leading-[1.58]">
              I’m Keegan, a recent Ph.D. graduate in computer science from Duke
              University.
            </p>
          </div>

          <dl className="grid gap-4 border-t border-on-hero-surface/15 pt-6 m3-md:grid-cols-3 m3-md:gap-8">
            <div>
              <dt className="text-xs font-normal tracking-wide text-on-hero-surface/60">
                Education
              </dt>
              <dd className="mt-1 text-sm font-medium text-on-hero-surface tabular-nums">
                Duke Ph.D. ’26, UConn B.Sc. ’21
              </dd>
            </div>
            <div>
              <dt className="text-xs font-normal tracking-wide text-on-hero-surface/60">
                Focus
              </dt>
              <dd className="mt-1 text-sm font-medium text-on-hero-surface">
                Computational optimal transport &amp; ML
              </dd>
            </div>
            <div>
              <dt className="text-xs font-normal tracking-wide text-on-hero-surface/60">
                Location
              </dt>
              <dd className="mt-1 text-sm font-medium text-on-hero-surface">
                Burlington, VT
              </dd>
            </div>
          </dl>
        </div>
      </header>

      {/* Band 2: Narrative & Dissertation Spotlight */}
      <section
        aria-label="Biography and dissertation"
        className="w-full bg-surface"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 py-12 m3-md:gap-14 m3-md:px-6 m3-md:py-16 m3-exp:px-8 m3-lg:px-12 m3-lg:py-20">
          <div
            id="phd"
            className="grid scroll-mt-20 gap-3 m3-exp:grid-cols-12 m3-exp:gap-8"
          >
            <h2 className="font-heading text-2xl font-medium tracking-tight text-on-surface m3-exp:col-span-4">
              Ph.D. work
            </h2>
            <p className="max-w-[58ch] text-base leading-[1.72] text-pretty text-on-surface-variant m3-exp:col-span-8 m3-exp:text-[1.0625rem]">
              I completed my Ph.D. in Computer Science at Duke University,
              advised by{" "}
              <AuthorHoverCard
                name="Pankaj K. Agarwal"
                link="https://users.cs.duke.edu/~pankaj/"
                position={[
                  "RJR Nabisco Professor of Computer Science",
                  "Professor of Mathematics",
                ]}
                affiliation="Duke University"
              />
              . My research focused on the geometry of optimal transport (OT):
              how do we efficiently move the structure of points into the realm
              of distributions? I developed scalable algorithms that bridged
              this gap for machine learning and data science.
            </p>
          </div>

          <div
            id="undergrad"
            className="grid scroll-mt-20 gap-3 m3-exp:grid-cols-12 m3-exp:gap-8"
          >
            <h2 className="font-heading text-2xl font-medium tracking-tight text-on-surface m3-exp:col-span-4">
              Undergraduate foundation
            </h2>
            <p className="max-w-[58ch] text-base leading-[1.72] text-pretty text-on-surface-variant m3-exp:col-span-8 m3-exp:text-[1.0625rem]">
              I hold Bachelor’s Degrees in Computer Science and Mathematics from
              the University of Connecticut. My undergraduate research was
              multifaceted: I wrote my honors thesis on the Ricci flow under
              negative curvature and collaborated on projects spanning geometric
              data analysis, phylogenetic tree comparison, and high-dimensional
              entropic uncertainty relations.
            </p>
          </div>

          <div
            id="beyond"
            className="grid scroll-mt-20 gap-3 m3-exp:grid-cols-12 m3-exp:gap-8"
          >
            <h2 className="font-heading text-2xl font-medium tracking-tight text-on-surface m3-exp:col-span-4">
              Away from the whiteboard
            </h2>
            <p className="max-w-[58ch] text-base leading-[1.72] text-pretty text-on-surface-variant m3-exp:col-span-8 m3-exp:text-[1.0625rem]">
              Hiking, rock climbing, chess, Go, other board games, and poker.
              Formerly an avid runner, rower, and cross-country skier. Also play
              the cello and trumpet.
            </p>
          </div>

          {/* Dissertation Spotlight */}
          <div className="grid m3-exp:grid-cols-12 m3-exp:gap-8">
            <div
              id="dissertation"
              aria-labelledby="dissertation-heading"
              className="flex scroll-mt-20 flex-col gap-4 rounded-2xl border border-outline-variant bg-surface-container-low p-6 m3-md:p-8 m3-exp:col-span-8 m3-exp:col-start-5"
            >
              <div className="flex items-baseline justify-between gap-4 text-sm text-on-surface-variant">
                <span>Ph.D. dissertation</span>
                <span className="tabular-nums">{dissertation.year}</span>
              </div>
              <h2
                id="dissertation-heading"
                className="font-heading text-2xl leading-snug font-medium tracking-tight text-balance text-on-surface m3-exp:text-3xl"
              >
                {dissertation.title}
              </h2>
              <p className="text-sm text-on-surface-variant m3-md:text-base">
                {dissertation.institution} — Advised by {dissertation.advisor}
              </p>
              {dissertation.links?.[0] && (
                <div className="pt-1">
                  <a
                    href={dissertation.links[0].href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-12 w-fit items-center gap-2 rounded-full bg-secondary-container px-5 text-sm font-medium text-on-secondary-container outline-none m3-motion-interactive hover:bg-surface-container-highest focus-visible:ring-2 focus-visible:ring-ring active:rounded-lg"
                  >
                    <span>Read on {dissertation.links[0].label}</span>
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Band 3: Static Academic Record */}
      <section
        aria-label="Academic record"
        className="w-full border-t border-outline-variant bg-surface"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-14 px-4 py-12 m3-md:px-6 m3-md:py-16 m3-exp:px-8 m3-lg:px-12 m3-lg:py-20">
          {/* Education */}
          <div>
            <h2 className="font-heading text-2xl font-medium tracking-tight text-on-surface m3-exp:text-3xl">
              Education
            </h2>
            <ul className="mt-5 divide-y divide-outline-variant border-y border-outline-variant">
              <li className="py-5 m3-md:grid m3-md:grid-cols-[4rem_minmax(0,1fr)] m3-md:items-baseline m3-md:gap-x-6 m3-exp:grid-cols-[4.5rem_minmax(0,1fr)_auto] m3-exp:gap-x-8">
                <div className="mb-1 flex items-baseline justify-between gap-4 m3-md:hidden">
                  <span className="text-sm text-on-surface-variant tabular-nums">
                    2026
                  </span>
                  <span className="text-sm text-on-surface-variant">
                    Duke University
                  </span>
                </div>
                <span className="hidden text-sm text-on-surface-variant tabular-nums m3-md:block">
                  2026
                </span>
                <div>
                  <p className="font-heading text-lg font-medium text-on-surface">
                    Ph.D., Computer Science
                  </p>
                  <p className="mt-0.5 text-sm text-on-surface-variant m3-exp:hidden hidden m3-md:block">
                    Duke University
                  </p>
                </div>
                <span className="hidden text-right text-sm text-on-surface-variant m3-exp:block">
                  Duke University
                </span>
              </li>
              <li className="py-5 m3-md:grid m3-md:grid-cols-[4rem_minmax(0,1fr)] m3-md:items-baseline m3-md:gap-x-6 m3-exp:grid-cols-[4.5rem_minmax(0,1fr)_auto] m3-exp:gap-x-8">
                <div className="mb-1 flex items-baseline justify-between gap-4 m3-md:hidden">
                  <span className="text-sm text-on-surface-variant tabular-nums">
                    2021
                  </span>
                  <span className="text-sm text-on-surface-variant">
                    University of Connecticut
                  </span>
                </div>
                <span className="hidden text-sm text-on-surface-variant tabular-nums m3-md:block">
                  2021
                </span>
                <div>
                  <p className="font-heading text-lg font-medium text-on-surface">
                    B.Sc., Computer Science &amp; Mathematics
                  </p>
                  <p className="mt-0.5 text-sm text-on-surface-variant">
                    Summa Cum Laude
                    <span className="hidden m3-md:inline m3-exp:hidden">
                      {" "}
                      — University of Connecticut
                    </span>
                  </p>
                </div>
                <span className="hidden text-right text-sm text-on-surface-variant m3-exp:block">
                  University of Connecticut
                </span>
              </li>
            </ul>
          </div>

          {/* Talks */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-heading text-2xl font-medium tracking-tight text-on-surface m3-exp:text-3xl">
                Talks
              </h2>
              <span className="text-xs text-on-surface-variant tabular-nums">
                {talks.length} invited &amp; conference
              </span>
            </div>
            <ul className="mt-5 divide-y divide-outline-variant border-y border-outline-variant">
              {talks.map((talk) => (
                <li
                  key={`${talk.title}-${talk.venue}-${talk.year}`}
                  className="py-4 m3-md:grid m3-md:grid-cols-[4rem_minmax(0,1fr)] m3-md:items-baseline m3-md:gap-x-6 m3-exp:grid-cols-[4.5rem_minmax(0,1fr)_auto] m3-exp:gap-x-8"
                >
                  <div className="mb-1 flex items-baseline justify-between gap-4 m3-md:hidden">
                    <span className="text-sm text-on-surface-variant tabular-nums">
                      {talk.year}
                    </span>
                    <span className="text-sm text-on-surface-variant">
                      {talk.venue}
                    </span>
                  </div>
                  <span className="hidden text-sm text-on-surface-variant tabular-nums m3-md:block">
                    {talk.year}
                  </span>
                  <div className="min-w-0">
                    <p className="text-base leading-snug font-medium text-pretty text-on-surface">
                      {talk.title}
                    </p>
                    <p className="mt-0.5 hidden text-sm text-on-surface-variant m3-md:block m3-exp:hidden">
                      {talk.venue}
                    </p>
                  </div>
                  <span className="hidden text-right text-sm whitespace-nowrap text-on-surface-variant m3-exp:block">
                    {talk.venue}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Posters */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-heading text-2xl font-medium tracking-tight text-on-surface m3-exp:text-3xl">
                Posters
              </h2>
              <span className="text-xs text-on-surface-variant tabular-nums">
                {posters.length} presented
              </span>
            </div>
            <ul className="mt-5 divide-y divide-outline-variant border-y border-outline-variant">
              {posters.map((poster) => (
                <li
                  key={`${poster.title}-${poster.venue}-${poster.year}`}
                  className="py-4 m3-md:grid m3-md:grid-cols-[4rem_minmax(0,1fr)] m3-md:items-baseline m3-md:gap-x-6 m3-exp:grid-cols-[4.5rem_minmax(0,1fr)_auto] m3-exp:gap-x-8"
                >
                  <div className="mb-1 flex items-baseline justify-between gap-4 m3-md:hidden">
                    <span className="text-sm text-on-surface-variant tabular-nums">
                      {poster.year}
                    </span>
                    <span className="text-sm text-on-surface-variant">
                      {poster.venue}
                    </span>
                  </div>
                  <span className="hidden text-sm text-on-surface-variant tabular-nums m3-md:block">
                    {poster.year}
                  </span>
                  <div className="min-w-0">
                    <p className="text-base leading-snug font-medium text-pretty text-on-surface">
                      {poster.title}
                    </p>
                    <p className="mt-0.5 hidden text-sm text-on-surface-variant m3-md:block m3-exp:hidden">
                      {poster.venue}
                    </p>
                  </div>
                  <span className="hidden text-right text-sm whitespace-nowrap text-on-surface-variant m3-exp:block">
                    {poster.venue}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Teaching Assistant */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-heading text-2xl font-medium tracking-tight text-on-surface m3-exp:text-3xl">
                Teaching assistant
              </h2>
              <span className="text-xs text-on-surface-variant tabular-nums">
                {termCount} terms
              </span>
            </div>
            <ul className="mt-5 divide-y divide-outline-variant border-y border-outline-variant">
              {teachingRows.map((row) => (
                <li
                  key={`${row.institution}-${row.name}`}
                  className="py-4 m3-exp:grid m3-exp:grid-cols-[12rem_minmax(0,1fr)_auto] m3-exp:items-baseline m3-exp:gap-x-8"
                >
                  <span className="hidden text-sm text-on-surface-variant tabular-nums m3-exp:block">
                    {row.terms}
                  </span>
                  <div className="min-w-0">
                    <p className="text-base leading-snug font-medium text-on-surface">
                      {row.name}
                    </p>
                    <p className="mt-0.5 text-sm text-on-surface-variant tabular-nums m3-exp:hidden">
                      {row.terms} — {row.institution}
                    </p>
                  </div>
                  <span className="hidden text-right text-sm whitespace-nowrap text-on-surface-variant m3-exp:block">
                    {row.institution}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Topics & tools */}
          <dl className="divide-y divide-outline-variant border-y border-outline-variant">
            <div className="grid gap-y-1 py-4 m3-exp:grid-cols-[12rem_minmax(0,1fr)] m3-exp:gap-x-8">
              <dt className="text-sm text-on-surface-variant">
                Research areas
              </dt>
              <dd className="text-sm font-medium text-on-surface">
                Optimal transport, Clustering, Computational geometry, Boosting,
                Approximation algorithms
              </dd>
            </div>
            <div className="grid gap-y-1 py-4 m3-exp:grid-cols-[12rem_minmax(0,1fr)] m3-exp:gap-x-8">
              <dt className="text-sm text-on-surface-variant">Tools</dt>
              <dd className="text-sm font-medium text-on-surface">
                Python, PyTorch
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Band 4: Gallery */}
      <section
        aria-label="Gallery"
        className="w-full border-t border-outline-variant bg-surface"
      >
        <div className="mx-auto w-full max-w-7xl px-4 py-12 m3-md:px-6 m3-md:py-16 m3-exp:px-8 m3-lg:px-12 m3-lg:py-20">
          <div className="grid gap-6 m3-md:grid-cols-2 m3-exp:grid-cols-3 m3-exp:gap-8">
            <Figure
              src="https://commons.wikimedia.org/wiki/Special:FilePath/Duke_Chapel,_West_Campus,_Duke_University,_Durham,_NC_(48960364438).jpg"
              alt="Duke Chapel on West Campus at Duke University"
              caption="Duke Chapel, West Campus, Duke University, Durham, NC. Photo by Warren LeMay via Wikimedia Commons (CC0 1.0)."
            />
            <Figure
              src="https://commons.wikimedia.org/wiki/Special:FilePath/Campus_view_-_University_of_Connecticut_-_DSC09948.JPG"
              alt="University of Connecticut campus buildings and grounds"
              caption="Campus view of the University of Connecticut. Photo by Daderot via Wikimedia Commons (CC0 1.0)."
            />
            <Figure
              src="https://www.pigeonforge.com/wp-content/uploads/charlie-og.jpg"
              alt="Mountain ridge view from Charlie’s Bunion trail"
              caption="Charlie’s Bunion. Photo by Up ’N Adam Adventures from Pigeonforge."
            />
          </div>
        </div>
      </section>

      {/* Band 5: Shared Correspondence Footer */}
      <CorrespondenceFooter />
    </div>
  );
}
