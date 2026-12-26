import { createServerFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";

import type {
  AboutPageData,
  HomePageData,
  PublicationDetailData,
  PublicationsPageData,
  SiteShellData,
} from "@/lib/portfolio.types";
import { getAdjacent } from "@/lib/publications";

function applyCacheHeader() {
  if (process.env.NODE_ENV === "development") {
    setResponseHeader("Cache-Control", "no-store");
  } else {
    setResponseHeader(
      "Cache-Control",
      "public, s-maxage=300, stale-while-revalidate=3600"
    );
  }
}

export const getSiteShellData = createServerFn({ method: "GET" }).handler(
  async (): Promise<SiteShellData> => {
    const { getPortfolioSnapshot } = await import("@/lib/portfolio.server");
    const snapshot = await getPortfolioSnapshot();
    applyCacheHeader();
    return {
      profile: snapshot.profile,
      cvMeta: snapshot.cvMeta,
    };
  }
);

export const getHomePageData = createServerFn({ method: "GET" }).handler(
  async (): Promise<HomePageData> => {
    const { getPortfolioSnapshot } = await import("@/lib/portfolio.server");
    const snapshot = await getPortfolioSnapshot();
    applyCacheHeader();
    return {
      featuredPublications: snapshot.featuredPublications,
    };
  }
);

export const getAboutPageData = createServerFn({ method: "GET" }).handler(
  async (): Promise<AboutPageData> => {
    const { getPortfolioSnapshot } = await import("@/lib/portfolio.server");
    const snapshot = await getPortfolioSnapshot();
    applyCacheHeader();
    return {
      dissertation: snapshot.dissertation,
      education: snapshot.education,
      talks: snapshot.talks,
      posters: snapshot.posters,
      teaching: snapshot.teaching,
      authorsById: snapshot.authorsById,
    };
  }
);

export const getPublicationsPageData = createServerFn({
  method: "GET",
}).handler(async (): Promise<PublicationsPageData> => {
  const { getPortfolioSnapshot } = await import("@/lib/portfolio.server");
  const snapshot = await getPortfolioSnapshot();
  applyCacheHeader();
  return {
    publications: snapshot.publications,
    dissertation: snapshot.dissertation,
    otherManuscripts: snapshot.otherManuscripts,
    authorsById: snapshot.authorsById,
    venueMetaByCode: snapshot.venueMetaByCode,
    venues: snapshot.venues,
    topics: snapshot.topics,
    abstractsById: snapshot.abstractsById,
  };
});

export const getPublicationDetailData = createServerFn({ method: "GET" })
  .validator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }): Promise<PublicationDetailData | null> => {
    const { getPortfolioSnapshot } = await import("@/lib/portfolio.server");
    const snapshot = await getPortfolioSnapshot();
    applyCacheHeader();
    const publication = snapshot.publications.find((p) => p.id === data.id);
    if (!publication) return null;

    const { newer, older } = getAdjacent(snapshot.publications, data.id);
    return {
      publication,
      newer,
      older,
      abstractHtml: snapshot.abstractsById[publication.id] ?? "",
      authorsById: snapshot.authorsById,
      venueMetaByCode: snapshot.venueMetaByCode,
    };
  });
