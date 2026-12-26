import {
  createFileRoute,
  Link,
  Outlet,
  useParams,
} from "@tanstack/react-router";
import { Check, Search, SlidersHorizontal, X } from "lucide-react";
import { startTransition, useEffect, useRef, useState } from "react";

import { VenueTag } from "@/components/publication-parts";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Separator } from "@/components/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { getPublicationsPageData } from "@/lib/portfolio.functions";
import {
  filterPublications,
  formatShortAuthor,
  matchesEntryFilters,
  resolveAuthors,
  venueSwatchClasses,
  type PublicationLink,
  type VenueType,
} from "@/lib/publications";
import { cn } from "@/lib/utils";

const VENUE_TYPES: { value: VenueType; label: string }[] = [
  { value: "conference", label: "Conference" },
  { value: "journal", label: "Journal" },
  { value: "workingPaper", label: "Working Paper" },
];

function toStringList(value: unknown): string[] {
  const arr = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? [value]
      : [];
  return arr.filter((item): item is string => typeof item === "string");
}

export type PublicationsSearch = {
  q?: string;
  venue?: string[];
  type?: VenueType[];
  topic?: string[];
};

export const Route = createFileRoute("/publications")({
  validateSearch: (search: Record<string, unknown>): PublicationsSearch => {
    const validVenues = toStringList(search.venue)
      .map((v) => v.trim())
      .filter(Boolean);
    const validTypes = toStringList(search.type).filter((t): t is VenueType =>
      VENUE_TYPES.some((item) => item.value === t)
    );
    const validTopics = toStringList(search.topic)
      .map((t) => t.trim())
      .filter(Boolean);

    return {
      q: typeof search.q === "string" && search.q ? search.q : undefined,
      venue: validVenues.length ? validVenues : undefined,
      type: validTypes.length ? validTypes : undefined,
      topic: validTopics.length ? validTopics : undefined,
    };
  },
  loader: () => getPublicationsPageData(),
  staleTime: 5 * 60_000,
  head: () => ({
    meta: [
      { title: "Publications" },
      {
        name: "description",
        content:
          "Papers on optimal transport and its applications in machine learning.",
      },
    ],
  }),
  component: PublicationsLayout,
});

