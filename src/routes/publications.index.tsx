import { createFileRoute, Link } from "@tanstack/react-router";
import { ListFilter, Search, X } from "lucide-react";

import Particles from "@/components/Particles";
import { PublicationLinks } from "@/components/publication-parts";
import { useTheme } from "@/components/theme-provider";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
import { useState } from "react";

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
  // Filters live in the URL so a filtered view can be shared or bookmarked.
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
        typeof t === "string" &&
        VENUE_TYPES.some((item) => item.value === t)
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
              stacked ? "w-full justify-start" : "h-7 gap-1.5 px-2.5 text-xs"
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
  const { theme } = useTheme();
  const {
    q,
    venue: selected = [],
    type: selectedTypes = [],
    topic: selectedTopics = [],
  } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [query, setQuery] = useState(q ?? "");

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

  function toggleTopic(topic: string, checked: boolean) {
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

  function toggleVenue(v: string, checked: boolean) {
    updateVenues(checked ? [...selected, v] : selected.filter((x) => x !== v));
  }

  function updateTypes(next: VenueType[]) {
    navigate({
      search: (prev) => ({ ...prev, type: next.length ? next : undefined }),
      replace: true,
    });
  }

  function toggleType(t: VenueType, checked: boolean) {
    updateTypes(
      checked ? [...selectedTypes, t] : selectedTypes.filter((x) => x !== t)
    );
  }

  function clearFilters() {
    setQuery("");
    navigate({ search: {}, replace: true });
  }

  return (
    <div className="mx-auto w-full max-w-384 px-4 py-10 sm:px-6 md:py-16 lg:px-8">
      <div className="relative isolate h-100 overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full w-full mask-[linear-gradient(to_right,transparent,black_15%,black_85%,transparent),linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] mask-intersect">
          <Particles
            particleColors={["#fff", "#839156", "#c86d2d"]}
            particleCount={2660}
            particleSpread={12}
            speed={0.025}
            particleBaseSize={100}
            glow={0.4}
            twinkle={0.2}
            moveParticlesOnHover={false}
            sizeRandomness={1.5}
            shape="circle"
            drift="none"
            driftSpeed={1}
            alphaParticles
            cameraDistance={20}
            disableRotation
            variation={6}
            opacity={1}
            clickBurst={false}
            intro
            lightMode={theme === "light"}
          />
        </div>
        <div className="relative max-w-2xl rounded-[min(var(--radius-4xl),24px)] border border-border p-6 backdrop-blur-md">
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Publications
          </h1>
          <p className="mt-4 text-lg text-pretty text-muted-foreground">
            Research on optimal transport: how to move one distribution onto
            another at the lowest cost, and what that makes possible in machine
            learning.
          </p>
        </div>
      </div>
      <div className="mt-10 flex flex-col gap-4 border-b pb-6">
        <div className="flex items-center gap-3">
          <div className="relative min-w-0 flex-1 lg:max-w-xl">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              type="search"
              value={query}
              onChange={(e) => updateQuery(e.target.value)}
              placeholder="Search titles, authors, and abstracts"
              aria-label="Search publications"
              className="h-11 w-full pl-9 text-base md:text-sm"
            />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                buttonVariants({
                  variant: activeFilterCount ? "default" : "outline",
                  size: "lg",
                }),
                "h-11 shrink-0 rounded-full"
              )}
            >
              <ListFilter aria-hidden="true" />
              Filters
              {activeFilterCount > 0 && (
                <span className="tabular-nums">({activeFilterCount})</span>
              )}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-60">
              {topics.length > 0 && (
                <>
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Topics</DropdownMenuLabel>
                    {topics.map((topic) => (
                      <DropdownMenuCheckboxItem
                        key={topic}
                        checked={selectedTopics.includes(topic)}
                        onCheckedChange={(checked) => toggleTopic(topic, checked)}
                      >
                        {topic}
                      </DropdownMenuCheckboxItem>
                    ))}
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                </>
              )}
              <DropdownMenuGroup>
                <DropdownMenuLabel>Type</DropdownMenuLabel>
                {VENUE_TYPES.map((item) => (
                  <DropdownMenuCheckboxItem
                    key={item.value}
                    checked={selectedTypes.includes(item.value)}
                    onCheckedChange={(checked) => toggleType(item.value, checked)}
                    className="flex items-center gap-2"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "size-2.5 shrink-0 rounded-[3px]",
                        venueSwatchClasses[item.value]
                      )}
                    />
                    <span>{item.label}</span>
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuLabel>Venue</DropdownMenuLabel>
                {venues.map((v) => (
                  <DropdownMenuCheckboxItem
                    key={v}
                    checked={selected.includes(v)}
                    onCheckedChange={(checked) => toggleVenue(v, checked)}
                  >
                    {v}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                disabled={activeFilterCount === 0}
                onClick={() => {
                  updateVenues([]);
                  updateTypes([]);
                  updateTopics([]);
                }}
              >
                Clear filters
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex min-h-8 items-center justify-between text-sm text-muted-foreground">
          <div className="flex flex-wrap items-center gap-2">
            <p role="status" aria-live="polite" className="mr-1">
              {totalMatchCount}{" "}
              {totalMatchCount === 1 ? "entry" : "entries"}
              {hasAlphabeticalMatch && (
                <span className="ml-2 text-muted-foreground/80">
                  · (α-β) indicates alphabetical author order
                </span>
              )}
            </p>
            {selectedTopics.map((topic) => (
              <Button
                key={topic}
                variant="secondary"
                size="sm"
                aria-label={`Remove ${topic} topic filter`}
                onClick={() => toggleTopic(topic, false)}
                className="rounded-full"
              >
                {topic}
                <X aria-hidden="true" />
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
                  onClick={() => toggleType(t, false)}
                  className="rounded-full"
                >
                  {label}
                  <X aria-hidden="true" />
                </Button>
              );
            })}
            {selected.map((v) => (
              <Button
                key={v}
                variant="secondary"
                size="sm"
                aria-label={`Remove ${v} filter`}
                onClick={() => toggleVenue(v, false)}
                className="rounded-full"
              >
                {v}
                <X aria-hidden="true" />
              </Button>
            ))}
          </div>
          {hasFilters && (
            <Button variant="ghost" size="lg" onClick={clearFilters}>
              Clear filters
            </Button>
          )}
        </div>
      </div>
      {!hasAnyResults ? (
        <div className="py-20 text-center">
          <h2 className="text-2xl">No publications found</h2>
          <p className="mx-auto mt-2 max-w-sm text-muted-foreground">
            Try a different search term or remove a filter.
          </p>
          <Button variant="outline" className="mt-6" onClick={clearFilters}>
            Clear filters
          </Button>
        </div>
      ) : (
        <div className="divide-y">
          {byYear.map(([year, items]) => (
            <section
              key={year}
              aria-labelledby={`year-${year}`}
              className="grid gap-2 py-8 md:grid-cols-[7rem_minmax(0,1fr)] md:gap-8"
            >
              <h2
                id={`year-${year}`}
                className="text-2xl text-muted-foreground tabular-nums md:sticky md:top-6 md:self-start"
              >
                {year}
              </h2>
              <ul className="flex flex-col gap-1">
                {items.map((p) => (
                  <li
                    key={p.id}
                    className="relative -mx-3 grid gap-3 rounded-lg px-3 py-4 transition-colors hover:bg-muted/60 lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-10"
                  >
                    <div>
                      <h3 className="text-xl leading-snug font-medium text-balance">
                        <Link
                          to="/publications/$publicationId"
                          params={{ publicationId: p.id }}
                          className="rounded-lg outline-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:ring-2 focus-visible:after:ring-ring"
                        >
                          {p.title}
                        </Link>
                      </h3>
                      {p.authors?.length > 0 && (
                        <p className="mt-1 text-sm text-muted-foreground">
                          {p.authors.map((author, index) => (
                            <span key={author}>
                              {index > 0 && ", "}
                              <span
                                className={
                                  author === OWNER_NAME
                                    ? "font-medium text-foreground"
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
                              className="ml-1.5 text-xs text-muted-foreground/80"
                            >
                              (α-β)
                            </span>
                          )}
                        </p>
                      )}
                      <p className="mt-2 line-clamp-2 max-w-[68ch] text-muted-foreground">
                        {p.description}
                      </p>
                    </div>
                    <div className="flex flex-col gap-3 lg:items-start lg:pt-1">
                      <p className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                        <Badge className={`${venueClasses[p.venueType]} text-md`}>
                          {p.conference}
                        </Badge>
                        {p.pages && (
                          <Badge variant="outline" className="text-md">
                            {p.pages}
                          </Badge>
                        )}
                      </p>
                      {/* relative + z-10 lifts external links above the row's stretched link */}
                      <PublicationLinks
                        links={p.links}
                        className="relative z-10"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {filteredDissertation && (
            <section
              aria-labelledby="dissertation-heading"
              className="border-t border-border py-8"
            >
              <h2
                id="dissertation-heading"
                className="mb-4 text-lg font-semibold tracking-tight"
              >
                Ph.D. Dissertation
              </h2>

              <div className="grid gap-2 md:grid-cols-[7rem_minmax(0,1fr)] md:gap-8">
                <p className="text-2xl text-muted-foreground tabular-nums md:sticky md:top-6 md:self-start">
                  {filteredDissertation.year}
                </p>

                <div className="relative -mx-3 grid gap-3 rounded-lg px-3 py-4 transition-colors hover:bg-muted/60 lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-10">
                  <div>
                    <h3 className="text-xl leading-snug font-medium text-balance">
                      {filteredDissertation.title}
                    </h3>

                    {filteredDissertation.authors.length > 0 && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {filteredDissertation.authors.map((author, index) => (
                          <span key={author}>
                            {index > 0 && ", "}
                            <span
                              className={
                                author === OWNER_NAME
                                  ? "font-medium text-foreground"
                                  : undefined
                              }
                            >
                              {formatShortAuthor(author)}
                            </span>
                          </span>
                        ))}
                        {filteredDissertation.alphabeticalAuthors && (
                          <span
                            title="Authors are ordered alphabetically by last name"
                            className="ml-1.5 text-xs text-muted-foreground/80"
                          >
                            (α-β)
                          </span>
                        )}
                      </p>
                    )}

                    {filteredDissertation.description && (
                      <p className="mt-2 max-w-[68ch] text-muted-foreground">
                        {filteredDissertation.description}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 lg:items-start lg:pt-1">
                    {filteredDissertation.institution && (
                      <Badge className="border-transparent bg-thesis-soft text-md text-thesis-soft-foreground">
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
              className="border-t border-border py-8"
            >
              <div className="mb-4">
                <h2
                  id="other-manuscripts-heading"
                  className="text-lg font-semibold tracking-tight"
                >
                  Other Manuscripts
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Theses, preprints, and expository manuscripts outside refereed
                  publications.
                </p>
              </div>

              <div className="divide-y divide-border">
                {filteredManuscripts.map((item) => (
                  <div
                    key={item.id}
                    className="grid gap-2 py-6 first:pt-2 last:pb-0 md:grid-cols-[7rem_minmax(0,1fr)] md:gap-8"
                  >
                    <p className="text-2xl text-muted-foreground tabular-nums md:sticky md:top-6 md:self-start">
                      {item.year}
                    </p>

                    <div className="relative -mx-3 grid gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-muted/60 lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-10">
                      <div>
                        <h3 className="text-xl leading-snug font-medium text-balance">
                          {item.title}
                        </h3>

                        {item.authors.length > 0 && (
                          <p className="mt-1 text-sm text-muted-foreground">
                            {item.authors.map((author, index) => (
                              <span key={author}>
                                {index > 0 && ", "}
                                <span
                                  className={
                                    author === OWNER_NAME
                                      ? "font-medium text-foreground"
                                      : undefined
                                  }
                                >
                                  {formatShortAuthor(author)}
                                </span>
                              </span>
                            ))}
                            {item.alphabeticalAuthors && (
                              <span
                                title="Authors are ordered alphabetically by last name"
                                className="ml-1.5 text-xs text-muted-foreground/80"
                              >
                                (α-β)
                              </span>
                            )}
                          </p>
                        )}

                        <p className="mt-1 text-xs text-muted-foreground">
                          {item.venueOrNote}
                        </p>

                        {item.description && (
                          <p className="mt-2 max-w-[68ch] text-muted-foreground">
                            {item.description}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-col gap-3 lg:items-start lg:pt-1">
                        {item.institution && (
                          <Badge
                            variant={item.kind === "thesis" ? "default" : "outline"}
                            className={cn(
                              "text-md",
                              item.kind === "thesis" &&
                                "border-transparent bg-thesis-soft text-thesis-soft-foreground"
                            )}
                          >
                            {item.institution}
                          </Badge>
                        )}
                        <EntryLinks links={item.links} className="relative z-10" />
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
  );
}
