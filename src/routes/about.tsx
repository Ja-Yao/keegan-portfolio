import { AuthorHoverCard } from "@/components/author-hover-card";
import { Badge } from "@/components/ui/badge";
import {
  BentoBody,
  BentoCard,
  BentoGrid,
  BentoHeadline,
  BentoLabel,
} from "@/components/ui/bento";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { posters, socials, talks, teaching } from "@/lib/constants";
import { dissertation } from "@/lib/publications";
import { cn } from "@/lib/utils";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  Download,
  ExternalLink,
  FlaskConical,
  ImageIcon,
} from "lucide-react";
import type { ReactNode } from "react";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

/**
 * Image frame. Pass `src` to show a real photo; without it you get a
 * placeholder so the layout is easy to judge before you have images.
 */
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
        <figcaption className="mt-3 text-sm text-on-surface-variant">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * One alternating row. Write the copy as children (JSX, links, badges: whatever).
 * `flip` puts the image on the left on desktop. On mobile the image always
 * comes after the text.
 */
function Row({
  id,
  title,
  flip = false,
  figure,
  children,
}: {
  id: string;
  title: string;
  flip?: boolean;
  figure: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid scroll-mt-20 items-center gap-8 rounded-[24px] bg-pane-primary p-6 sm:p-10 md:grid-cols-2 md:gap-12"
    >
      <div className={cn("flex flex-col gap-5", flip && "md:order-2")}>
        <h2
          id={`${id}-title`}
          className="font-heading text-3xl font-bold tracking-tight text-on-surface sm:text-4xl"
        >
          {title}
        </h2>
        <div className="typeset max-w-prose text-base text-on-surface-variant sm:text-lg [&_strong]:text-on-surface">
          {children}
        </div>
      </div>
      <div className={cn(flip && "md:order-1")}>{figure}</div>
    </section>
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
    <div className="flex flex-col gap-5">
      <div id="top" className="flex flex-col gap-5">
        {/* ------------------------------ Hero ------------------------------ */}
        <section className="rounded-[24px] bg-pane-primary p-6 sm:p-10 lg:p-12">
          <div className="max-w-4xl">
            <h1 className="font-heading text-4xl font-bold tracking-tight text-balance text-on-surface sm:text-6xl lg:text-7xl">
              Lifting pointwise geometry to dataset geometry
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-balance text-on-surface-variant sm:text-xl">
              I'm Keegan, a recent Ph.D. graduate in computer science from Duke
              University.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="/cv.pdf"
                className={buttonVariants({ variant: "default", size: "lg" })}
              >
                <Download data-icon="inline-start" aria-hidden /> Download CV
              </a>
              <a
                href="#phd"
                className={buttonVariants({ size: "lg", variant: "outline" })}
              >
                Read my story
                <ArrowDown data-icon="inline-end" aria-hidden />
              </a>
            </div>
          </div>
        </section>

        {/* ------------------------------ Bento Grid ------------------------------ */}
        <section
          id="glance"
          aria-labelledby="glance-title"
          className="scroll-mt-20"
        >
          <h2
            id="glance-title"
            className="mb-4 px-1 font-heading text-2xl font-bold tracking-tight text-on-surface sm:text-3xl"
          >
            The short version
          </h2>
          <BentoGrid className="gap-4 sm:gap-5">
            {/* ── Dissertation (4 cols, 2 rows) + Education + Links stacked beside it ── */}
            <BentoCard
              title="Dissertation"
              icon={FlaskConical}
              colSpan={4}
              rowSpan={2}
              tone="accent"
            >
              <BentoHeadline size="lg">
                Efficient Algorithms for Optimal Transport in Geometric Settings
              </BentoHeadline>
              <div className="mt-auto flex flex-col gap-3">
                <p className="text-sm font-medium text-on-primary-container/90 sm:text-base">
                  Duke University — Advised by {dissertation.advisor} (
                  <span className="tabular-nums">{dissertation.year}</span>)
                </p>
                {dissertation.links?.[0] && (
                  <a
                    href={dissertation.links[0].href}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "w-fit border-on-primary-container/40 text-on-primary-container hover:bg-on-primary-container/10"
                    )}
                  >
                    Read on {dissertation.links[0].label}
                    <ExternalLink data-icon="inline-end" aria-hidden />
                  </a>
                )}
              </div>
            </BentoCard>

            <BentoCard aria-label="Education" colSpan={2}>
              <BentoHeadline>Education</BentoHeadline>
              <ul className="mt-auto flex flex-col gap-3">
                <li className="flex flex-col gap-0.5">
                  <p className="font-semibold text-on-surface">
                    PhD, Computer Science
                  </p>
                  <BentoBody className="flex items-baseline justify-between gap-2 text-on-surface-variant">
                    <span>Duke University</span>
                    <span className="tabular-nums">2026</span>
                  </BentoBody>
                </li>
                <li className="flex flex-col gap-0.5">
                  <p className="font-semibold text-on-surface">
                    BSc, Computer Science &amp; Mathematics
                  </p>
                  <BentoBody className="flex items-baseline justify-between gap-2 text-on-surface-variant">
                    <span>University of Connecticut</span>
                    <span className="tabular-nums">2021</span>
                  </BentoBody>
                  <span className="text-xs text-on-surface-variant">
                    Summa Cum Laude
                  </span>
                </li>
              </ul>
            </BentoCard>

            <BentoCard aria-label="Links" colSpan={2} tone="muted">
              <BentoHeadline>Find me elsewhere</BentoHeadline>
              <ul className="mt-auto flex flex-wrap gap-2">
                {socials.slice(1).map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      aria-label={social.label}
                      title={social.label}
                      className="grid size-11 place-items-center rounded-full border border-outline-variant bg-surface-container-low text-on-surface transition-colors duration-(--dur-effects-fast) ease-(--ease-spring-effects-fast) hover:bg-secondary-container hover:text-on-secondary-container focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                      {social.icon}
                    </a>
                  </li>
                ))}
              </ul>
              <BentoBody className="text-on-surface-variant">
                Based in Burlington, VT
              </BentoBody>
            </BentoCard>

            {/* ── Talks (3 cols, 2 rows) + Posters (3 cols, 1 row) + Teaching (3 cols, 1 row) ── */}
            <BentoCard
              aria-label="Talks"
              colSpan={3}
              rowSpan={2}
              tone="pastel"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                <BentoHeadline>Talks</BentoHeadline>
                <span className="text-xs whitespace-nowrap text-on-surface-variant tabular-nums">
                  {talks.length} invited &amp; conference
                </span>
              </div>
              <ul className="mt-3 flex flex-1 flex-col justify-between gap-2.5">
                {talks.map((talk) => (
                  <li
                    key={`${talk.title}-${talk.venue}`}
                    className="border-b border-outline-variant pb-2 last:border-none last:pb-0"
                  >
                    <p className="text-sm leading-snug text-on-surface">
                      {talk.title}
                    </p>
                    <span className="text-xs font-semibold text-on-surface-variant tabular-nums">
                      {talk.venue}
                    </span>
                  </li>
                ))}
              </ul>
            </BentoCard>

            <BentoCard aria-label="Posters" colSpan={3} rowSpan={1}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                <BentoHeadline>Posters</BentoHeadline>
                <span className="text-xs whitespace-nowrap text-on-surface-variant tabular-nums">
                  {posters.length} presented
                </span>
              </div>
              <ul className="mt-3 flex flex-col gap-3">
                {posters.map((poster) => (
                  <li
                    key={`${poster.title}-${poster.venue}`}
                    className="border-b border-outline-variant pb-3 last:border-none last:pb-0"
                  >
                    <p className="text-sm font-medium text-pretty text-on-surface">
                      {poster.title}
                    </p>
                    <span className="text-xs text-on-surface-variant tabular-nums">
                      {poster.venue}
                    </span>
                  </li>
                ))}
              </ul>
            </BentoCard>

            <BentoCard
              aria-label="Teaching Assistant"
              colSpan={3}
              rowSpan={1}
              tone="muted"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <BentoHeadline>Teaching Assistant</BentoHeadline>
                <Badge variant="outline" className="shrink-0 tabular-nums">
                  {termCount} terms
                </Badge>
              </div>

              <div className="flex flex-1 flex-col justify-evenly gap-3">
                {teaching.map((group) => (
                  <div key={group.institution}>
                    <div className="flex items-baseline justify-between gap-2">
                      <BentoLabel className="text-on-surface">
                        {group.institution}
                      </BentoLabel>
                      <span className="shrink-0 text-xs whitespace-nowrap text-on-surface-variant tabular-nums">
                        {group.courses.length} courses
                      </span>
                    </div>
                    <ul className="mt-2 flex flex-col gap-1.5 text-sm">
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
            </BentoCard>

            <BentoCard aria-label="Topics and Tools" colSpan={6}>
              <BentoHeadline>Topics &amp; Tools</BentoHeadline>
              <div className="mt-auto grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <BentoLabel className="text-on-surface-variant">
                    Topics
                  </BentoLabel>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "Optimal transport",
                      "Clustering",
                      "Computational geometry",
                      "Boosting",
                      "Approximation algorithms",
                    ].map((m) => (
                      <Badge key={m} variant="secondary">
                        {m}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <BentoLabel className="text-on-surface-variant">
                    Tools
                  </BentoLabel>
                  <div className="flex flex-wrap gap-1.5">
                    {["Python", "PyTorch"].map((t) => (
                      <Badge key={t} variant="outline">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </BentoCard>
          </BentoGrid>
        </section>
        <Separator />
        {/* ----------------------- Alternating sections ---------------------- */}
        <Row
          id="phd"
          title="Ph.D. work"
          figure={
            <Figure
              src="https://commons.wikimedia.org/wiki/Special:FilePath/Duke_Chapel,_West_Campus,_Duke_University,_Durham,_NC_(48960364438).jpg"
              alt="Photo of Duke University Campus"
              caption="Duke Chapel, West Campus, Duke University, Durham, NC. Photo by Warren LeMay via Wikimedia Commons (CC0 1.0)."
            />
          }
        >
          <p>
            I completed my Ph.D. in Computer Science at Duke University, advised
            by{" "}
            <AuthorHoverCard
              name="Pankaj K. Agarwal"
              link="https://users.cs.duke.edu/~pankaj/"
              position={[
                "RJR Nabisco Professor of Computer Science",
                "Professor of Mathematics",
              ]}
              affiliation="Duke University"
            />
            . My research focused on the geometry of optimal transport (OT): how
            do we efficiently move the structure of points into the realm of
            distributions? I developed scalable algorithms that bridged this gap
            for machine learning and data science.
          </p>
        </Row>

        <Row
          id="undergrad"
          title="Undergraduate foundation"
          flip
          figure={
            <Figure
              src="https://commons.wikimedia.org/wiki/Special:FilePath/Campus_view_-_University_of_Connecticut_-_DSC09948.JPG"
              alt="Photo from undergrad: campus, lab, or graduation"
              caption="Campus view of the University of Connecticut. Photo by Daderot via Wikimedia Commons (CC0 1.0)."
            />
          }
        >
          <p>
            I hold Bachelor's Degrees in Computer Science and Mathematics from
            the University of Connecticut. My undergraduate research was
            multifaceted: I wrote my honors thesis on the Ricci flow under
            negative curvature and collaborated on projects spanning geometric
            data analysis, phylogenetic tree comparison, and high-dimensional
            entropic uncertainty relations.
          </p>
        </Row>

        <Row
          id="beyond"
          title="Away from the whiteboard"
          figure={
            <Figure
              src="https://www.pigeonforge.com/wp-content/uploads/charlie-og.jpg"
              alt="Photo of a hobby: running, baking, hiking"
              caption="Charlie's Bunion. Photo by Up 'N Adam Adventures from Pigeonforge"
            />
          }
        >
          <p>
            Hiking, rock climbing, chess, Go, other board games, and poker. Formerly an avid runner, rower, and cross-country skier. Also play the cello and trumpet.
          </p>
        </Row>

        <Separator />

        {/* ------------------------------ Contact ----------------------------- */}
        <section
          id="contact"
          className="scroll-mt-20 rounded-[24px] bg-pane-supporting p-8 sm:p-10"
        >
          <h2 className="font-heading text-3xl font-bold tracking-tight text-on-surface sm:text-4xl">
            Let's talk
          </h2>
          <p className="mt-4 max-w-xl text-lg text-on-surface-variant">
            Open to research collaborations or questions about optimal transport, geometric algorithms and machine learning. Please reach out via email or connect below.
          </p>
          <ul className="mt-8 flex flex-wrap gap-3">
            <li key={socials[0].label}>
              <a
                href={socials[0].href}
                className={buttonVariants({
                  variant: "default",
                  size: "lg",
                })}
              >
                {socials[0].icon}
                {socials[0].label}
              </a>
            </li>
            <li key={socials.at(1)!.label}>
              <a
                href={socials.at(1)!.href}
                className={buttonVariants({
                  variant: "secondary",
                  size: "lg",
                })}
              >
                {socials.at(1)!.icon}
                {socials.at(1)!.label}
              </a>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
