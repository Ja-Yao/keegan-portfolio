import profileImage from "@/assets/profile1.jpeg";
import { EMAIL_ADDRESS, socials } from "@/lib/constants";
import {
  publications,
  venueClasses,
  venueSwatchClasses,
} from "@/lib/publications";
import { cn } from "@/lib/utils";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Copy, FileDown, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/")({ component: App });

function App() {
  const featured = publications
    .filter((item) => item.featuredOrder !== undefined)
    .sort((a, b) => a.featuredOrder! - b.featuredOrder!);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
        timerRef.current = null;
      }, 2400);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  }

  return (
    <div className="flex flex-col">
      {/* Band 1: Full-bleed Swiss Hero Poster */}
      <header className="w-full border-b border-outline-variant/60 bg-hero-surface text-on-hero-surface">
        <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-8 px-4 py-8 m3-md:gap-10 m3-md:px-6 m3-md:py-10 m3-exp:min-h-[min(86svh,840px)] m3-exp:px-8 m3-exp:py-12 m3-lg:min-h-[min(90svh,860px)] m3-lg:px-12">
          {/* Top lockup */}
          <div className="flex flex-col gap-2 m3-md:flex-row m3-md:items-start m3-md:justify-between m3-md:gap-8">
            <h1 className="font-sans text-[clamp(2.5rem,11vw,3.25rem)] leading-[1.02] font-normal tracking-[-0.035em] text-on-hero-surface m3-md:order-2 m3-md:text-right m3-md:text-[clamp(2.125rem,4.5vw,4.5rem)] m3-md:leading-[0.96] m3-md:tracking-[-0.04em]">
              Keegan
              <span className="m3-md:hidden"> </span>
              <br className="hidden m3-md:block" />
              Yao
            </h1>
            <p className="font-sans text-lg leading-snug font-normal tracking-[-0.02em] m3-md:order-1 m3-md:text-[clamp(2.125rem,4.5vw,4.5rem)] m3-md:leading-[0.96] m3-md:tracking-[-0.04em]">
              <span className="text-on-hero-surface/60">Computer Science</span>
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
              I design simple geometric and combinatorial primitives to
              structure and accelerate numerical optimization. This perspective
              has been shaped through computational optimal transport (OT). My
              work today exploits OT insights for broader machine learning and
              data analysis challenges, powering advances in clustering over
              distributions, processing of dynamic and high-dimensional data,
              robustness to noisy data, and flow-based generative modeling.
            </p>
          </div>

          <p className="text-xs font-normal tracking-wide text-on-hero-surface/65">
            Based in Burlington, VT
          </p>
        </div>
      </header>

      {/* Band 2: Open Selected Work List */}
      <section
        aria-labelledby="selected-work-heading"
        className="w-full bg-surface"
      >
        <div className="mx-auto w-full max-w-7xl px-4 py-12 m3-md:px-6 m3-md:py-16 m3-exp:px-8 m3-lg:px-12 m3-lg:py-20">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-outline-variant pb-5">
            <h2
              id="selected-work-heading"
              className="font-heading text-3xl font-semibold tracking-tight text-on-surface m3-exp:text-4xl"
            >
              Selected work
            </h2>
            <Link
              to="/publications"
              className="inline-flex min-h-12 items-center text-sm font-medium text-primary underline underline-offset-4 m3-motion-interactive hover:text-primary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              View all publications
            </Link>
          </div>

          <ul className="divide-y divide-outline-variant border-b border-outline-variant">
            {featured.map((item) => (
              <li key={item.id}>
                <Link
                  to="/publications/$publicationId"
                  params={{ publicationId: item.id }}
                  className={cn(
                    "group -mx-3 block px-3 py-6 m3-motion-interactive",
                    "hover:bg-surface-container-low focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                    "m3-md:grid m3-md:grid-cols-[4rem_minmax(0,1fr)] m3-md:items-baseline m3-md:gap-x-6",
                    "m3-exp:grid-cols-[4.5rem_minmax(0,1fr)_auto] m3-exp:gap-x-8 m3-exp:py-7"
                  )}
                >
                  {/* Compact top row: year + badge */}
                  <div className="mb-2 flex items-center justify-between gap-3 m3-md:hidden">
                    <span className="text-sm font-medium text-on-surface-variant tabular-nums">
                      {item.year}
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-md px-2.5 py-0.5 text-xs font-semibold",
                        venueClasses[item.venueType]
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "size-1.5 rounded-full",
                          venueSwatchClasses[item.venueType]
                        )}
                      />
                      {item.conference}
                    </span>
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
                      <span
                        className={cn(
                          "hidden shrink-0 items-center gap-1.5 rounded-md px-2.5 py-0.5 text-xs font-semibold m3-md:inline-flex m3-exp:hidden",
                          venueClasses[item.venueType]
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "size-1.5 rounded-full",
                            venueSwatchClasses[item.venueType]
                          )}
                        />
                        {item.conference}
                      </span>
                    </div>
                    <p className="mt-1.5 max-w-[62ch] text-sm leading-relaxed text-on-surface-variant">
                      {item.description}
                    </p>
                  </div>

                  {/* Expanded+ Venue column */}
                  <span
                    className={cn(
                      "hidden shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold m3-exp:inline-flex",
                      venueClasses[item.venueType]
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "size-1.5 rounded-full",
                        venueSwatchClasses[item.venueType]
                      )}
                    />
                    {item.conference}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Band 3: Correspondence & Running Colophon */}
      <footer className="w-full border-t border-outline-variant bg-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 m3-md:px-6 m3-md:py-16 m3-exp:px-8 m3-lg:px-12 m3-lg:py-20">
          <div className="grid gap-10 m3-exp:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] m3-exp:gap-12">
            <div>
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-on-surface m3-exp:text-3xl">
                Correspondence
              </h2>
              <p className="mt-3 max-w-[42ch] text-base leading-relaxed text-on-surface-variant">
                Open to research collaborations or questions about optimal
                transport, geometric algorithms, and machine learning.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleCopy("cta-email", EMAIL_ADDRESS)}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-on-primary outline-none m3-motion-interactive hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] active:rounded-lg"
                >
                  {copiedKey === "cta-email" ? (
                    <>
                      <Check className="size-4" aria-hidden="true" />
                      <span>Email copied</span>
                    </>
                  ) : (
                    <>
                      <Mail className="size-4" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
                <a
                  href="/cv.pdf"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-secondary-container px-5 text-sm font-medium text-on-secondary-container outline-none m3-motion-interactive hover:bg-surface-container-highest focus-visible:ring-2 focus-visible:ring-ring active:rounded-lg"
                >
                  <FileDown className="size-4" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </div>
              <span className="sr-only" aria-live="polite">
                {copiedKey === "cta-email"
                  ? "Email address copied to clipboard"
                  : copiedKey
                    ? "Copied to clipboard"
                    : ""}
              </span>
            </div>

            <dl className="divide-y divide-outline-variant/70 m3-exp:divide-y-0">
              {socials.map((s) => {
                const isCopied = copiedKey === s.label;
                return (
                  <div
                    key={s.label}
                    className="grid min-h-12 grid-cols-[6.75rem_minmax(0,1fr)] items-center gap-x-4 py-1.5 m3-md:grid-cols-[8.5rem_minmax(0,1fr)]"
                  >
                    <dt className="text-sm text-on-surface-variant">
                      {s.label}
                    </dt>
                    <dd className="flex min-w-0 items-center gap-2">
                      {s.copyValue ? (
                        <>
                          <a
                            href={s.href}
                            target={
                              s.href.startsWith("http") ? "_blank" : undefined
                            }
                            rel={
                              s.href.startsWith("http")
                                ? "noreferrer"
                                : undefined
                            }
                            className="truncate text-sm font-medium text-on-surface underline-offset-4 hover:text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                          >
                            {s.displayValue}
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopy(s.label, s.copyValue!)}
                            aria-label={`Copy ${s.label}`}
                            className="relative grid size-8 shrink-0 place-items-center rounded-full text-on-surface-variant outline-none m3-motion-interactive before:absolute before:-inset-2 hover:bg-surface-container-high hover:text-on-surface focus-visible:ring-2 focus-visible:ring-ring active:rounded-sm"
                          >
                            {isCopied ? (
                              <Check
                                className="size-4 text-primary"
                                aria-hidden="true"
                              />
                            ) : (
                              <Copy className="size-4" aria-hidden="true" />
                            )}
                          </button>
                        </>
                      ) : (
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex min-h-11 items-center gap-1.5 truncate text-sm font-medium text-on-surface underline-offset-4 hover:text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                        >
                          <span className="truncate">{s.displayValue}</span>
                          <ArrowUpRight
                            className="size-4 shrink-0 text-on-surface-variant m3-motion-interactive group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-outline-variant pt-6 text-xs text-on-surface-variant">
            <span>Keegan Yao</span>
            <span>Computer Science Researcher</span>
            <span>Burlington, VT</span>
            <span className="tabular-nums">2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
