export type VenueType = "conference" | "journal" | "workingPaper";

export type SocialIconKey =
  | "mail"
  | "google-scholar"
  | "orcid"
  | "dblp"
  | "linkedin"
  | "github"
  | "x";

export type Author = {
  id: string;
  name: string;
  shortName?: string;
  isOwner?: boolean;
  link?: string;
  position: string[];
  affiliation?: string;
};

export type VenueMeta = {
  id: string;
  code: string;
  fullName: string;
  venueType: VenueType;
  yearOffset?: number;
};

export type PublicationLink = {
  label: string;
  href: string;
};

export type Publication = {
  /** URL slug, used by /publications/$publicationId. Keep it stable. */
  id: string;
  title: string;
  /** Canonical link to the paper (publisher, proceedings, or arXiv). */
  href: string;
  /** References document IDs in the `authors` collection. */
  authorIds: string[];
  alphabeticalAuthors?: boolean;
  venueType: VenueType;
  conference: string;
  year: number;
  /** Free-form string, e.g. "pp. 123:1–123:23". Omit when unavailable. */
  pages?: string;
  /** One or two sentences. Shown on the list page and used for meta description. */
  description: string;
  /** Raw LaTeX/markdown abstract, rendered to HTML server-side via KaTeX. */
  abstract: string;
  bibtex?: string;
  /** Powers the topic filter on the list page. */
  tags: string[];
  /** Extra resources (code, slides, OpenReview, video...). Labels and icons are inferred from the URL. */
  links: string[];
  featuredOrder?: number;
  sortOrder: number;
  published: boolean;
};

export type WorkKind = "dissertation" | "thesis" | "manuscript";

export type WorkEntry = {
  id: string;
  kind: WorkKind;
  title: string;
  authorIds: string[];
  alphabeticalAuthors?: boolean;
  year: number;
  institution?: string;
  advisorId?: string;
  venueOrNote?: string;
  description?: string;
  tags: string[];
  links: PublicationLink[];
  sortOrder: number;
};

export type TalkEntry = {
  id: string;
  title: string;
  venue: string;
  year: number;
  date?: string;
  slidesUrl?: string;
  videoUrl?: string;
  sortOrder: number;
};

export type PosterEntry = {
  id: string;
  title: string;
  venue: string;
  year: number;
  posterUrl?: string;
  sortOrder: number;
};

export type TeachingEntry = {
  id: string;
  institution: string;
  courseName: string;
  role?: string;
  terms: string[];
  sortOrder: number;
};

export type EducationEntry = {
  id: string;
  degree: string;
  field: string;
  institution: string;
  year: number;
  honors?: string;
  sortOrder: number;
};

export type SocialEntry = {
  label: string;
  href: string;
  displayValue: string;
  copyValue?: string;
  iconKey: SocialIconKey;
  order: number;
};

export type SiteProfile = {
  ownerName: string;
  monogram: string;
  role: string;
  location: string;
  researchAreas: string[];
  tools: string[];
  socials: SocialEntry[];
  pinnedTopics: string[];
  trailingTopics: string[];
};

export type CvMetadata = {
  fileName: string;
  contentType: string;
  sizeBytes: number;
  chunkCount: number;
  updatedLabel: string;
  updatedAt: string;
  sha256: string;
};

export type SiteShellData = {
  profile: SiteProfile;
  cvMeta: CvMetadata | null;
};

export type HomePageData = {
  featuredPublications: Publication[];
};

export type AboutPageData = {
  dissertation: WorkEntry | null;
  education: EducationEntry[];
  talks: TalkEntry[];
  posters: PosterEntry[];
  teaching: TeachingEntry[];
  authorsById: Record<string, Author>;
};

export type PublicationsPageData = {
  publications: Publication[];
  dissertation: WorkEntry | null;
  otherManuscripts: WorkEntry[];
  authorsById: Record<string, Author>;
  venueMetaByCode: Record<string, VenueMeta>;
  venues: string[];
  topics: string[];
  abstractsById: Record<string, string>;
};

export type PublicationDetailData = {
  publication: Publication;
  newer: Publication | null;
  older: Publication | null;
  abstractHtml: string;
  authorsById: Record<string, Author>;
  venueMetaByCode: Record<string, VenueMeta>;
};
