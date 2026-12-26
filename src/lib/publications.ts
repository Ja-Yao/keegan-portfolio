import type {
  Author,
  Publication,
  PublicationLink,
  SiteProfile,
  VenueMeta,
  VenueType,
  WorkKind,
} from "@/lib/portfolio.types";

export type {
  Author,
  Publication,
  PublicationLink,
  VenueMeta,
  VenueType,
  WorkKind,
};

export const venueClasses: Record<VenueType, string> = {
  conference:
    "border-transparent bg-venue-conference-soft text-venue-conference-soft-foreground",
  journal:
    "border-transparent bg-venue-journal-soft text-venue-journal-soft-foreground",
  workingPaper:
    "border-transparent bg-venue-working-paper-soft text-venue-working-paper-soft-foreground",
} as const;

export const venueSwatchClasses: Record<VenueType, string> = {
  conference: "bg-venue-conference-swatch",
  journal: "bg-venue-journal-swatch",
  workingPaper: "bg-venue-working-paper-swatch",
} as const;

export function resolveAuthors(
  authorIds: string[],
  authorsById: Record<string, Author>
): Author[] {
  return authorIds.map((id) => {
    if (Object.hasOwn(authorsById, id)) {
      return authorsById[id];
    }
    return { id, name: id, position: [] };
  });
}

export function deriveVenues(publications: Publication[]): string[] {
  return [...new Set(publications.map((p) => p.conference))];
}

export function deriveTopics(
  publications: Publication[],
  taxonomy: Pick<SiteProfile, "pinnedTopics" | "trailingTopics">
): string[] {
  const pinnedSet = new Set<string>(taxonomy.pinnedTopics);
  const trailingSet = new Set<string>(taxonomy.trailingTopics);
  const usedTopics = new Set(publications.flatMap((p) => p.tags));

  const middleTopics = [...usedTopics]
    .filter((t) => !pinnedSet.has(t) && !trailingSet.has(t))
    .sort((a, b) => a.localeCompare(b));

  return [
    ...taxonomy.pinnedTopics.filter((t) => usedTopics.has(t)),
    ...middleTopics,
    ...taxonomy.trailingTopics.filter((t) => usedTopics.has(t)),
  ];
}

export function formatShortAuthor(
  author: Author | string,
  { keepOwnerFull = true }: { keepOwnerFull?: boolean } = {}
): string {
  const isObject = typeof author !== "string";
  if (isObject && author.shortName) {
    return author.shortName;
  }

  const trimmed = (isObject ? author.name : author).trim();
  if (keepOwnerFull && isObject && author.isOwner) {
    return trimmed;
  }

  const parts = trimmed.split(/\s+/);
  if (parts.length <= 1) return trimmed;

  const lastName = parts[parts.length - 1];
  const initials = parts
    .slice(0, -1)
    .map((part) => `${part.replace(/\.$/, "")[0]}.`)
    .join(" ");

  return `${initials} ${lastName}`;
}

function formatOrdinal(n: number): string {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

export function formatVenueFullName(
  p: Publication,
  venueMetaByCode: Record<string, VenueMeta>
): string {
  if (p.venueType === "workingPaper") {
    return p.conference === "Under Review" ? "Under Review" : p.conference;
  }
  return Object.hasOwn(venueMetaByCode, p.conference)
    ? venueMetaByCode[p.conference].fullName
    : p.conference;
}

export function getAdjacent(
  publications: Publication[],
  id: string
): { newer: Publication | null; older: Publication | null } {
  const i = publications.findIndex((p) => p.id === id);
  return {
    newer: i > 0 ? publications[i - 1] : null,
    older: i >= 0 && i < publications.length - 1 ? publications[i + 1] : null,
  };
}

export function filterPublications(
  publications: Publication[],
  {
    q = "",
    venue = [],
    type = [],
    topic = [],
  }: {
    q?: string;
    venue?: string[];
    type?: VenueType[];
    topic?: string[];
  },
  authorsById: Record<string, Author>
): Publication[] {
  return publications.filter(
    (p) =>
      (venue.length === 0 || venue.includes(p.conference)) &&
      (type.length === 0 || type.includes(p.venueType)) &&
      (topic.length === 0 || topic.every((t) => p.tags.includes(t))) &&
      matchesQuery(p, q, authorsById)
  );
}

type SearchableEntry = {
  title: string;
  authorIds?: string[];
  authors?: string[];
  year: number;
  description?: string;
  abstract?: string;
  conference?: string;
  institution?: string;
  advisorId?: string;
  venueOrNote?: string;
  kind?: WorkKind;
  tags?: string[];
};

export function matchesQuery(
  entry: SearchableEntry,
  query: string,
  authorsById: Record<string, Author> = {}
): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;

  const resolvedAuthorNames = entry.authorIds
    ? resolveAuthors(entry.authorIds, authorsById).map((a) => a.name)
    : (entry.authors ?? []);
  const advisorName = entry.advisorId
    ? Object.hasOwn(authorsById, entry.advisorId)
      ? authorsById[entry.advisorId].name
      : entry.advisorId
    : undefined;

  return [
    entry.title,
    entry.description,
    entry.abstract,
    entry.conference,
    entry.institution,
    advisorName,
    entry.venueOrNote,
    entry.kind,
    String(entry.year),
    ...resolvedAuthorNames,
    ...(entry.tags ?? []),
  ]
    .filter((v): v is string => Boolean(v))
    .join(" ")
    .toLowerCase()
    .includes(q);
}

