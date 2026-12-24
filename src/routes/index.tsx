import profileImage from "@/assets/profile1.jpeg";
import { Badge } from "@/components/ui/badge";
import {
  BentoBody,
  BentoCard,
  BentoGrid,
  BentoHeadline,
  BentoLabel,
} from "@/components/ui/bento";
import { publications, venueClasses } from "@/lib/publications";
import { socials } from "@/lib/constants";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Mail } from "lucide-react";

export const Route = createFileRoute("/")({ component: App });

function App() {
  const featured = publications
    .filter((item) => item.featuredOrder !== undefined)
    .sort((a, b) => a.featuredOrder! - b.featuredOrder!);

  return (
    <div className="w-full">
      {/*
        Desktop (6 cols) relies on grid-flow-dense auto-placement, so the DOM
        order is: name, photo, contact, papers. That resolves to
          name    (4x2) | photo (2x2)
          contact (2x2) | papers (4x2)
      */}
      <BentoGrid className="gap-4 sm:gap-5 @3xl:auto-rows-[minmax(clamp(7rem,max(14cqw,calc((100svh-8rem)/4)),22rem),auto)]">
        {/* Name */}
        <BentoCard colSpan={4} rowSpan={2} tone="pastel">
          {/* pb-[0.1em] keeps the "g" descender clear of the bio below */}
          <BentoHeadline
            role="heading"
            aria-level={1}
            size="lg"
            className="pb-[0.1em] text-[clamp(2.75rem,7cqw,6rem)] leading-[0.92] tracking-tighter"
          >
            Keegan Yao
          </BentoHeadline>
          <BentoBody className="max-w-[65ch] text-base leading-relaxed text-on-surface-variant sm:text-lg">
            I design simple geometric and combinatorial primitives to structure and accelerate numerical optimization. This perspective has been shaped through computational optimal transport (OT). My work today exploits OT insights for broader machine learning and data analysis challenges, powering advances in clustering over distributions, processing of dynamic and high-dimensional data, robustness to noisy data, and flow-based generative modeling.
          </BentoBody>
          <BentoLabel className="mt-auto text-sm font-semibold text-on-surface-variant sm:text-base">
            Computer Science Researcher
          </BentoLabel>
        </BentoCard>

        {/* Photo (full-bleed) */}
        <BentoCard
          colSpan={2}
          rowSpan={2}
          className="relative min-h-72 p-0 @3xl:min-h-0"
        >
          <img
            src={profileImage}
            alt="Portrait of Keegan Yao"
            width={640}
            height={640}
            loading="eager"
            className="absolute inset-0 size-full object-cover object-[50%_40%]"
          />
        </BentoCard>

        {/* Contact */}
        <BentoCard
          colSpan={2}
          rowSpan={2}
          tone="accent"
          title="Contact"
          icon={Mail}
        >
          <BentoBody className="text-base leading-relaxed text-on-primary-container/90">
            Open to research collaborations or questions about Optimal
            Transport. Please reach out via email or connect below.
          </BentoBody>
          <ul className="mt-auto flex flex-col gap-1.5">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className="inline-flex w-full items-center gap-3 text-base font-semibold underline-offset-4 hover:underline sm:text-lg"
                >
                  <span className="[&>svg]:size-[1em]" aria-hidden="true">
                    {s.icon}
                  </span>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </BentoCard>

        {/* Papers */}
        <BentoCard
          colSpan={4}
          rowSpan={2}
          title="Selected work"
          icon={BookOpen}
        >
          <ul className="flex flex-1 flex-col divide-y divide-outline-variant">
            {featured.map((item) => (
              <li key={item.id} className="flex flex-1">
                <Link
                  to="/publications/$publicationId"
                  params={{ publicationId: item.id }}
                  className="flex w-full flex-col items-start justify-center gap-2 rounded-sm px-2 py-3 transition-colors duration-(--dur-effects-fast) ease-(--ease-spring-effects-fast) hover:bg-surface-container-high"
                >
                  <div className="flex w-full flex-row items-start justify-between gap-3">
                    <span className="line-clamp-3 leading-snug font-semibold text-on-surface">
                      {item.title}
                    </span>
                    <Badge className={venueClasses[item.venueType]}>
                      {item.conference}
                    </Badge>
                  </div>
                  <span className="line-clamp-3 text-sm leading-snug text-on-surface-variant">
                    {item.description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/publications"
            className="self-start text-sm font-medium text-primary underline underline-offset-4 transition-colors duration-(--dur-effects-fast) ease-(--ease-spring-effects-fast) hover:text-primary/80"
          >
            View all publications
          </Link>
        </BentoCard>
      </BentoGrid>
    </div>
  );
}
