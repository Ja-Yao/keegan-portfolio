import { createFileRoute, Link } from "@tanstack/react-router";
import "katex/dist/katex.min.css";
import { ArrowUp, Check, ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";
import Markdown from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkMath from "remark-math";

import { PublicationLinks } from "@/components/publication-parts";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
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
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  allPublications,
  dissertation,
  formatShortAuthor,
  matchesEntryFilters,
  matchesQuery,
  otherManuscripts,
  OWNER_NAME,
  topics,
  venueClasses,
  venues,
  venueSwatchClasses,
  type PublicationLink,
  type VenueType,
} from "@/lib/publications";
import { cn } from "cn";

const VENUE_TYPES: { value: VenueType; label: string }[] = [
  { value: "conference", label: "Conference" },
  { value: "journal", label: "Journal" },
  { value: "workingPaper", label: "Working Paper" },
];

type PublicationsSearch = {
  q?: string;
  venue?: string[];
  type?: VenueType[];
  topic?: string[];
};

export const Route = createFileRoute("/publications/")({
  validateSearch: (search: Record<string, unknown>): PublicationsSearch => {
    const rawVenues = Array.isArray(search.venue)
      ? search.venue
      : typeof search.venue === "string"
        ? [search.venue]
        : [];
    const validVenues = rawVenues.filter(
      (v): v is string => typeof v === "string" && venues.includes(v)
    );

    const rawTypes = Array.isArray(search.type)
      ? search.type
      : typeof search.type === "string"
        ? [search.type]
        : [];
    const validTypes = rawTypes.filter(
      (t): t is VenueType =>
        typeof t === "string" && VENUE_TYPES.some((item) => item.value === t)
    );

    const rawTopics = Array.isArray(search.topic)
      ? search.topic
      : typeof search.topic === "string"
        ? [search.topic]
        : [];
    const validTopics = rawTopics.filter(
      (t): t is string => typeof t === "string" && topics.includes(t)
    );

    return {
      q: typeof search.q === "string" && search.q ? search.q : undefined,
      venue: validVenues.length ? validVenues : undefined,
      type: validTypes.length ? validTypes : undefined,
      topic: validTopics.length ? validTopics : undefined,
    };
  },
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
  component: PublicationsPage,
});