function EntryLinks({ links }: { links?: PublicationLink[] }) {
  if (!links || links.length === 0) return null;
  return (
    <ul className="mt-2 flex flex-wrap gap-1.5">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({
              variant: "outline",
              size: "xs",
              className: "text-base",
            })}
          >
            {link.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function PublicationsLayout() {
  const {
    publications,
    dissertation,
    otherManuscripts,
    authorsById,
    venues,
    topics,
  } = Route.useLoaderData();
  const {
    q,
    venue: rawSelected = [],
    type: selectedTypes = [],
    topic: rawSelectedTopics = [],
  } = Route.useSearch();
  const selected = rawSelected.filter((v) => venues.includes(v));
  const selectedTopics = rawSelectedTopics.filter((t) => topics.includes(t));
  const navigate = Route.useNavigate();
  const params = useParams({ strict: false });
  const [query, setQuery] = useState(q ?? "");
  const [prevQ, setPrevQ] = useState(q);
  if (q !== prevQ) {
    setPrevQ(q);
    setQuery(q ?? "");
  }
  const [filtersOpen, setFiltersOpen] = useState(false);
  const detailScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    detailScrollRef.current?.scrollTo({ top: 0 });
  }, [params.publicationId]);

  const activeFilterCount =
    selected.length + selectedTypes.length + selectedTopics.length;
  const hasFilters = Boolean(query || activeFilterCount);

  const results = filterPublications(
    publications,
    {
      q: query,
      venue: selected,
      type: selectedTypes,
      topic: selectedTopics,
    },
    authorsById
  );

  const hasVenueOrTypeFilter = selected.length > 0 || selectedTypes.length > 0;
  const filteredDissertation =
    !hasVenueOrTypeFilter &&
    dissertation &&
    matchesEntryFilters(dissertation, {
      query,
      selectedTopics,
      authorsById,
    })
      ? dissertation
      : null;

  const filteredManuscripts = hasVenueOrTypeFilter
    ? []
    : otherManuscripts.filter((item) =>
        matchesEntryFilters(item, { query, selectedTopics, authorsById })
      );

  const totalMatchCount =
    results.length +
    (filteredDissertation ? 1 : 0) +
    filteredManuscripts.length;

  const selectedId = params.publicationId ?? results[0]?.id;

  function updateSearch(
    updater: (prev: PublicationsSearch) => PublicationsSearch
  ) {
    navigate({
      to: params.publicationId
        ? "/publications/$publicationId"
        : "/publications",
      params: params.publicationId
        ? { publicationId: params.publicationId }
        : undefined,
      search: updater,
      replace: true,
    });
  }

  function updateQuery(value: string) {
    setQuery(value);
    startTransition(() => {
      updateSearch((prev) => ({ ...prev, q: value || undefined }));
    });
  }

  function updateVenues(next: string[]) {
    updateSearch((prev) => ({ ...prev, venue: next.length ? next : undefined }));
  }

  function updateTypes(next: VenueType[]) {
    updateSearch((prev) => ({ ...prev, type: next.length ? next : undefined }));
  }

  function updateTopics(next: string[]) {
    updateSearch((prev) => ({ ...prev, topic: next.length ? next : undefined }));
  }

  function clearFilters() {
    setQuery("");
    updateSearch(() => ({}));
  }

  const hasDetailRoute = Boolean(params.publicationId);

  return (
    <div
      className={cn(
        "mx-auto w-full max-w-7xl",
        hasDetailRoute
          ? "px-0 pt-0 pb-0 m3-exp:px-6 m3-exp:py-6"
          : "px-4 pt-4 pb-6 m3-md:px-6 m3-md:py-6"
      )}
    >
      <div className="grid gap-6 m3-exp:h-[calc(100dvh-3rem)] m3-exp:grid-cols-[20rem_minmax(0,1fr)] m3-exp:overflow-hidden m3-exp:p-0.5 m3-lg:grid-cols-[24rem_minmax(0,1fr)]">
      {/* Left Column: Luminous Pill Search Bar + Scrollable Publications List Pane */}
      <aside
        aria-label="Search and publications list"
        className={cn(
          "flex flex-col gap-4 m3-exp:h-full m3-exp:min-h-0",
          hasDetailRoute && "hidden m3-exp:flex"
        )}
      >
        <search className="shrink-0">
          <InputGroup>
            <InputGroupAddon align="inline-start">
              <Search aria-hidden="true" />
            </InputGroupAddon>
            <InputGroupInput
              type="search"
              value={query}
              onChange={(e) => updateQuery(e.target.value)}
              placeholder="Search papers, authors…"
              aria-label="Search publications"
              className="[&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  size="icon-xs"
                  onClick={() => updateQuery("")}
                  aria-label="Clear search"
                >
                  <X aria-hidden="true" />
                </InputGroupButton>
              </InputGroupAddon>
            )}
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                size="sm"
                onClick={() => setFiltersOpen((prev) => !prev)}
                aria-expanded={filtersOpen}
                aria-label="Toggle filters"
                className={cn(
                  "rounded-full",
                  (filtersOpen || activeFilterCount > 0) &&
                    "bg-secondary-container text-on-secondary-container"
                )}
              >
                <SlidersHorizontal aria-hidden="true" />
                {activeFilterCount > 0 && (
                  <span className="text-xs font-medium tabular-nums">
                    {activeFilterCount}
                  </span>
                )}
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </search>

        {/* Scrollable Publications List Pane */}
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-4xl bg-pane-supporting">
          <Collapsible open={filtersOpen} onOpenChange={setFiltersOpen}>
            <CollapsibleContent>
              <div className="flex flex-col gap-4 border-b border-outline-variant p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-on-surface-variant">
                    Filter publications
                  </span>
                  {hasFilters && (
                    <Button variant="ghost" size="xs" onClick={clearFilters}>
                      Clear all
                    </Button>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-xs font-medium text-on-surface-variant">
                    Type
                  </span>
                  <ToggleGroup
                    multiple
                    value={selectedTypes}
                    onValueChange={(next) => updateTypes(next as VenueType[])}
                    spacing={2}
                    className="w-full flex-wrap"
                  >
                    {VENUE_TYPES.map((item) => {
                      const active = selectedTypes.includes(item.value);
                      return (
                        <ToggleGroupItem
                          key={item.value}
                          value={item.value}
                          size="sm"
                        >
                          {active ? (
                            <Check aria-hidden="true" />
                          ) : (
                            <span
                              aria-hidden="true"
                              className={cn(
                                "size-2 shrink-0 rounded-full",
                                venueSwatchClasses[item.value]
                              )}
                            />
                          )}
                          {item.label}
                        </ToggleGroupItem>
                      );
                    })}
                  </ToggleGroup>
                </div>

                {topics.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-medium text-on-surface-variant">
                      Topics
                    </span>
                    <ToggleGroup
                      multiple
                      value={selectedTopics}
                      onValueChange={updateTopics}
                      spacing={2}
                      className="w-full flex-wrap"
                    >
                      {topics.map((topic) => (
                        <ToggleGroupItem key={topic} value={topic} size="sm">
                          {selectedTopics.includes(topic) && (
                            <Check aria-hidden="true" />
                          )}
                          {topic}
                        </ToggleGroupItem>
                      ))}
                    </ToggleGroup>
                  </div>
                )}

                <div className="flex flex-col gap-2">
                  <span className="text-xs font-medium text-on-surface-variant">
                    Venue
                  </span>
                  <ToggleGroup
                    multiple
                    value={selected}
                    onValueChange={updateVenues}
                    spacing={2}
                    className="w-full flex-wrap"
                  >
                    {venues.map((v) => (
                      <ToggleGroupItem key={v} value={v} size="sm">
                        {selected.includes(v) && <Check aria-hidden="true" />}
                        {v}
                      </ToggleGroupItem>
                    ))}
                  </ToggleGroup>
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>

          <div className="flex items-center justify-between gap-2 px-4 pt-4 pb-2">
            <h1 className="font-heading text-base font-medium tracking-tight text-on-surface m3-exp:hidden">
              Publications
            </h1>
            <h2 className="hidden font-heading text-base font-medium tracking-tight text-on-surface m3-exp:block">
              Publications
            </h2>
            <span
              role="status"
              aria-live="polite"
              className="text-base font-medium text-on-surface-variant tabular-nums"
            >
              {totalMatchCount} {totalMatchCount === 1 ? "entry" : "entries"}
            </span>
          </div>

          <div className="relative min-h-0 flex-1 overflow-y-auto px-3 pb-4">
            {totalMatchCount === 0 ? (
              <Empty className="py-12">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <Search aria-hidden="true" />
                  </EmptyMedia>
                  <EmptyTitle>No matches</EmptyTitle>
                  <EmptyDescription>
                    Try another search term or clear filters.
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Button variant="default" size="sm" onClick={clearFilters}>
                    Clear filters
                  </Button>
                </EmptyContent>
              </Empty>
            ) : (
              <div className="flex flex-col gap-4">
                {results.length > 0 && (
                  <ul className="flex flex-col gap-1">
                    {results.map((p) => {
                      const active = p.id === selectedId;
                      return (
                        <li key={p.id}>
                          <Link
                            to="/publications/$publicationId"
                            params={{ publicationId: p.id }}
                            search={(prev) => prev}
                            className={cn(
                              "flex flex-col gap-1.5 rounded-xl p-3.5 outline-none m3-motion-interactive focus-visible:ring-2 focus-visible:ring-ring",
                              active
                                ? "bg-secondary-container text-on-secondary-container"
                                : "text-on-surface hover:bg-surface-container-high"
                            )}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <VenueTag
                                venueType={p.venueType}
                                label={p.conference}
                                className="px-2.5 py-0.5 text-base"
                              />
                              <span
                                className={cn(
                                  "text-base font-medium tabular-nums",
                                  active
                                    ? "text-on-secondary-container/80"
                                    : "text-on-surface-variant"
                                )}
                              >
                                {p.year}
                              </span>
                            </div>
                            <h3 className="line-clamp-2 font-heading text-base leading-snug font-medium">
                              {p.title}
                            </h3>
                            <p
                              className={cn(
                                "line-clamp-1 text-base",
                                active
                                  ? "text-on-secondary-container/80"
                                  : "text-on-surface-variant"
                              )}
                            >
                              {resolveAuthors(p.authorIds, authorsById).map(
                                (author, i) => (
                                  <span key={author.id}>
                                    {i > 0 && ", "}
                                    <span
                                      className={
                                        author.isOwner
                                          ? "font-medium"
                                          : undefined
                                      }
                                    >
                                      {formatShortAuthor(author)}
                                    </span>
                                  </span>
                                )
                              )}
                            </p>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}

                {filteredDissertation && (
                  <>
                    <Separator />
                    <section className="px-1">
                      <h3 className="mb-2 px-1 text-base font-medium text-on-surface-variant">
                        Ph.D. Dissertation
                      </h3>
                      <div className="rounded-lg bg-pane-primary p-3.5">
                        <div className="flex items-center justify-between gap-2">
                          {filteredDissertation.institution && (
                            <Badge className="gap-1.5 border-transparent bg-thesis-soft px-2.5 py-0.5 text-base text-thesis-soft-foreground">
                              <span
                                aria-hidden="true"
                                className="size-1.5 shrink-0 rounded-full bg-thesis-swatch"
                              />
                              {filteredDissertation.institution}
                            </Badge>
                          )}
                          <span className="text-base text-on-surface-variant tabular-nums">
                            {filteredDissertation.year}
                          </span>
                        </div>
                        <p className="mt-1.5 font-heading text-base leading-snug font-medium text-on-surface">
                          {filteredDissertation.title}
                        </p>
                        <EntryLinks links={filteredDissertation.links} />
                      </div>
                    </section>
                  </>
                )}

                {filteredManuscripts.length > 0 && (
                  <>
                    <Separator />
                    <section className="px-1">
                      <h3 className="mb-2 px-1 text-base font-medium text-on-surface-variant">
                        Other Manuscripts
                      </h3>
                      <ul className="flex flex-col gap-2">
                        {filteredManuscripts.map((item) => (
                          <li
                            key={item.id}
                            className="rounded-lg bg-pane-primary p-3.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-base font-medium text-on-surface-variant">
                                {item.venueOrNote}
                              </span>
                              <span className="text-base text-on-surface-variant tabular-nums">
                                {item.year}
                              </span>
                            </div>
                            <p className="mt-1 font-heading text-base leading-snug font-medium text-on-surface">
                              {item.title}
                            </p>
                            <EntryLinks links={item.links} />
                          </li>
                        ))}
                      </ul>
                    </section>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Right Column: Active Publication Detail Pane */}
      <div
        ref={detailScrollRef}
        className={cn(
          "relative min-w-0 overflow-hidden bg-pane-primary m3-exp:h-full m3-exp:min-h-0 m3-exp:overflow-y-auto m3-exp:rounded-4xl",
          !hasDetailRoute && "hidden m3-exp:block"
        )}
      >
        <Outlet />
      </div>
      </div>
    </div>
  );
}
