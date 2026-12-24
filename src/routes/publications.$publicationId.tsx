import { Authors, PublicationLinks } from "@/components/publication-parts";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { Publication } from "@/lib/publications";
import {
  formatCitation,
  formatVenueFullName,
  getAdjacent,
  getBibtex,
  getPublication,
  venueClasses,
} from "@/lib/publications";
import {
  createFileRoute,
  Link,
  notFound,
  useNavigate,
} from "@tanstack/react-router";
import "katex/dist/katex.min.css";
import { Check, ChevronLeft, ChevronRight, Copy, FileText } from "lucide-react";
import * as React from "react";
import Markdown from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkMath from "remark-math";

export const Route = createFileRoute("/publications/$publicationId")({
  loader: ({ params }) => {
    const publication = getPublication(params.publicationId);
    if (!publication) throw notFound();
    return { publication, ...getAdjacent(params.publicationId) };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData?.publication.title ?? "Publication" },
      {
        name: "description",
        content: loaderData?.publication.description ?? "",
      },
    ],
  }),
  notFoundComponent: PublicationNotFound,
  component: PublicationPage,
});

function Abstract({ content }: { content: string }) {
  const text = content.replace(/^[ \t]+/gm, "").trim();
  return (
    <div className="typeset mt-3 max-w-[65ch] text-[1.125rem]">
      <Markdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
        {text}
      </Markdown>
    </div>
  );
}

function PublicationPage() {
  const { publication: p, newer, older } = Route.useLoaderData();
  const [copied, setCopied] = React.useState(false);
  const [showBibtex, setShowBibtex] = React.useState(false);
  const bibtex = getBibtex(p);

  async function copyText(textToCopy: string) {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be unavailable (insecure context); fail quietly.
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start lg:gap-5">
      <article className="min-w-0 overflow-hidden rounded-[24px] bg-pane-primary">
        <header className="bg-pane-header px-6 py-6 sm:px-10 sm:py-8">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink
                  render={<Link to="/publications">Publications</Link>}
                />
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem className="min-w-0">
                <BreadcrumbPage className="block max-w-56 truncate sm:max-w-md">
                  {p.title}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <Badge className={`mt-6 ${venueClasses[p.venueType]} tabular-nums`}>
            {p.conference} {p.year}
          </Badge>
          <h1 className="mt-4 font-heading text-3xl leading-tight font-bold tracking-tight text-balance text-on-surface sm:text-4xl md:text-5xl">
            {p.title}
          </h1>
          <p className="mt-4">
            <Authors authors={p.authors} />
          </p>
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-pretty text-on-surface-variant sm:text-lg">
            {p.description}
          </p>

          <Collapsible open={showBibtex} onOpenChange={setShowBibtex}>
            <div className="mt-6 flex flex-wrap gap-3">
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
                variant="outline"
                onClick={() => copyText(formatCitation(p))}
              >
                {copied ? (
                  <Check data-icon="inline-start" aria-hidden="true" />
                ) : (
                  <Copy data-icon="inline-start" aria-hidden="true" />
                )}
                {copied ? "Copied" : "Copy citation"}
              </Button>
              <CollapsibleTrigger render={<Button variant="ghost" />}>
                {showBibtex ? "Hide BibTeX" : "Show BibTeX"}
              </CollapsibleTrigger>
              <span role="status" className="sr-only">
                {copied ? "Citation copied to clipboard" : ""}
              </span>
            </div>

            <CollapsibleContent>
              <div className="pt-6 pb-1">
                <div className="max-w-3xl rounded-[12px] bg-pane-primary p-4">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-on-surface-variant">
                      BibTeX
                    </span>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => copyText(bibtex)}
                    >
                      {copied ? "Copied" : "Copy BibTeX"}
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

        <div className="px-6 py-8 sm:px-10 sm:py-10">
          <section aria-labelledby="abstract-heading">
            <h2
              id="abstract-heading"
              className="font-heading text-xl font-bold tracking-tight"
            >
              Abstract
            </h2>
            <Abstract content={p.abstract} />
          </section>

          <Separator className="mt-12 mb-8" />
          <nav
            aria-label="More publications"
            className="grid gap-3 sm:grid-cols-2"
          >
            {newer ? <AdjacentLink p={newer} direction="newer" /> : <span />}
            {older ? <AdjacentLink p={older} direction="older" /> : <span />}
          </nav>
        </div>
      </article>

      <aside className="rounded-[24px] bg-pane-supporting p-6 lg:sticky lg:top-5">
        <h2 className="mb-4 font-heading text-base font-bold tracking-tight text-on-surface">
          Details
        </h2>
        <DetailList p={p} />
        {p.links.length > 0 && (
          <div className="mt-8">
            <h2 className="mb-3 text-xs font-semibold text-on-surface-variant">
              Resources
            </h2>
            <PublicationLinks links={p.links} stacked />
          </div>
        )}
      </aside>
    </div>
  );
}

function DetailList({ p }: { p: Publication }) {
  const rows: [string, string | undefined][] = [
    ["Type", p.venueType === "workingPaper" ? "Working paper" : undefined],
    ["Venue", formatVenueFullName(p)],
    ["Year", String(p.year)],
    ["Pages", p.pages || undefined],
  ];

  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-t border-outline-variant pt-4 text-sm">
      {rows
        .filter((entry): entry is [string, string] => Boolean(entry[1]))
        .map(([label, value]) => (
          <React.Fragment key={label}>
            <dt className="text-sm font-medium text-on-surface-variant">
              {label}
            </dt>
            <dd className="text-sm font-medium text-on-surface tabular-nums">
              {value}
            </dd>
          </React.Fragment>
        ))}
    </dl>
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
        "group flex flex-col gap-1 rounded-[16px] bg-pane-supporting p-4 transition-colors duration-(--dur-effects-fast) ease-(--ease-spring-effects-fast) outline-none hover:bg-surface-container-high focus-visible:ring-2 focus-visible:ring-ring",
        isOlder && "sm:items-end sm:text-right"
      )}
    >
      <span className="flex items-center gap-1 text-sm text-muted-foreground">
        {!isOlder && <ChevronLeft aria-hidden="true" className="size-4" />}
        {isOlder ? "Older" : "Newer"}
        {isOlder && <ChevronRight aria-hidden="true" className="size-4" />}
      </span>
      <span className="line-clamp-2 text-lg leading-snug">{p.title}</span>
    </Link>
  );
}

function PublicationNotFound() {
  const { publicationId } = Route.useParams();
  const navigate = useNavigate();
  return (
    <div className="mx-auto w-full max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-semibold">Publication not found</h1>
      <p className="mt-3 text-muted-foreground">
        There is no publication with the ID “{publicationId}”. It may have been
        renamed or removed.
      </p>
      <Button
        className="mt-8"
        onClick={() => navigate({ to: "/publications" })}
      >
        View all publications
      </Button>
    </div>
  );
}
