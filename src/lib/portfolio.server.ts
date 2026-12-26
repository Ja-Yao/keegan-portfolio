import type { Timestamp } from "firebase-admin/firestore";
import { z } from "zod";

import { getDb } from "@/lib/firebase.server";
import type {
  Author,
  CvMetadata,
  EducationEntry,
  PosterEntry,
  Publication,
  SiteProfile,
  TalkEntry,
  TeachingEntry,
  VenueMeta,
  WorkEntry,
} from "@/lib/portfolio.types";
import { deriveTopics, deriveVenues } from "@/lib/publications";
import { renderAbstractToHtml } from "@/lib/render-abstract";

const DEFAULT_PROD_TTL_MS = 15 * 60 * 1000;

function getCacheTtlMs(): number {
  const raw = process.env.PORTFOLIO_CACHE_TTL_MS;
  if (raw !== undefined && raw.trim() !== "") {
    const parsed = Number(raw);
    if (Number.isFinite(parsed) && parsed >= 0) return parsed;
  }
  return process.env.NODE_ENV === "development" ? 0 : DEFAULT_PROD_TTL_MS;
}

const venueTypeSchema = z.enum(["conference", "journal", "workingPaper"]);

const socialEntrySchema = z.object({
  label: z.string(),
  href: z.string(),
  displayValue: z.string(),
  copyValue: z.string().optional(),
  iconKey: z.enum([
    "mail",
    "google-scholar",
    "orcid",
    "dblp",
    "linkedin",
    "github",
    "x",
  ]),
  order: z.number(),
});

const siteProfileSchema = z.object({
  ownerName: z.string(),
  monogram: z.string(),
  role: z.string(),
  location: z.string(),
  researchAreas: z.array(z.string()),
  tools: z.array(z.string()),
  socials: z.array(socialEntrySchema),
  pinnedTopics: z.array(z.string()),
  trailingTopics: z.array(z.string()),
});

const authorSchema = z.object({
  name: z.string(),
  shortName: z.string().optional(),
  isOwner: z.boolean().optional(),
  link: z.string().optional(),
  position: z.array(z.string()).default([]),
  affiliation: z.string().optional(),
});

const venueMetaSchema = z.object({
  code: z.string(),
  fullName: z.string(),
  venueType: venueTypeSchema,
  yearOffset: z.number().optional(),
});

const publicationSchema = z.object({
  title: z.string(),
  href: z.string().default(""),
  authorIds: z.array(z.string()),
  alphabeticalAuthors: z.boolean().optional(),
  venueType: venueTypeSchema,
  conference: z.string(),
  year: z.number(),
  pages: z.string().optional(),
  description: z.string(),
  abstract: z.string(),
  bibtex: z.string().optional(),
  tags: z.array(z.string()).default([]),
  links: z.array(z.string()).default([]),
  featuredOrder: z.number().optional(),
  sortOrder: z.number().default(0),
  published: z.boolean().default(true),
});

const workLinkSchema = z.object({
  label: z.string(),
  href: z.string(),
});

const workEntrySchema = z.object({
  kind: z.enum(["dissertation", "thesis", "manuscript"]),
  title: z.string(),
  authorIds: z.array(z.string()),
  alphabeticalAuthors: z.boolean().optional(),
  year: z.number(),
  institution: z.string().optional(),
  advisorId: z.string().optional(),
  venueOrNote: z.string().optional(),
  description: z.string().optional(),
  tags: z.array(z.string()).default([]),
  links: z.array(workLinkSchema).default([]),
  sortOrder: z.number().default(0),
});

const talkEntrySchema = z.object({
  title: z.string(),
  venue: z.string(),
  year: z.number(),
  date: z.string().optional(),
  slidesUrl: z.string().optional(),
  videoUrl: z.string().optional(),
  sortOrder: z.number().default(0),
});

const posterEntrySchema = z.object({
  title: z.string(),
  venue: z.string(),
  year: z.number(),
  posterUrl: z.string().optional(),
  sortOrder: z.number().default(0),
});

const teachingEntrySchema = z.object({
  institution: z.string(),
  courseName: z.string(),
  role: z.string().optional(),
  terms: z.array(z.string()),
  sortOrder: z.number().default(0),
});

