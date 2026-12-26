import { AuthorHoverCard } from "@/components/author-hover-card";
import { CorrespondenceFooter } from "@/components/correspondence-footer";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getAboutPageData } from "@/lib/portfolio.functions";
import { createFileRoute, useLoaderData } from "@tanstack/react-router";
import { ArrowUpRight, FileText } from "lucide-react";

export const Route = createFileRoute("/about")({
  loader: () => getAboutPageData(),
  staleTime: 5 * 60_000,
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

function AboutPage() {
  const { profile, cvMeta } = useLoaderData({ from: "__root__" });
  const { dissertation, education, talks, posters, teaching, authorsById } =
    Route.useLoaderData();

  const advisor = Object.hasOwn(authorsById, "pankaj-agarwal")
    ? authorsById["pankaj-agarwal"]
    : undefined;
  const dissertationAdvisorName = dissertation?.advisorId
    ? Object.hasOwn(authorsById, dissertation.advisorId)
      ? authorsById[dissertation.advisorId].name
      : dissertation.advisorId
    : undefined;

  const teachingRows = teaching.map((entry) => ({
    institution: entry.institution,
    name: entry.courseName,
    terms: entry.terms.join(", "),
    termCount: entry.terms.length,
  }));

  const termCount = teachingRows.reduce((n, row) => n + row.termCount, 0);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 py-4 m3-md:gap-16 m3-md:px-6 m3-md:py-6">
      {/* Band 1: Editorial Hero Pane */}
      <header className="flex w-full flex-col gap-8 rounded-4xl bg-hero-surface p-6 text-on-hero-surface m3-md:gap-10 m3-md:p-8 m3-exp:p-10 m3-lg:p-12">
        <div className="flex flex-col gap-6 m3-exp:flex-row m3-exp:items-end m3-exp:justify-between">
          <div>
            <h1 className="mt-2 max-w-[20ch] font-sans text-[clamp(2rem,8.5vw,3.75rem)] leading-[1.04] font-normal tracking-[-0.035em] text-balance text-on-hero-surface">
              Lifting pointwise geometry to dataset geometry
            </h1>
            <p className="mt-5 max-w-[48ch] text-base leading-[1.65] text-pretty text-on-hero-surface/85 m3-md:text-lg m3-exp:text-xl m3-exp:leading-[1.58]">
              I’m Keegan, a recent Ph.D. graduate in computer science from Duke
              University.
            </p>
          </div>

          {cvMeta && (
            <div className="flex shrink-0 flex-col gap-2 m3-exp:items-end">
              <a
                href="/cv.pdf"
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({
                  variant: "default",
                  size: "lg",
                  className: "h-12 px-6",
                })}
              >
                <FileText data-icon="inline-start" aria-hidden="true" />
                Curriculum Vitae
                <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
                <span className="sr-only"> (opens PDF in a new tab)</span>
              </a>
              {cvMeta.updatedLabel && (
                <span className="text-xs text-on-hero-surface/75 tabular-nums">
                  Updated {cvMeta.updatedLabel}
                </span>
              )}
            </div>
          )}
        </div>

        <dl className="grid gap-4 border-t border-on-hero-surface/15 pt-6 m3-md:grid-cols-3 m3-md:gap-8">
          <div>
            <dt className="text-xs font-normal tracking-wide text-on-hero-surface/75">
              Education
            </dt>
            <dd className="mt-1 text-sm font-medium text-on-hero-surface tabular-nums">
              Duke Ph.D. ’26, UConn B.Sc. ’21
            </dd>
          </div>
          <div>
            <dt className="text-xs font-normal tracking-wide text-on-hero-surface/75">
              Focus
            </dt>
            <dd className="mt-1 text-sm font-medium text-on-hero-surface">
              Computational optimal transport &amp; ML
            </dd>
          </div>
          <div>
            <dt className="text-xs font-normal tracking-wide text-on-hero-surface/75">
              Location
            </dt>
            <dd className="mt-1 text-sm font-medium text-on-hero-surface">
              {profile.location}
            </dd>
          </div>
        </dl>
      </header>

      {/* Band 2: Biography & Dissertation Spotlight */}
      <section
        aria-label="Biography and dissertation"
        className="flex w-full flex-col gap-10 m3-md:gap-12"
      >
        <div
          id="phd"
          className="grid scroll-mt-20 gap-3 m3-exp:grid-cols-12 m3-exp:gap-8"
        >
          <h2 className="font-heading text-2xl font-medium tracking-tight text-on-surface m3-exp:col-span-4">
            Ph.D. work
          </h2>
          <p className="max-w-[58ch] text-base leading-[1.72] text-pretty text-on-surface-variant m3-exp:col-span-8 m3-exp:text-[1.0625rem]">
            I completed my Ph.D. in Computer Science at Duke University, advised
            by{" "}
            {advisor ? (
              <AuthorHoverCard
                name={advisor.name}
                link={advisor.link}
                position={advisor.position}
                affiliation={advisor.affiliation}
              />
            ) : (
              "Pankaj K. Agarwal"
            )}
            . My research focused on the geometry of optimal transport (OT): how
            do we efficiently move the structure of points into the realm of
            distributions? I developed scalable algorithms that bridged this gap
            for machine learning and data science.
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

        {/* Dissertation Spotlight (M3 Expressive Tonal Feature Card) */}
        {dissertation && (
          <div className="grid m3-exp:grid-cols-12 m3-exp:gap-8">
            <div
              id="dissertation"
              aria-labelledby="dissertation-heading"
              className="flex scroll-mt-20 flex-col gap-4 rounded-2xl bg-secondary-container p-6 text-on-secondary-container m3-md:p-8 m3-exp:col-span-8 m3-exp:col-start-5"
            >
              <div className="flex items-baseline justify-between gap-4 text-sm text-on-secondary-container/80">
                <span>Ph.D. dissertation</span>
                <span className="tabular-nums">{dissertation.year}</span>
              </div>
              <h2
                id="dissertation-heading"
                className="font-heading text-2xl leading-snug font-medium tracking-tight text-balance text-on-secondary-container m3-exp:text-3xl"
              >
                {dissertation.title}
              </h2>
              <p className="text-sm text-on-secondary-container/85 m3-md:text-base">
                {dissertation.institution}
                {dissertationAdvisorName
                  ? ` — Advised by ${dissertationAdvisorName}`
                  : ""}
              </p>
              {dissertation.links[0] && (
                <div className="pt-1">
                  <a
                    href={dissertation.links[0].href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-12 w-fit items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-on-primary outline-none m3-motion-interactive hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] active:rounded-lg"
                  >
                    <span>Read on {dissertation.links[0].label}</span>
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Band 3: Academic Record with M3 Expressive Segmented Lists */}
      <section
        aria-label="Academic record"
        className="flex w-full flex-col gap-12 border-t border-outline-variant pt-10 m3-md:gap-14 m3-md:pt-14"
      >
        {/* Education */}
        <div className="grid gap-4 m3-exp:grid-cols-12 m3-exp:gap-8">
          <h2 className="font-heading text-2xl font-medium tracking-tight text-on-surface m3-exp:col-span-4">
            Education
          </h2>
          <ul className="flex flex-col gap-0.5 m3-exp:col-span-8">
            {education.map((edu) => (
              <li
                key={edu.id}
                className="rounded-sm bg-surface-container-low px-5 py-4 first:rounded-t-xl last:rounded-b-xl m3-md:grid m3-md:grid-cols-[4rem_minmax(0,1fr)_auto] m3-md:items-baseline m3-md:gap-x-6"
              >
                <div className="mb-1 flex items-baseline justify-between gap-4 m3-md:hidden">
                  <span className="text-sm text-on-surface-variant tabular-nums">
                    {edu.year}
                  </span>
                  <span className="text-sm text-on-surface-variant">
                    {edu.institution}
                  </span>
                </div>
                <span className="hidden text-sm text-on-surface-variant tabular-nums m3-md:block">
                  {edu.year}
                </span>
                <div>
                  <p className="font-heading text-lg font-medium text-on-surface">
                    {edu.degree}, {edu.field}
                  </p>
                  {edu.honors && (
                    <p className="mt-0.5 text-sm text-on-surface-variant">
                      {edu.honors}
                    </p>
                  )}
                </div>
                <span className="hidden text-right text-sm text-on-surface-variant m3-md:block">
                  {edu.institution}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Talks */}
        <div className="grid gap-4 m3-exp:grid-cols-12 m3-exp:gap-8">
          <div className="flex items-baseline justify-between gap-2 m3-exp:col-span-4 m3-exp:flex-col m3-exp:justify-start">
            <h2 className="font-heading text-2xl font-medium tracking-tight text-on-surface">
              Talks
            </h2>
            <Badge variant="secondary" className="w-fit tabular-nums">
              {talks.length} invited &amp; conference
            </Badge>
          </div>
          <ul className="flex flex-col gap-0.5 m3-exp:col-span-8">
            {talks.map((talk) => (
              <li
                key={`${talk.title}-${talk.venue}-${talk.year}`}
                className="rounded-sm bg-surface-container-low px-5 py-4 first:rounded-t-xl last:rounded-b-xl m3-md:grid m3-md:grid-cols-[4rem_minmax(0,1fr)_auto] m3-md:items-baseline m3-md:gap-x-6"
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
                <p className="min-w-0 font-heading text-base leading-snug font-medium text-pretty text-on-surface">
                  {talk.title}
                </p>
                <span className="hidden text-right text-sm whitespace-nowrap text-on-surface-variant m3-md:block">
                  {talk.venue}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Posters */}
        <div className="grid gap-4 m3-exp:grid-cols-12 m3-exp:gap-8">
          <div className="flex items-baseline justify-between gap-2 m3-exp:col-span-4 m3-exp:flex-col m3-exp:justify-start">
            <h2 className="font-heading text-2xl font-medium tracking-tight text-on-surface">
              Posters
            </h2>
            <Badge variant="secondary" className="w-fit tabular-nums">
              {posters.length} presented
            </Badge>
          </div>
          <ul className="flex flex-col gap-0.5 m3-exp:col-span-8">
            {posters.map((poster) => (
              <li
                key={`${poster.title}-${poster.venue}-${poster.year}`}
                className="rounded-sm bg-surface-container-low px-5 py-4 first:rounded-t-xl last:rounded-b-xl m3-md:grid m3-md:grid-cols-[4rem_minmax(0,1fr)_auto] m3-md:items-baseline m3-md:gap-x-6"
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
                <p className="min-w-0 font-heading text-base leading-snug font-medium text-pretty text-on-surface">
                  {poster.title}
                </p>
                <span className="hidden text-right text-sm whitespace-nowrap text-on-surface-variant m3-md:block">
                  {poster.venue}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Teaching Assistant */}
        <div className="grid gap-4 m3-exp:grid-cols-12 m3-exp:gap-8">
          <div className="flex items-baseline justify-between gap-2 m3-exp:col-span-4 m3-exp:flex-col m3-exp:justify-start">
            <h2 className="font-heading text-2xl font-medium tracking-tight text-on-surface">
              Teaching assistant
            </h2>
            <Badge variant="secondary" className="w-fit tabular-nums">
              {termCount} terms
            </Badge>
          </div>
          <ul className="flex flex-col gap-0.5 m3-exp:col-span-8">
            {teachingRows.map((row) => (
              <li
                key={`${row.institution}-${row.name}`}
                className="rounded-sm bg-surface-container-low px-5 py-4 first:rounded-t-xl last:rounded-b-xl m3-md:grid m3-md:grid-cols-[minmax(0,1fr)_auto] m3-md:items-baseline m3-md:gap-x-6"
              >
                <div className="min-w-0">
                  <p className="font-heading text-base leading-snug font-medium text-on-surface">
                    {row.name}
                  </p>
                  <p className="mt-0.5 text-sm text-on-surface-variant tabular-nums">
                    {row.terms}
                    <span className="m3-md:hidden"> — {row.institution}</span>
                  </p>
                </div>
                <span className="hidden text-right text-sm whitespace-nowrap text-on-surface-variant m3-md:block">
                  {row.institution}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Topics & tools */}
        <div className="grid gap-4 m3-exp:grid-cols-12 m3-exp:gap-8">
          <h2 className="font-heading text-2xl font-medium tracking-tight text-on-surface m3-exp:col-span-4">
            Research &amp; tools
          </h2>
          <dl className="flex flex-col gap-0.5 m3-exp:col-span-8">
            <div className="grid gap-y-2 rounded-sm bg-surface-container-low px-5 py-4 first:rounded-t-xl last:rounded-b-xl m3-md:grid-cols-[9.5rem_minmax(0,1fr)] m3-md:items-center m3-md:gap-x-6">
              <dt className="text-sm text-on-surface-variant">
                Research areas
              </dt>
              <dd className="flex flex-wrap gap-1.5">
                {profile.researchAreas.map((area) => (
                  <Badge key={area} variant="secondary">
                    {area}
                  </Badge>
                ))}
              </dd>
            </div>
            <div className="grid gap-y-2 rounded-sm bg-surface-container-low px-5 py-4 first:rounded-t-xl last:rounded-b-xl m3-md:grid-cols-[9.5rem_minmax(0,1fr)] m3-md:items-center m3-md:gap-x-6">
              <dt className="text-sm text-on-surface-variant">Tools</dt>
              <dd className="flex flex-wrap gap-1.5">
                {profile.tools.map((tool) => (
                  <Badge key={tool} variant="outline">
                    {tool}
                  </Badge>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Band 5: Shared Correspondence Pane & Running Colophon */}
      <CorrespondenceFooter />
    </div>
  );
}
