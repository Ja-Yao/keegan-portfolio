import profileImage from "@/assets/profile1.jpeg";
import { CorrespondenceFooter } from "@/components/correspondence-footer";
import { VenueTag } from "@/components/publication-parts";
import { buttonVariants } from "@/components/ui/button";
import { publications } from "@/lib/publications";
import { cn } from "@/lib/utils";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({ component: App });

function App() {
  const featured = publications
    .filter((item) => item.featuredOrder !== undefined)
    .sort((a, b) => a.featuredOrder! - b.featuredOrder!);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 py-4 m3-md:gap-16 m3-md:px-6 m3-md:py-6">
      {/* Band 1: M3 Expressive Hero Poster Pane */}
      <header className="flex w-full flex-col justify-between gap-8 rounded-4xl bg-hero-surface p-6 text-on-hero-surface m3-md:gap-10 m3-md:p-8 m3-exp:min-h-[min(82svh,780px)] m3-exp:p-10 m3-lg:min-h-[min(84svh,800px)] m3-lg:p-12">
        {/* Top lockup */}
        <div className="flex flex-col gap-2 m3-md:flex-row m3-md:items-start m3-md:justify-between m3-md:gap-8">
          <h1 className="font-sans text-[clamp(2.5rem,11vw,3.25rem)] leading-[1.02] font-normal tracking-[-0.035em] text-on-hero-surface m3-md:order-2 m3-md:text-right m3-md:text-[clamp(2.125rem,4.5vw,4.5rem)] m3-md:leading-[0.96] m3-md:tracking-[-0.04em]">
            Keegan
            <span className="m3-md:hidden"> </span>
            <br className="hidden m3-md:block" />
            Yao
          </h1>
          <p className="font-sans text-lg leading-snug font-normal tracking-[-0.02em] m3-md:order-1 m3-md:text-[clamp(2.125rem,4.5vw,4.5rem)] m3-md:leading-[0.96] m3-md:tracking-[-0.04em]">
            <span className="text-on-hero-surface/75">Computer Science</span>
            <span className="m3-md:hidden"> </span>
            <br className="hidden m3-md:block" />
            <span className="text-on-hero-surface">Researcher</span>
          </p>
        </div>

        {/* Bottom content grid */}
        <div className="grid gap-8 m3-md:grid-cols-[minmax(0,1fr)_17rem] m3-md:items-center m3-exp:grid-cols-12 m3-exp:items-center">
          {/* Portrait (rounded-2xl / 20px M3 CornerLargeIncreased) */}
          <div className="aspect-square w-full overflow-hidden rounded-2xl bg-surface-container-highest m3-md:order-2 m3-md:aspect-4/5 m3-exp:col-span-5 m3-exp:col-start-8 m3-exp:max-h-145">
            <img
              src={profileImage}
              alt="Portrait of Keegan Yao sitting on a boulder surrounded by evergreen trees"
              width={640}
              height={853}
              loading="eager"
              className="size-full scale-[1.42] origin-[56%_40%] object-cover object-[50%_38%]"
            />
          </div>

          <p className="max-w-[44ch] text-base leading-[1.65] text-pretty text-on-hero-surface/90 m3-md:order-1 m3-md:text-lg m3-md:leading-[1.62] m3-exp:col-span-6 m3-exp:text-xl m3-exp:leading-[1.58]">
            I design simple geometric and combinatorial primitives to structure
            and accelerate numerical optimization. This perspective has been
            shaped through computational optimal transport (OT). My work today
            exploits OT insights for broader machine learning and data analysis
            challenges, powering advances in clustering over distributions,
            processing of dynamic and high-dimensional data, robustness to noisy
            data, and flow-based generative modeling.
          </p>
        </div>

        <p className="text-xs font-normal tracking-wide text-on-hero-surface/75">
          Based in Burlington, VT
        </p>
      </header>

      {/* Band 2: Selected Work + M3 Expressive Segmented List */}
      <section
        aria-labelledby="selected-work-heading"
        className="w-full"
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
          {featured.map((item) => (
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
