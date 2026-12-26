import {
  Authors,
  PublicationLinks,
  VenueTag,
} from "@/components/publication-parts";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Separator } from "@/components/ui/separator";
import {
  formatCitation,
  formatVenueFullName,
  getBibtex,
  resolveAuthors,
  type Author,
  type Publication,
  type VenueMeta,
} from "@/lib/publications";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import "katex/dist/katex.min.css";
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileText,
} from "lucide-react";
import * as React from "react";

export function PublicationDetailPane({
  publication: p,
  abstractHtml,
  authorsById,
  venueMetaByCode,
  newer,
  older,
  showMobileBack = false,
}: {
  publication: Publication;
  abstractHtml: string;
  authorsById: Record<string, Author>;
  venueMetaByCode: Record<string, VenueMeta>;
  newer?: Publication | null;
  older?: Publication | null;
  showMobileBack?: boolean;
}) {
  const [copiedTarget, setCopiedTarget] = React.useState<
    "citation" | "bibtex" | null
  >(null);
  const [showBibtex, setShowBibtex] = React.useState(false);
  const copyTimerRef = React.useRef<number | null>(null);
  const resolvedAuthors = resolveAuthors(p.authorIds, authorsById);
  const bibtex = showBibtex ? getBibtex(p, authorsById, venueMetaByCode) : "";

  React.useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  async function copyText(
    target: "citation" | "bibtex",
    textToCopy: string
  ) {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedTarget(target);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedTarget((current) => (current === target ? null : current));
        copyTimerRef.current = null;
      }, 2000);
    } catch {
      // Clipboard can be unavailable (insecure context); fail quietly.
    }
  }

  const metaRows: [string, string | undefined][] = [
    ["Type", p.venueType === "workingPaper" ? "Working paper" : undefined],
    ["Venue", formatVenueFullName(p, venueMetaByCode)],
    ["Year", String(p.year)],
    ["Pages", p.pages || undefined],
  ];

  return (
    <article className="relative flex min-h-full min-w-0 flex-col">
      {/* Tinted Top Header Band */}
      <header className="border-b border-outline-variant/60 bg-pane-header px-5 py-6 m3-md:px-8 m3-md:py-8">
        {showMobileBack && (
          <Link
            to="/publications"
            className={cn(
              buttonVariants({ variant: "ghost", size: "default" }),
              "mb-3 -ml-3 m3-exp:hidden"
            )}
          >
            <ArrowLeft data-icon="inline-start" aria-hidden="true" />
            All publications
          </Link>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <VenueTag
            venueType={p.venueType}
            label={`${p.conference} ${p.year}`}
            className="tabular-nums"
          />
          {p.pages && (
            <Badge variant="outline" className="tabular-nums">
              {p.pages}
            </Badge>
          )}
        </div>

        <h1 className="mt-4 font-heading text-2xl leading-tight font-medium tracking-tight text-balance text-on-surface m3-md:text-3xl m3-exp:text-4xl">
          {p.title}
        </h1>
        <p className="mt-3 text-sm m3-md:text-base">
          <Authors authors={resolvedAuthors} />
          {p.alphabeticalAuthors && (
            <span className="ml-1.5 text-xs text-on-surface-variant">
              (α-β
              <span className="sr-only">
                , authors ordered alphabetically by last name
              </span>
              )
            </span>
          )}
        </p>
        <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-pretty text-on-surface-variant m3-md:text-base">
          {p.description}
        </p>

        <Collapsible open={showBibtex} onOpenChange={setShowBibtex}>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {p.href && (
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({ variant: "default" })}
              >
                <FileText data-icon="inline-start" aria-hidden="true" />
                Read the paper
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            <Button
              variant="secondary"
              onClick={() =>
                copyText("citation", formatCitation(p, authorsById))
              }
            >
              {copiedTarget === "citation" ? (
                <Check data-icon="inline-start" aria-hidden="true" />
              ) : (
                <Copy data-icon="inline-start" aria-hidden="true" />
              )}
              {copiedTarget === "citation" ? "Copied" : "Copy citation"}
            </Button>
            <CollapsibleTrigger render={<Button variant="outline" />}>
              {showBibtex ? "Hide BibTeX" : "Show BibTeX"}
            </CollapsibleTrigger>
            <span role="status" className="sr-only">
              {copiedTarget === "citation"
                ? "Citation copied to clipboard"
                : copiedTarget === "bibtex"
                  ? "BibTeX copied to clipboard"
                  : ""}
            </span>
          </div>

          <CollapsibleContent>
            <div className="pt-5 pb-1">
              <div className="max-w-3xl rounded-lg border border-outline-variant bg-pane-primary p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-on-surface-variant">
                    BibTeX
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="xs"
                    onClick={() => copyText("bibtex", bibtex)}
                  >
                    {copiedTarget === "bibtex" ? "Copied" : "Copy BibTeX"}
                  </Button>
                </div>
                <pre className="overflow-x-auto text-sm leading-relaxed break-words whitespace-pre-wrap text-on-surface">
                  <code>{bibtex}</code>
                </pre>
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </header>

      {/* Main Content Body */}
      <div className="flex flex-1 flex-col gap-8 px-5 py-7 m3-md:px-8 m3-md:py-8">
        <section aria-labelledby="abstract-heading">
          <h2
            id="abstract-heading"
            className="font-heading text-xl font-medium tracking-tight text-on-surface"
          >
            Abstract
          </h2>
          <div
            className="abstract-prose mt-3 w-full max-w-[60ch] text-base leading-relaxed text-on-surface m3-md:text-[1.0625rem]"
            dangerouslySetInnerHTML={{ __html: abstractHtml }}
          />
        </section>

        <Separator />

        <section
          aria-labelledby="details-heading"
          className="grid gap-8 m3-md:grid-cols-2"
        >
          <div>
            <h2
              id="details-heading"
              className="mb-3 font-heading text-base font-medium tracking-tight text-on-surface"
            >
              Details
            </h2>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2.5 text-sm">
              {metaRows
                .filter((entry): entry is [string, string] => Boolean(entry[1]))
                .map(([label, value]) => (
                  <React.Fragment key={label}>
                    <dt className="font-medium text-on-surface-variant">
                      {label}
                    </dt>
                    <dd className="font-medium text-on-surface tabular-nums">
                      {value}
                    </dd>
                  </React.Fragment>
                ))}
            </dl>
          </div>

          <div className="flex flex-col gap-4">
            {p.tags.length > 0 && (
              <div>
                <h3 className="mb-2 text-xs font-medium text-on-surface-variant">
                  Topics
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            {p.links.length > 0 && (
              <div>
                <h3 className="mb-2 text-xs font-medium text-on-surface-variant">
                  Resources
                </h3>
                <PublicationLinks links={p.links} />
              </div>
            )}
          </div>
        </section>

        {(newer || older) && (
          <>
            <Separator className="mt-auto" />
            <nav
              aria-label="More publications"
              className="grid gap-3 m3-md:grid-cols-2"
            >
              {newer ? <AdjacentLink p={newer} direction="newer" /> : <span />}
              {older ? <AdjacentLink p={older} direction="older" /> : <span />}
            </nav>
          </>
        )}
      </div>
    </article>
  );
}

function AdjacentLink({
  p,
  direction,
}: {
  p: Publication;
  direction: "newer" | "older";
}) {
  const isOlder = direction === "older";
  return (
    <Link
      to="/publications/$publicationId"
      params={{ publicationId: p.id }}
      className={cn(
        "m3-motion-interactive group flex flex-col gap-1 rounded-lg bg-pane-supporting p-4 outline-none hover:bg-surface-container-high focus-visible:ring-2 focus-visible:ring-ring",
        isOlder && "m3-md:items-end m3-md:text-right"
      )}
    >
      <span className="flex items-center gap-1 text-xs font-medium text-on-surface-variant">
        {!isOlder && <ChevronLeft aria-hidden="true" className="size-3.5" />}
        {isOlder ? "Older" : "Newer"}
        {isOlder && <ChevronRight aria-hidden="true" className="size-3.5" />}
      </span>
      <span className="line-clamp-2 font-heading text-sm leading-snug font-medium text-on-surface">
        {p.title}
      </span>
    </Link>
  );
}