const educationEntrySchema = z.object({
  degree: z.string(),
  field: z.string(),
  institution: z.string(),
  year: z.number(),
  honors: z.string().optional(),
  sortOrder: z.number().default(0),
});

function toIsoString(value: unknown): string {
  if (typeof value === "string") return value;
  if (
    value &&
    typeof value === "object" &&
    "toDate" in value &&
    typeof (value as Timestamp).toDate === "function"
  ) {
    return (value as Timestamp).toDate().toISOString();
  }
  return new Date(0).toISOString();
}

function parseCvMeta(data: Record<string, unknown> | undefined): CvMetadata | null {
  if (!data) return null;
  if (
    typeof data.fileName !== "string" ||
    typeof data.chunkCount !== "number" ||
    typeof data.sha256 !== "string"
  ) {
    return null;
  }
  return {
    fileName: data.fileName,
    contentType:
      typeof data.contentType === "string"
        ? data.contentType
        : "application/pdf",
    sizeBytes: typeof data.sizeBytes === "number" ? data.sizeBytes : 0,
    chunkCount: data.chunkCount,
    updatedLabel:
      typeof data.updatedLabel === "string" ? data.updatedLabel : "",
    updatedAt: toIsoString(data.updatedAt),
    sha256: data.sha256,
  };
}

export type PortfolioSnapshot = {
  profile: SiteProfile;
  cvMeta: CvMetadata | null;
  authorsById: Record<string, Author>;
  venueMetaByCode: Record<string, VenueMeta>;
  publications: Publication[];
  featuredPublications: Publication[];
  dissertation: WorkEntry | null;
  otherManuscripts: WorkEntry[];
  talks: TalkEntry[];
  posters: PosterEntry[];
  teaching: TeachingEntry[];
  education: EducationEntry[];
  venues: string[];
  topics: string[];
  abstractsById: Record<string, string>;
};

let cachedSnapshot: { data: PortfolioSnapshot; expiresAt: number } | null = null;
let inFlightSnapshot: Promise<PortfolioSnapshot> | null = null;

export function clearPortfolioCache(): void {
  cachedSnapshot = null;
  cachedCv = null;
}

async function fetchPortfolioSnapshot(): Promise<PortfolioSnapshot> {
  const db = getDb();

  const [
    profileSnap,
    cvSnap,
    authorsSnap,
    venuesSnap,
    publicationsSnap,
    worksSnap,
    talksSnap,
    postersSnap,
    teachingSnap,
    educationSnap,
  ] = await Promise.all([
    db.doc("site/profile").get(),
    db.doc("site/cv").get(),
    db.collection("authors").get(),
    db.collection("venues").get(),
    db.collection("publications").get(),
    db.collection("works").get(),
    db.collection("talks").get(),
    db.collection("posters").get(),
    db.collection("teaching").get(),
    db.collection("education").get(),
  ]);

  if (!profileSnap.exists) {
    throw new Error(
      "Missing Firestore document `site/profile`. Run `bun run firestore:seed` to populate the database."
    );
  }

  const parsedProfile = siteProfileSchema.parse(profileSnap.data());
  const profile: SiteProfile = {
    ...parsedProfile,
    socials: [...parsedProfile.socials].sort((a, b) => a.order - b.order),
  };

  const cvMeta = cvSnap.exists ? parseCvMeta(cvSnap.data()) : null;

  const authorsById: Record<string, Author> = {};
  for (const doc of authorsSnap.docs) {
    authorsById[doc.id] = {
      id: doc.id,
      ...authorSchema.parse(doc.data()),
    };
  }

  const venueMetaByCode: Record<string, VenueMeta> = {};
  for (const doc of venuesSnap.docs) {
    const venue: VenueMeta = {
      id: doc.id,
      ...venueMetaSchema.parse(doc.data()),
    };
    venueMetaByCode[venue.code] = venue;
  }

  const publications: Publication[] = publicationsSnap.docs
    .map((doc) => ({
      id: doc.id,
      ...publicationSchema.parse(doc.data()),
    }))
    .filter((p) => p.published)
    .sort((a, b) => b.year - a.year || a.sortOrder - b.sortOrder);

  const featuredPublications = publications
    .filter((p) => p.featuredOrder !== undefined)
    .sort((a, b) => (a.featuredOrder ?? 0) - (b.featuredOrder ?? 0));

  const works: WorkEntry[] = worksSnap.docs
    .map((doc) => ({
      id: doc.id,
      ...workEntrySchema.parse(doc.data()),
    }))
    .sort((a, b) => b.year - a.year || a.sortOrder - b.sortOrder);

  const dissertation = works.find((w) => w.kind === "dissertation") ?? null;
  const otherManuscripts = works.filter((w) => w.kind !== "dissertation");

  const talks: TalkEntry[] = talksSnap.docs
    .map((doc) => ({
      id: doc.id,
      ...talkEntrySchema.parse(doc.data()),
    }))
    .sort((a, b) => b.year - a.year || a.sortOrder - b.sortOrder);

  const posters: PosterEntry[] = postersSnap.docs
    .map((doc) => ({
      id: doc.id,
      ...posterEntrySchema.parse(doc.data()),
    }))
    .sort((a, b) => b.year - a.year || a.sortOrder - b.sortOrder);

  const teaching: TeachingEntry[] = teachingSnap.docs
    .map((doc) => ({
      id: doc.id,
      ...teachingEntrySchema.parse(doc.data()),
    }))
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const education: EducationEntry[] = educationSnap.docs
    .map((doc) => ({
      id: doc.id,
      ...educationEntrySchema.parse(doc.data()),
    }))
    .sort((a, b) => b.year - a.year || a.sortOrder - b.sortOrder);

  const venues = deriveVenues(publications);
  const topics = deriveTopics(publications, profile);

  const abstractsById = Object.fromEntries(
    publications.map((p) => [p.id, renderAbstractToHtml(p.abstract)])
  );

  return {
    profile,
    cvMeta,
    authorsById,
    venueMetaByCode,
    publications,
    featuredPublications,
    dissertation,
    otherManuscripts,
    talks,
    posters,
    teaching,
    education,
    venues,
    topics,
    abstractsById,
  };
}