export function matchesEntryFilters(
  entry: SearchableEntry,
  {
    query,
    selectedTopics,
    authorsById = {},
  }: {
    query: string;
    selectedTopics: string[];
    authorsById?: Record<string, Author>;
  }
): boolean {
  if (
    selectedTopics.length > 0 &&
    (!entry.tags || !selectedTopics.every((t) => entry.tags!.includes(t)))
  ) {
    return false;
  }

  return matchesQuery(entry, query, authorsById);
}

export function formatCitation(
  p: Publication,
  authorsById: Record<string, Author>
): string {
  const authorNames = resolveAuthors(p.authorIds, authorsById).map(
    (a) => a.name
  );
  const venuePart =
    p.venueType === "workingPaper"
      ? `${p.conference} (${p.year})`
      : `${p.conference} ${p.year}${p.pages ? `, ${p.pages}` : ""}`;
  return `${authorNames.join(", ")}. ${p.title}. ${venuePart}.`;
}

function formatBibtexVenue(
  p: Publication,
  venueMetaByCode: Record<string, VenueMeta>
): string {
  if (p.venueType === "conference") {
    if (
      Object.hasOwn(venueMetaByCode, p.conference) &&
      venueMetaByCode[p.conference].yearOffset !== undefined
    ) {
      const meta = venueMetaByCode[p.conference];
      const edition = p.year - meta.yearOffset!;
      return `Proceedings of the ${formatOrdinal(edition)} ${meta.fullName}`;
    }
    return `Proceedings of the ${formatVenueFullName(p, venueMetaByCode)}`;
  }

  return formatVenueFullName(p, venueMetaByCode);
}

function formatBibtexPages(pages?: string): string | undefined {
  if (!pages) return undefined;
  return pages.replace(/^pp\.\s*/i, "").trim();
}

export function getBibtex(
  p: Publication,
  authorsById: Record<string, Author>,
  venueMetaByCode: Record<string, VenueMeta>
): string {
  if (p.bibtex?.trim()) {
    return p.bibtex.trim();
  }

  const authorNames = resolveAuthors(p.authorIds, authorsById).map(
    (a) => a.name
  );
  const firstAuthor = authorNames.at(0) ?? "";
  const firstAuthorLast =
    firstAuthor
      .trim()
      .split(/\s+/)
      .pop()
      ?.toLowerCase()
      .replace(/[^a-z0-9]/g, "") || "paper";
  const slugKey = p.id.replace(/[^a-zA-Z0-9]/g, "").slice(0, 12);
  const key = `${firstAuthorLast}${p.year}${slugKey}`;
  const authors = authorNames.join(" and ");
  const venue = formatBibtexVenue(p, venueMetaByCode);
  const pages = formatBibtexPages(p.pages);

  if (p.venueType === "conference") {
    return [
      `@inproceedings{${key},`,
      `  title     = {${p.title}},`,
      `  author    = {${authors}},`,
      `  booktitle = {${venue}},`,
      `  year      = {${p.year}},`,
      ...(pages ? [`  pages     = {${pages}},`] : []),
      `}`,
    ].join("\n");
  }

  return [
    `@article{${key},`,
    `  title   = {${p.title}},`,
    `  author  = {${authors}},`,
    `  journal = {${venue}},`,
    `  year    = {${p.year}},`,
    ...(pages ? [`  pages   = {${pages}},`] : []),
    `}`,
  ].join("\n");
}

export type LinkKind = "code" | "pdf" | "external";

/** Turns a raw URL into a human label so the data file only needs URLs. */
export function describeLink(url: string): { label: string; kind: LinkKind } {
  let host = "";
  let path = "";
  try {
    const u = new URL(url);
    host = u.hostname.replace(/^www\./, "");
    path = u.pathname.toLowerCase();
  } catch {
    return { label: url, kind: "external" };
  }
  if (host === "github.com" || host === "gitlab.com")
    return { label: "Code", kind: "code" };
  if (path.endsWith(".pdf")) return { label: "PDF", kind: "pdf" };
  if (host === "arxiv.org") return { label: "arXiv", kind: "external" };
  if (host === "openreview.net")
    return { label: "OpenReview", kind: "external" };
  if (host.includes("youtube.com") || host === "youtu.be")
    return { label: "Video", kind: "external" };
  if (host.includes("speakerdeck.com") || host.includes("slides"))
    return { label: "Slides", kind: "external" };
  return { label: host, kind: "external" };
}