function EntryLinks({
  links,
  stacked,
  className,
}: {
  links?: PublicationLink[];
  stacked?: boolean;
  className?: string;
}) {
  if (!links || links.length === 0) return null;

  return (
    <ul
      className={cn(
        "flex gap-2",
        stacked ? "flex-col" : "flex-wrap",
        className
      )}
    >
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className={cn(
              buttonVariants({ variant: "outline" }),
              stacked ? "w-full justify-start" : "h-8 gap-1.5 px-2.5 text-xs"
            )}
          >
            {link.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function PublicationsPage() {
  const {
    q,
    venue: selected = [],
    type: selectedTypes = [],
    topic: selectedTopics = [],
  } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [query, setQuery] = useState(q ?? "");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [expandedAbstracts, setExpandedAbstracts] = useState<
    Record<string, boolean>
  >({});

  function toggleAbstract(id: string) {
    setExpandedAbstracts((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const results = allPublications.filter(
    (p) =>
      (selected.length === 0 || selected.includes(p.conference)) &&
      (selectedTypes.length === 0 || selectedTypes.includes(p.venueType)) &&
      (selectedTopics.length === 0 ||
        selectedTopics.every((t) => p.tags.includes(t))) &&
      matchesQuery(p, query)
  );

  const byYear = (() => {
    const groups = new Map<number, typeof results>();
    for (const p of results) {
      groups.set(p.year, [...(groups.get(p.year) ?? []), p]);
    }
    return [...groups.entries()];
  })();

  const hasVenueOrTypeFilter = selected.length > 0 || selectedTypes.length > 0;

  const filteredDissertation =
    dissertation &&
    !hasVenueOrTypeFilter &&
    matchesEntryFilters(dissertation, { query, selectedTopics })
      ? dissertation
      : null;

  const filteredManuscripts = hasVenueOrTypeFilter
    ? []
    : otherManuscripts.filter((item) =>
        matchesEntryFilters(item, { query, selectedTopics })
      );

  const hasAnyResults =
    results.length > 0 ||
    filteredDissertation !== null ||
    filteredManuscripts.length > 0;

  const totalMatchCount =
    results.length +
    (filteredDissertation ? 1 : 0) +
    filteredManuscripts.length;

  const hasAlphabeticalMatch =
    results.some((p) => p.alphabeticalAuthors) ||
    Boolean(filteredDissertation?.alphabeticalAuthors) ||
    filteredManuscripts.some((item) => item.alphabeticalAuthors);

  const activeFilterCount =
    selected.length + selectedTypes.length + selectedTopics.length;
  const hasFilters = Boolean(query || activeFilterCount);

  function updateTopics(next: string[]) {
    navigate({
      search: (prev) => ({ ...prev, topic: next.length ? next : undefined }),
      replace: true,
    });
  }

  function toggleTopic(topic: string) {
    const checked = !selectedTopics.includes(topic);
    updateTopics(
      checked
        ? [...selectedTopics, topic]
        : selectedTopics.filter((x) => x !== topic)
    );
  }

  function updateQuery(value: string) {
    setQuery(value);
    navigate({
      search: (prev) => ({ ...prev, q: value || undefined }),
      replace: true,
    });
  }

  function updateVenues(next: string[]) {
    navigate({
      search: (prev) => ({ ...prev, venue: next.length ? next : undefined }),
      replace: true,
    });
  }

  function toggleVenue(v: string) {
    const checked = !selected.includes(v);
    updateVenues(checked ? [...selected, v] : selected.filter((x) => x !== v));
  }

  function updateTypes(next: VenueType[]) {
    navigate({
      search: (prev) => ({ ...prev, type: next.length ? next : undefined }),
      replace: true,
    });
  }

  function toggleType(t: VenueType) {
    const checked = !selectedTypes.includes(t);
    updateTypes(
      checked ? [...selectedTypes, t] : selectedTypes.filter((x) => x !== t)
    );
  }

  function clearFilters() {
    setQuery("");
    navigate({ search: {}, replace: true });
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[20rem_minmax(0,1fr)] lg:items-start lg:gap-5">
      {/* Left Supporting Column: Luminous Pill Search + Tonal Filter Pane */}
      <aside
        aria-label="Search and filters"
        className="flex flex-col gap-4 lg:sticky lg:top-5"
      >
        <InputGroup>
          <InputGroupAddon align="inline-start">
            <Search aria-hidden="true" />
          </InputGroupAddon>
          <InputGroupInput
            type="search"
            value={query}
            onChange={(e) => updateQuery(e.target.value)}
            placeholder="Search papers, authors..."
            aria-label="Search publications"
            className="[&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                size="icon-xs"
                onClick={() => updateQuery("")}
                aria-label="Clear search"
                className="rounded-full"
              >
                <X aria-hidden="true" />
              </InputGroupButton>
            </InputGroupAddon>
          )}
        </InputGroup>

        <section className="rounded-[24px] bg-pane-supporting p-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h2 className="font-heading text-base font-bold tracking-tight text-on-surface">
                Filters
              </h2>
              <span
                role="status"
                aria-live="polite"
                className="text-xs font-medium text-on-surface-variant tabular-nums"
              >
                {totalMatchCount} {totalMatchCount === 1 ? "entry" : "entries"}
              </span>
            </div>
            <div className="flex items-center gap-1">
              {hasFilters && (
                <Button variant="ghost" size="xs" onClick={clearFilters}>
                  Clear
                </Button>
              )}
              <Button
                variant="secondary"
                size="xs"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                aria-expanded={mobileFiltersOpen}
                className="rounded-full lg:hidden"
              >
                <SlidersHorizontal data-icon="inline-start" aria-hidden="true" />
                {activeFilterCount > 0 ? `(${activeFilterCount})` : "Show"}
              </Button>
            </div>
          </div>

          <div
            className={cn(
              "mt-5 flex-col gap-5",
              mobileFiltersOpen ? "flex" : "hidden lg:flex"
            )}
          >
            <div className="flex flex-col gap-2">
              <h3 className="text-xs font-semibold text-on-surface-variant">
                Type
              </h3>
              <ToggleGroup
                multiple
                value={selectedTypes}
                onValueChange={(next) => updateTypes(next as VenueType[])}
                spacing={1}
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
                            "size-2 shrink-0 rounded-[2px]",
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
                <h3 className="text-xs font-semibold text-on-surface-variant">
                  Topics
                </h3>
                <ToggleGroup
                  multiple
                  value={selectedTopics}
                  onValueChange={updateTopics}
                  spacing={1}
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
              <h3 className="text-xs font-semibold text-on-surface-variant">
                Venue
              </h3>
              <ToggleGroup
                multiple
                value={selected}
                onValueChange={updateVenues}
                spacing={1}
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
        </section>
      </aside>

      {/* Right Primary Pane: Tinted Header Band + Swiss Internal List + Squircle FAB */}
      <div className="relative min-w-0 overflow-hidden rounded-[24px] bg-pane-primary">
        <header className="bg-pane-header px-6 py-6 sm:px-8 sm:py-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="font-heading text-3xl font-bold tracking-tight text-balance text-on-surface sm:text-4xl">
              Publications
            </h1>
            {hasAlphabeticalMatch && (
              <span className="text-xs text-on-surface-variant">
                (α-β) indicates alphabetical author order
              </span>
            )}
          </div>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-pretty text-on-surface-variant sm:text-base">
            Research on optimal transport: how to move one distribution onto
            another at the lowest cost, and what that makes possible in machine
            learning.
          </p>

          {activeFilterCount > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {selectedTopics.map((topic) => (
                <Button
                  key={topic}
                  variant="secondary"
                  size="sm"
                  aria-label={`Remove ${topic} topic filter`}
                  onClick={() => toggleTopic(topic)}
                  className="rounded-full bg-secondary-container text-on-secondary-container hover:bg-surface-container-highest active:rounded-md"
                >
                  {topic}
                  <X data-icon="inline-end" aria-hidden="true" />
                </Button>
              ))}
              {selectedTypes.map((t) => {
                const label =
                  VENUE_TYPES.find((item) => item.value === t)?.label ?? t;
                return (
                  <Button
                    key={t}
                    variant="secondary"
                    size="sm"
                    aria-label={`Remove ${label} filter`}
                    onClick={() => toggleType(t)}
                    className="rounded-full bg-secondary-container text-on-secondary-container hover:bg-surface-container-highest active:rounded-md"
                  >
                    {label}
                    <X data-icon="inline-end" aria-hidden="true" />
                  </Button>
                );
              })}
              {selected.map((v) => (
                <Button
                  key={v}
                  variant="secondary"
                  size="sm"
                  aria-label={`Remove ${v} filter`}
                  onClick={() => toggleVenue(v)}
                  className="rounded-full bg-secondary-container text-on-secondary-container hover:bg-surface-container-highest active:rounded-md"
                >
                  {v}
                  <X data-icon="inline-end" aria-hidden="true" />
                </Button>
              ))}
            </div>
          )}
        </header>

        <div className="px-6 py-2 sm:px-8 sm:py-4">
          {!hasAnyResults ? (
            <Empty className="py-20">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Search aria-hidden="true" />
                </EmptyMedia>
                <EmptyTitle>No publications found</EmptyTitle>
                <EmptyDescription>
                  Try a different search term or remove a filter.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button variant="default" onClick={clearFilters}>
                  Clear filters
                </Button>
              </EmptyContent>
            </Empty>
          ) : (
            <div className="divide-y divide-outline-variant">
              {byYear.map(([year, items]) => (
                <section
                  key={year}
                  aria-labelledby={`year-${year}`}
                  className="grid gap-4 py-8 first:pt-4 md:grid-cols-[4.5rem_minmax(0,1fr)] md:gap-8"
                >
                  <h2
                    id={`year-${year}`}
                    className="font-heading text-2xl font-bold text-on-surface tabular-nums md:sticky md:top-6 md:self-start"
                  >
                    {year}
                  </h2>
                  <ul className="flex flex-col divide-y divide-outline-variant">
                    {items.map((p) => {
                      const isOpen = Boolean(expandedAbstracts[p.id]);
                      const abstractText = p.abstract
                        .replace(/^[ \t]+/gm, "")
                        .trim();
                      return (
                        <li
                          key={p.id}
                          className="relative grid gap-4 rounded-[12px] px-2 py-5 transition-colors duration-(--dur-effects-fast) ease-(--ease-spring-effects-fast) first:pt-0 hover:bg-pane-supporting lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-8"
                        >
                          <div>
                            <h3 className="text-lg leading-snug font-semibold text-balance text-on-surface">
                              <Link
                                to="/publications/$publicationId"
                                params={{ publicationId: p.id }}
                                className="rounded-sm outline-none after:absolute after:inset-0 after:rounded-[12px] focus-visible:after:ring-2 focus-visible:after:ring-ring"
                              >
                                {p.title}
                              </Link>
                            </h3>
                            {p.authors?.length > 0 && (
                              <p className="mt-1.5 text-sm text-on-surface-variant">
                                {p.authors.map((author, index) => (
                                  <span key={author}>
                                    {index > 0 && ", "}
                                    <span
                                      className={
                                        author === OWNER_NAME
                                          ? "font-semibold text-on-surface"
                                          : undefined
                                      }
                                    >
                                      {author}
                                    </span>
                                  </span>
                                ))}
                                {p.alphabeticalAuthors && (
                                  <span
                                    title="Authors are ordered alphabetically by last name"
                                    className="ml-1.5 text-xs text-on-surface-variant"
                                  >
                                    (α-β)
                                  </span>
                                )}
                              </p>
                            )}
                            <p className="mt-2 line-clamp-2 max-w-[68ch] text-sm leading-relaxed text-on-surface-variant">
                              {p.description}
                            </p>
                            <div className="relative z-10 mt-3">
                              <Collapsible
                                open={isOpen}
                                onOpenChange={() => toggleAbstract(p.id)}
                              >
                                <CollapsibleTrigger
                                  render={
                                    <Button
                                      variant="link"
                                      size="xs"
                                      className="px-0"
                                    />
                                  }
                                >
                                  {isOpen ? "Hide abstract" : "Read abstract"}
                                  <ChevronDown
                                    data-icon="inline-end"
                                    aria-hidden="true"
                                    className={cn(
                                      "transition-transform duration-(--dur-spatial-fast) ease-(--ease-standard-spatial-fast)",
                                      isOpen && "rotate-180"
                                    )}
                                  />
                                </CollapsibleTrigger>
                                <CollapsibleContent>
                                  <div className="typeset mt-3 max-w-[68ch] rounded-[12px] bg-pane-supporting p-4 text-sm leading-relaxed text-on-surface-variant">
                                    <Markdown
                                      remarkPlugins={[remarkMath]}
                                      rehypePlugins={[rehypeKatex]}
                                    >
                                      {abstractText}
                                    </Markdown>
                                  </div>
                                </CollapsibleContent>
                              </Collapsible>
                            </div>
                          </div>
                          <div className="flex flex-col gap-3 lg:items-start lg:pt-0.5">
                            <div className="flex flex-wrap items-center gap-2 text-sm text-on-surface-variant">
                              <Badge className={venueClasses[p.venueType]}>
                                {p.conference}
                              </Badge>
                              {p.pages && (
                                <Badge variant="outline" className="tabular-nums">
                                  {p.pages}
                                </Badge>
                              )}
                            </div>
                            <PublicationLinks
                              links={p.links}
                              className="relative z-10"
                            />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}

              {filteredDissertation && (
                <section aria-labelledby="dissertation-heading" className="py-8">
                  <h2
                    id="dissertation-heading"
                    className="mb-6 font-heading text-2xl font-bold tracking-tight text-on-surface"
                  >
                    Ph.D. Dissertation
                  </h2>
                  <div className="grid gap-4 md:grid-cols-[4.5rem_minmax(0,1fr)] md:gap-8">
                    <p className="font-heading text-2xl font-bold text-on-surface tabular-nums md:sticky md:top-6 md:self-start">
                      {filteredDissertation.year}
                    </p>
                    <div className="relative grid gap-4 rounded-[12px] px-2 py-4 transition-colors duration-(--dur-effects-fast) ease-(--ease-spring-effects-fast) hover:bg-pane-supporting lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-8">
                      <div>
                        <h3 className="text-lg leading-snug font-semibold text-balance text-on-surface">
                          {filteredDissertation.title}
                        </h3>
                        {filteredDissertation.authors.length > 0 && (
                          <p className="mt-1.5 text-sm text-on-surface-variant">
                            {filteredDissertation.authors.map((author, index) => (
                              <span key={author}>
                                {index > 0 && ", "}
                                <span
                                  className={
                                    author === OWNER_NAME
                                      ? "font-semibold text-on-surface"
                                      : undefined
                                  }
                                >
                                  {formatShortAuthor(author)}
                                </span>
                              </span>
                            ))}
                          </p>
                        )}
                        {filteredDissertation.description && (
                          <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-on-surface-variant">
                            {filteredDissertation.description}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-col gap-3 lg:items-start lg:pt-0.5">
                        {filteredDissertation.institution && (
                          <Badge className="border-transparent bg-thesis-soft text-thesis-soft-foreground">
                            {filteredDissertation.institution}
                          </Badge>
                        )}
                        <EntryLinks
                          links={filteredDissertation.links}
                          className="relative z-10"
                        />
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {filteredManuscripts.length > 0 && (
                <section
                  aria-labelledby="other-manuscripts-heading"
                  className="py-8"
                >
                  <div className="mb-6">
                    <h2
                      id="other-manuscripts-heading"
                      className="font-heading text-2xl font-bold tracking-tight text-on-surface"
                    >
                      Other Manuscripts
                    </h2>
                    <p className="mt-1 text-sm text-on-surface-variant">
                      Theses, preprints, and expository manuscripts outside
                      refereed publications.
                    </p>
                  </div>
                  <div className="divide-y divide-outline-variant">
                    {filteredManuscripts.map((item) => (
                      <div
                        key={item.id}
                        className="grid gap-4 py-6 first:pt-2 last:pb-0 md:grid-cols-[4.5rem_minmax(0,1fr)] md:gap-8"
                      >
                        <p className="font-heading text-2xl font-bold text-on-surface tabular-nums md:sticky md:top-6 md:self-start">
                          {item.year}
                        </p>
                        <div className="relative grid gap-4 rounded-[12px] px-2 py-2 transition-colors duration-(--dur-effects-fast) ease-(--ease-spring-effects-fast) hover:bg-pane-supporting lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-8">
                          <div>
                            <h3 className="text-lg leading-snug font-semibold text-balance text-on-surface">
                              {item.title}
                            </h3>
                            {item.authors.length > 0 && (
                              <p className="mt-1.5 text-sm text-on-surface-variant">
                                {item.authors.map((author, index) => (
                                  <span key={author}>
                                    {index > 0 && ", "}
                                    <span
                                      className={
                                        author === OWNER_NAME
                                          ? "font-semibold text-on-surface"
                                          : undefined
                                      }
                                    >
                                      {formatShortAuthor(author)}
                                    </span>
                                  </span>
                                ))}
                              </p>
                            )}
                            <p className="mt-1 text-xs font-medium text-on-surface-variant">
                              {item.venueOrNote}
                            </p>
                            {item.description && (
                              <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-on-surface-variant">
                                {item.description}
                              </p>
                            )}
                          </div>
                          <div className="flex flex-col gap-3 lg:items-start lg:pt-0.5">
                            {item.institution && (
                              <Badge
                                variant={
                                  item.kind === "thesis" ? "default" : "outline"
                                }
                                className={cn(
                                  item.kind === "thesis" &&
                                    "border-transparent bg-thesis-soft text-thesis-soft-foreground"
                                )}
                              >
                                {item.institution}
                              </Badge>
                            )}
                            <EntryLinks
                              links={item.links}
                              className="relative z-10"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </div>

        {/* M3 Expressive Squircle FAB */}
        <Button
          variant="fab"
          size="fab"
          onClick={() => window.scrollTo({ top: 0 })}
          aria-label="Back to top"
          title="Back to top"
          className="fixed right-6 bottom-6 z-20 md:right-10 md:bottom-8"
        >
          <ArrowUp aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
