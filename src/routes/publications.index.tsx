import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  allPublications,
  dissertation,
  formatShortAuthor,
  matchesEntryFilters,
  otherManuscripts,
  OWNER_NAME,
  topics,
  venueClasses,
  venues,
  venueSwatchClasses,
  type Publication,
  type PublicationLink,
  type Topic,
  type VenueType,
} from "@/lib/publications";
import { cn } from "@/lib/utils";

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
        <li key={`${link.href}-${link.label}`}>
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

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="rounded-lg border border-border bg-muted/30 px-6 py-10 text-center">
      <p className="text-base font-medium">No matching publications or manuscripts</p>
      <p className="mt-1 text-sm text-muted-foreground">
        Try clearing your search query or adjusting the active topic and venue filters.
      </p>
      <button
        type="button"
        onClick={onReset}
        className={cn(buttonVariants({ variant: "outline" }), "mt-4 h-8 px-3 text-xs")}
      >
        Reset filters
      </button>
    </div>
  );
}

export function PublicationsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<Topic | "all">("all");
  const [selectedVenues, setSelectedVenues] = useState<VenueType[]>([]);

  const toggleVenue = (venue: VenueType) => {
    setSelectedVenues((prev) =>
      prev.includes(venue) ? prev.filter((v) => v !== venue) : [...prev, venue]
    );
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedTopic("all");
    setSelectedVenues([]);
  };

  const results = useMemo(() => {
    return allPublications.filter((pub) => {
      if (selectedVenues.length > 0 && !selectedVenues.includes(pub.venue)) {
        return false;
      }
      return matchesEntryFilters(pub, {
        query: searchQuery,
        topic: selectedTopic,
      });
    });
  }, [searchQuery, selectedTopic, selectedVenues]);

  const byYear = useMemo(() => {
    const grouped = new Map<number, Publication[]>();
    for (const pub of results) {
      const list = grouped.get(pub.year) ?? [];
      list.push(pub);
      grouped.set(pub.year, list);
    }
    return Array.from(grouped.entries()).sort(([a], [b]) => b - a);
  }, [results]);

  const hasVenueFilter = selectedVenues.length > 0;

  const filteredDissertation = useMemo(() => {
    if (!dissertation || hasVenueFilter) return null;
    return matchesEntryFilters(dissertation, {
      query: searchQuery,
      topic: selectedTopic,
    })
      ? dissertation
      : null;
  }, [hasVenueFilter, searchQuery, selectedTopic]);

  const filteredManuscripts = useMemo(() => {
    if (hasVenueFilter) return [];
    return otherManuscripts.filter((item) =>
      matchesEntryFilters(item, {
        query: searchQuery,
        topic: selectedTopic,
      })
    );
  }, [hasVenueFilter, searchQuery, selectedTopic]);

  const hasAnyResults =
    results.length > 0 ||
    filteredDissertation !== null ||
    filteredManuscripts.length > 0;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search publications, theses, manuscripts, authors, or topics..."
          aria-label="Search publications and manuscripts"
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
        />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by topic">
            <button
              type="button"
              onClick={() => setSelectedTopic("all")}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                selectedTopic === "all"
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-background text-muted-foreground hover:text-foreground"
              )}
            >
              All Topics
            </button>
            {topics.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() =>
                  setSelectedTopic((prev) => (prev === topic ? "all" : topic))
                }
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                  selectedTopic === topic
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background text-muted-foreground hover:text-foreground"
                )}
              >
                {topic}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by venue">
            {venues.map((venue) => {
              const active = selectedVenues.includes(venue);
              return (
                <button
                  key={venue}
                  type="button"
                  onClick={() => toggleVenue(venue)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn("h-2 w-2 rounded-full", venueSwatchClasses[venue])}
                  />
                  {venue}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {!hasAnyResults ? (
        <EmptyState onReset={resetFilters} />
      ) : (
        <>
          {results.length > 0 && (
            <section aria-labelledby="publications-heading" className="pb-8">
              <h2
                id="publications-heading"
                className="mb-4 text-lg font-semibold tracking-tight"
              >
                Publications
              </h2>

              <div className="divide-y divide-border">
                {byYear.map(([year, items]) => (
                  <div
                    key={year}
                    className="grid gap-2 py-6 first:pt-2 last:pb-0 md:grid-cols-[7rem_minmax(0,1fr)] md:gap-8"
                  >
                    <p className="text-2xl text-muted-foreground tabular-nums md:sticky md:top-6 md:self-start">
                      {year}
                    </p>

                    <div className="divide-y divide-border/70">
                      {items.map((pub) => (
                        <article
                          key={pub.id}
                          className="relative -mx-3 grid gap-3 rounded-lg px-3 py-4 transition-colors first:pt-0 last:pb-0 hover:bg-muted/60 lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-10"
                        >
                          <div>
                            <h3 className="text-xl leading-snug font-medium text-balance">
                              {pub.title}
                            </h3>

                            {pub.authors.length > 0 && (
                              <p className="mt-1 text-sm text-muted-foreground">
                                {pub.authors.map((author, index) => (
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
                                {pub.alphabeticalAuthors && (
                                  <span
                                    title="Authors are ordered alphabetically by last name"
                                    className="ml-1.5 text-xs text-muted-foreground/80"
                                  >
                                    (α-β)
                                  </span>
                                )}
                              </p>
                            )}

                            {pub.description && (
                              <p className="mt-2 max-w-[68ch] text-muted-foreground">
                                {pub.description}
                              </p>
                            )}
                          </div>

                          <div className="flex flex-col gap-3 lg:items-start lg:pt-1">
                            <Badge
                              className={cn(
                                "border-transparent text-sm",
                                venueClasses[pub.venue]
                              )}
                            >
                              {pub.venueLabel ?? pub.venue}
                            </Badge>
                            <EntryLinks
                              links={pub.links}
                              className="relative z-10"
                            />
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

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
                      <Badge className="border-transparent bg-[var(--venue-thesis-soft)] text-sm text-[var(--venue-thesis-soft-foreground)]">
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
                            variant={
                              item.kind === "thesis" ? "default" : "outline"
                            }
                            className={cn(
                              "text-sm",
                              item.kind === "thesis" &&
                                "border-transparent bg-[var(--venue-thesis-soft)] text-[var(--venue-thesis-soft-foreground)]"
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
        </>
      )}
    </div>
  );
}

export default PublicationsPage;
