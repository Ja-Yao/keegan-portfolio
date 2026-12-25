import { AuthorHoverCard } from "@/components/author-hover-card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { posters, socials, talks, teaching } from "@/lib/constants";
import { dissertation } from "@/lib/publications";
import { cn } from "@/lib/utils";
import { createFileRoute } from "@tanstack/react-router";
import { Download, ExternalLink, FlaskConical, ImageIcon } from "lucide-react";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function Figure({
  src,
  alt,
  caption,
  className,
}: {
  src?: string;
  alt: string;
  caption?: string;
  className?: string;
}) {
  return (
    <figure className={cn("w-full", className)}>
      <div className="relative aspect-4/3 overflow-hidden rounded-[16px] bg-pane-supporting">
        {src ? (
          <img
            src={src}
            alt={alt}
            className="size-full object-cover"
            loading="lazy"
          />
        ) : (
          <div
            role="img"
            aria-label={alt}
            className="flex size-full flex-col items-center justify-center gap-2 bg-surface-container text-on-surface-variant"
          >
            <ImageIcon className="size-8" aria-hidden />
            <span className="max-w-[16rem] text-center text-sm">{alt}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-on-surface-variant">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function AboutPage() {
  const termsOf = (t: string | readonly string[]) =>
    typeof t === "string" ? [t] : t;

  const termCount = teaching.reduce(
    (n, g) => n + g.courses.reduce((m, c) => m + termsOf(c.term).length, 0),
    0
  );

  return (
    <div className="mx-auto w-full max-w-360 px-4 pt-4 pb-10 m3-md:px-6 m3-md:py-6">
      <article className="mx-auto w-full max-w-6xl overflow-hidden rounded-[24px] bg-pane-primary">
      {/* Full-Width Tinted Header Band */}
      <header className="bg-pane-header px-6 py-8 sm:px-10 sm:py-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h1 className="font-heading text-3xl font-bold tracking-tight text-balance text-on-surface sm:text-5xl">
              Lifting pointwise geometry to dataset geometry
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-pretty text-on-surface-variant sm:text-lg">
              I&apos;m Keegan, a recent Ph.D. graduate in computer science from
              Duke University.
            </p>
            <p className="mt-3 text-sm font-medium text-on-surface-variant tabular-nums">
              Duke Ph.D. &apos;26 · UConn BSc &apos;21 · Burlington, VT
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <a
              href="/cv.pdf"
              className={buttonVariants({ variant: "default", size: "default" })}
            >
              <Download data-icon="inline-start" aria-hidden="true" />
              Download CV
            </a>
            <a
              href={socials[0].href}
              className={buttonVariants({
                variant: "secondary",
                size: "default",
              })}
            >
              {socials[0].icon}
              Email
            </a>
          </div>
        </div>
      </header>

      {/* 7/5 Swiss Magazine Spread */}
      <div className="grid divide-y divide-outline-variant lg:grid-cols-[7fr_5fr] lg:divide-x lg:divide-y-0">
        {/* Left Column: Dissertation + Narrative Story */}
        <div className="flex min-w-0 flex-col gap-10 px-6 py-8 sm:px-10">
          <section
            id="dissertation"
            aria-labelledby="dissertation-heading"
            className="flex flex-col gap-4 rounded-[20px] bg-primary-container p-6 text-on-primary-container sm:p-7"
          >
            <div className="flex items-center gap-2 text-sm font-semibold">
              <FlaskConical className="size-4 shrink-0" aria-hidden="true" />
              <span>Dissertation</span>
            </div>
            <h2
              id="dissertation-heading"
              className="font-heading text-2xl leading-tight font-bold tracking-tight text-balance sm:text-3xl"
            >
              Efficient Algorithms for Optimal Transport in Geometric Settings
            </h2>
            <p className="text-sm font-medium text-on-primary-container/90 sm:text-base">
              Duke University — Advised by {dissertation.advisor} (
              <span className="tabular-nums">{dissertation.year}</span>)
            </p>
            {dissertation.links?.[0] && (
              <div className="pt-1">
                <a
                  href={dissertation.links[0].href}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "border-on-primary-container/40 text-on-primary-container hover:bg-on-primary-container/10"
                  )}
                >
                  Read on {dissertation.links[0].label}
                  <ExternalLink data-icon="inline-end" aria-hidden="true" />
                </a>
              </div>
            )}
          </section>

          <section id="phd" aria-labelledby="phd-title" className="scroll-mt-20">
            <h2
              id="phd-title"
              className="font-heading text-2xl font-bold tracking-tight text-on-surface"
            >
              Ph.D. work
            </h2>
            <div className="typeset mt-3 max-w-prose text-base text-on-surface-variant [&_strong]:text-on-surface">
              <p>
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
                how do we efficiently move the structure of points into the
                realm of distributions? I developed scalable algorithms that
                bridged this gap for machine learning and data science.
              </p>
            </div>
          </section>

          <section
            id="undergrad"
            aria-labelledby="undergrad-title"
            className="scroll-mt-20"
          >
            <h2
              id="undergrad-title"
              className="font-heading text-2xl font-bold tracking-tight text-on-surface"
            >
              Undergraduate foundation
            </h2>
            <div className="typeset mt-3 max-w-prose text-base text-on-surface-variant [&_strong]:text-on-surface">
              <p>
                I hold Bachelor&apos;s Degrees in Computer Science and
                Mathematics from the University of Connecticut. My undergraduate
                research was multifaceted: I wrote my honors thesis on the Ricci
                flow under negative curvature and collaborated on projects
                spanning geometric data analysis, phylogenetic tree comparison,
                and high-dimensional entropic uncertainty relations.
              </p>
            </div>
          </section>

          <section
            id="beyond"
            aria-labelledby="beyond-title"
            className="scroll-mt-20"
          >
            <h2
              id="beyond-title"
              className="font-heading text-2xl font-bold tracking-tight text-on-surface"
            >
              Away from the whiteboard
            </h2>
            <div className="typeset mt-3 max-w-prose text-base text-on-surface-variant [&_strong]:text-on-surface">
              <p>
                Hiking, rock climbing, chess, Go, other board games, and poker.
                Formerly an avid runner, rower, and cross-country skier. Also
                play the cello and trumpet.
              </p>
            </div>
          </section>
        </div>

        {/* Right Column: Structured Academic Index */}
        <aside
          aria-label="Academic summary"
          className="flex min-w-0 flex-col gap-8 px-6 py-8 sm:px-8"
        >
          <section aria-labelledby="education-heading">
            <h2
              id="education-heading"
              className="mb-3 font-heading text-xl font-bold tracking-tight text-on-surface"
            >
              Education
            </h2>
            <ul className="flex flex-col gap-3 text-sm">
              <li className="flex flex-col gap-0.5">
                <p className="font-semibold text-on-surface">
                  PhD, Computer Science
                </p>
                <p className="flex items-baseline justify-between gap-2 text-on-surface-variant">
                  <span>Duke University</span>
                  <span className="tabular-nums">2026</span>
                </p>
              </li>
              <li className="flex flex-col gap-0.5">
                <p className="font-semibold text-on-surface">
                  BSc, Computer Science &amp; Math
                </p>
                <p className="flex items-baseline justify-between gap-2 text-on-surface-variant">
                  <span>University of Connecticut</span>
                  <span className="tabular-nums">2021</span>
                </p>
                <span className="text-xs text-on-surface-variant">
                  Summa Cum Laude
                </span>
              </li>
            </ul>
          </section>

          <Separator />

          <section aria-labelledby="talks-heading">
            <div className="mb-3 flex items-baseline justify-between gap-2">
              <h2
                id="talks-heading"
                className="font-heading text-xl font-bold tracking-tight text-on-surface"
              >
                Talks
              </h2>
              <span className="text-xs text-on-surface-variant tabular-nums">
                {talks.length} invited &amp; conference
              </span>
            </div>
            <ul className="divide-y divide-outline-variant">
              {talks.map((talk) => (
                <li
                  key={`${talk.title}-${talk.venue}`}
                  className="py-2.5 first:pt-0 last:pb-0"
                >
                  <p className="text-sm leading-snug font-medium text-on-surface">
                    {talk.title}
                  </p>
                  <span className="mt-0.5 block text-xs text-on-surface-variant tabular-nums">
                    {talk.venue}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <Separator />

          <section aria-labelledby="posters-heading">
            <div className="mb-3 flex items-baseline justify-between gap-2">
              <h2
                id="posters-heading"
                className="font-heading text-xl font-bold tracking-tight text-on-surface"
              >
                Posters
              </h2>
              <span className="text-xs text-on-surface-variant tabular-nums">
                {posters.length} presented
              </span>
            </div>
            <ul className="divide-y divide-outline-variant">
              {posters.map((poster) => (
                <li
                  key={`${poster.title}-${poster.venue}`}
                  className="py-2.5 first:pt-0 last:pb-0"
                >
                  <p className="text-sm leading-snug font-medium text-pretty text-on-surface">
                    {poster.title}
                  </p>
                  <span className="mt-0.5 block text-xs text-on-surface-variant tabular-nums">
                    {poster.venue}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <Separator />

          <section aria-labelledby="teaching-heading">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2
                id="teaching-heading"
                className="font-heading text-xl font-bold tracking-tight text-on-surface"
              >
                Teaching Assistant
              </h2>
              <Badge variant="outline" className="tabular-nums">
                {termCount} terms
              </Badge>
            </div>
            <div className="flex flex-col gap-4">
              {teaching.map((group) => (
                <div key={group.institution}>
                  <p className="text-xs font-semibold text-on-surface">
                    {group.institution}
                  </p>
                  <ul className="mt-1.5 flex flex-col gap-1.5 text-sm">
                    {group.courses.map((course) => (
                      <li
                        key={`${course.name}-${course.term}`}
                        className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5"
                      >
                        <span className="text-on-surface-variant">
                          {course.name}
                        </span>
                        <span className="ml-auto shrink-0 text-xs text-on-surface-variant tabular-nums">
                          {termsOf(course.term).join(", ")}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <Separator />

          <section aria-labelledby="topics-heading" className="flex flex-col gap-3">
            <h2
              id="topics-heading"
              className="font-heading text-xl font-bold tracking-tight text-on-surface"
            >
              Topics &amp; Tools
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {[
                "Optimal transport",
                "Clustering",
                "Computational geometry",
                "Boosting",
                "Approximation algorithms",
              ].map((topic) => (
                <Badge key={topic} variant="secondary">
                  {topic}
                </Badge>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["Python", "PyTorch"].map((tool) => (
                <Badge key={tool} variant="outline">
                  {tool}
                </Badge>
              ))}
            </div>
          </section>
        </aside>
      </div>

      <Separator />

      {/* Horizontal 3-Photo Gallery Strip */}
      <section aria-label="Gallery" className="px-6 py-8 sm:px-10">
        <div className="grid gap-6 sm:grid-cols-3">
          <Figure
            src="https://commons.wikimedia.org/wiki/Special:FilePath/Duke_Chapel,_West_Campus,_Duke_University,_Durham,_NC_(48960364438).jpg"
            alt="Photo of Duke University Campus"
            caption="Duke Chapel, West Campus, Duke University, Durham, NC. Photo by Warren LeMay via Wikimedia Commons (CC0 1.0)."
          />
          <Figure
            src="https://commons.wikimedia.org/wiki/Special:FilePath/Campus_view_-_University_of_Connecticut_-_DSC09948.JPG"
            alt="Photo from undergrad: campus, lab, or graduation"
            caption="Campus view of the University of Connecticut. Photo by Daderot via Wikimedia Commons (CC0 1.0)."
          />
          <Figure
            src="https://www.pigeonforge.com/wp-content/uploads/charlie-og.jpg"
            alt="Photo of a hobby: running, baking, hiking"
            caption="Charlie's Bunion. Photo by Up 'N Adam Adventures from Pigeonforge"
          />
        </div>
      </section>

      {/* Closing Contact Band */}
      <footer
        id="contact"
        className="flex flex-wrap items-center justify-between gap-6 scroll-mt-20 bg-pane-supporting px-6 py-7 sm:px-10"
      >
        <div>
          <h2 className="font-heading text-2xl font-bold tracking-tight text-on-surface">
            Let&apos;s talk
          </h2>
          <p className="mt-1.5 max-w-lg text-sm text-on-surface-variant sm:text-base">
            Open to research collaborations or questions about optimal
            transport, geometric algorithms, and machine learning.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={socials[0].href}
            className={buttonVariants({ variant: "default", size: "default" })}
          >
            {socials[0].icon}
            {socials[0].label}
          </a>
          <a
            href={socials.at(1)!.href}
            className={buttonVariants({ variant: "secondary", size: "default" })}
          >
            {socials.at(1)!.icon}
            {socials.at(1)!.label}
          </a>
          {socials.slice(2).map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              title={social.label}
              className="m3-motion-interactive grid size-10 place-items-center rounded-full border border-outline-variant bg-pane-primary text-on-surface hover:bg-secondary-container hover:text-on-secondary-container focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </footer>
      </article>
    </div>
  );
}
