import profileImage from "@/assets/profile1.jpeg";
import { CorrespondenceFooter } from "@/components/correspondence-footer";
import { VenueTag } from "@/components/publication-parts";
import { buttonVariants } from "@/components/ui/button";
import { getHomePageData } from "@/lib/portfolio.functions";
import { cn } from "@/lib/utils";
import { createFileRoute, Link, useLoaderData } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";

export const Route = createFileRoute("/")({
  loader: () => getHomePageData(),
  staleTime: 5 * 60_000,
  component: App,
});

function App() {
  const { profile } = useLoaderData({ from: "__root__" });
  const { featuredPublications } = Route.useLoaderData();
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 py-4 m3-md:gap-16 m3-md:px-6 m3-md:py-6">
      {/* Band 1: M3 Expressive Hero Poster Pane */}
      <header className="grid w-full gap-6 rounded-[2rem] bg-hero-surface p-6 text-on-hero-surface m3-md:grid-cols-[minmax(0,1fr)_18rem] m3-md:gap-8 m3-md:rounded-[3rem] m3-md:p-8 m3-exp:grid-cols-12 m3-exp:gap-10">
        <div className="flex flex-col justify-center gap-6 m3-exp:col-span-6 m3-exp:gap-8">
          <h1 className="font-sans text-[clamp(2.25rem,9.5vw,3.25rem)] leading-[1.02] font-normal tracking-[-0.035em] whitespace-nowrap text-on-hero-surface m3-md:text-[clamp(2.125rem,4.5vw,4rem)] m3-md:leading-[0.98] m3-md:tracking-[-0.04em]">
            {profile.ownerName}
          </h1>

          <p className="max-w-[44ch] text-base leading-[1.65] text-pretty text-on-hero-surface/90 m3-md:text-lg m3-md:leading-[1.62] m3-exp:text-xl m3-exp:leading-[1.58]">
            I design simple geometric and combinatorial primitives to structure
            and accelerate numerical optimization. This perspective has been
            shaped through computational optimal transport (OT). My work today
            exploits OT insights for broader machine learning and data analysis
            challenges, powering advances in clustering over distributions,
            processing of dynamic and high-dimensional data, robustness to noisy
            data, and flow-based generative modeling.
          </p>

          <p className="text-base font-medium tracking-tight text-on-hero-surface/75 m3-md:text-lg m3-exp:text-xl">
            {profile.role}
          </p>
        </div>

        {/* Portrait (inner radius = outer − padding: 32−24=8px mobile, 48−32=16px m3-md+) */}
        <div className="relative aspect-square w-full overflow-hidden rounded-md bg-surface-container-highest m3-md:aspect-auto m3-md:h-full m3-md:rounded-xl m3-exp:col-span-5 m3-exp:col-start-8">
          <img
            src={profileImage}
            alt="Portrait of Keegan Yao sitting on a boulder surrounded by evergreen trees"
            width={640}
            height={853}
            fetchPriority="high"
            className="size-full origin-[56%_40%] scale-[1.42] object-cover object-[50%_38%] m3-md:absolute m3-md:inset-0"
          />
        </div>
      </header>

      {/* Band 2: Selected Work + M3 Expressive Segmented List */}
      <section
        aria-labelledby="selected-work-heading"
        className="w-full"
        ref={sectionRef}
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2
            id="selected-work-heading"
            className="font-heading text-3xl font-medium tracking-tight text-on-surface m3-exp:text-4xl"
          >
            Selected work
          </h2>
          <Link
            to="/publications"
            className={cn(
              buttonVariants({ variant: "secondary" }),
              "h-11 px-5 active:rounded-lg"
            )}
          >
            View all publications
            <ArrowRight data-icon="inline-end" aria-hidden="true" />
          </Link>
        </div>

        <ul className="flex flex-col gap-0.5">
          {featuredPublications.map((item) => (
            <li key={item.id} className="group/item">
              <Link
                to="/publications/$publicationId"
                params={{ publicationId: item.id }}
                className={cn(
                  "group block rounded-sm bg-surface-container-low px-5 py-5 outline-none m3-motion-interactive",
                  "group-first/item:rounded-t-xl group-last/item:rounded-b-xl",
                  "hover:rounded-lg hover:bg-surface-container-high focus-visible:ring-2 focus-visible:ring-ring active:rounded-xl",
                  "m3-md:grid m3-md:grid-cols-[4rem_minmax(0,1fr)] m3-md:items-baseline m3-md:gap-x-6 m3-md:px-6",
                  "m3-exp:grid-cols-[4.5rem_minmax(0,1fr)_auto] m3-exp:gap-x-8 m3-exp:py-6"
                )}
              >
                {/* Compact top row: year + badge */}
                <div className="mb-2 flex items-center justify-between gap-3 m3-md:hidden">
                  <span className="text-sm font-medium text-on-surface-variant tabular-nums">
                    {item.year}
                  </span>
                  <VenueTag
                    venueType={item.venueType}
                    label={item.conference}
                  />
                </div>

                {/* Medium+ Year column */}
                <span className="hidden text-sm font-medium text-on-surface-variant tabular-nums m3-md:block">
                  {item.year}
                </span>

                {/* Title + summary */}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="font-heading text-lg leading-snug font-medium text-balance text-on-surface m3-motion-interactive group-hover:text-primary m3-exp:text-xl">
                      {item.title}
                    </h3>
                    {/* Medium-only inline badge */}
                    <VenueTag
                      venueType={item.venueType}
                      label={item.conference}
                      className="hidden shrink-0 m3-md:inline-flex m3-exp:hidden"
                    />
                  </div>
                  <p className="mt-1.5 max-w-[60ch] text-sm leading-relaxed text-on-surface-variant">
                    {item.description}
                  </p>
                </div>

                {/* Expanded+ Venue column */}
                <VenueTag
                  venueType={item.venueType}
                  label={item.conference}
                  className="hidden shrink-0 m3-exp:inline-flex"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Band 3: Correspondence Pane & Running Colophon */}
      <CorrespondenceFooter />
    </div>
  );
}