export async function getPortfolioSnapshot(): Promise<PortfolioSnapshot> {
  const ttl = getCacheTtlMs();
  const now = Date.now();

  if (ttl > 0 && cachedSnapshot && cachedSnapshot.expiresAt > now) {
    return cachedSnapshot.data;
  }

  if (inFlightSnapshot) {
    return inFlightSnapshot;
  }

  inFlightSnapshot = fetchPortfolioSnapshot()
    .then((data) => {
      if (ttl > 0) {
        cachedSnapshot = { data, expiresAt: Date.now() + ttl };
      }
      return data;
    })
    .finally(() => {
      inFlightSnapshot = null;
    });

  return inFlightSnapshot;
}

export type CvPdfPayload = {
  buffer: Uint8Array;
  meta: CvMetadata;
};

let cachedCv: { payload: CvPdfPayload; expiresAt: number } | null = null;

export async function getCvPdfData(): Promise<CvPdfPayload | null> {
  const ttl = getCacheTtlMs();
  const now = Date.now();

  if (ttl > 0 && cachedCv && cachedCv.expiresAt > now) {
    return cachedCv.payload;
  }

  const db = getDb();
  const cvSnap = await db.doc("site/cv").get();
  if (!cvSnap.exists) return null;

  const meta = parseCvMeta(cvSnap.data());
  if (!meta) return null;

  if (ttl > 0 && cachedCv && cachedCv.payload.meta.sha256 === meta.sha256) {
    cachedCv = { payload: cachedCv.payload, expiresAt: now + ttl };
    return cachedCv.payload;
  }

  const chunksSnap = await db
    .collection("site/cv/chunks")
    .orderBy("index", "asc")
    .get();

  if (chunksSnap.size !== meta.chunkCount) {
    throw new Error(
      `CV chunk mismatch: expected ${meta.chunkCount} chunks, found ${chunksSnap.size}.`
    );
  }

  const parts: Uint8Array[] = chunksSnap.docs.map((doc) => {
    const raw = doc.data().data as unknown;
    if (raw instanceof Uint8Array) {
      return raw;
    }
    throw new Error(`Invalid CV chunk data at index ${doc.id}.`);
  });

  const buffer = Buffer.concat(parts);
  const payload: CvPdfPayload = { buffer, meta };

  if (ttl > 0) {
    cachedCv = { payload, expiresAt: Date.now() + ttl };
  }

  return payload;
}
