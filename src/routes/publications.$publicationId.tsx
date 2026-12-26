import { PublicationDetailPane } from "@/components/publication-detail-pane";
import { buttonVariants } from "@/components/ui/button";
import { getPublicationDetailData } from "@/lib/portfolio.functions";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";

export const Route = createFileRoute("/publications/$publicationId")({
  loader: async ({ params }) => {
    const detail = await getPublicationDetailData({
      data: { id: params.publicationId },
    });
    if (!detail) throw notFound();
    return detail;
  },
  staleTime: 5 * 60_000,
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

function PublicationPage() {
  const {
    publication,
    newer,
    older,
    abstractHtml,
    authorsById,
    venueMetaByCode,
  } = Route.useLoaderData();
  return (
    <PublicationDetailPane
      publication={publication}
      abstractHtml={abstractHtml}
      authorsById={authorsById}
      venueMetaByCode={venueMetaByCode}
      newer={newer}
      older={older}
      showMobileBack
    />
  );
}

function PublicationNotFound() {
  const { publicationId } = Route.useParams();
  return (
    <div className="mx-auto w-full max-w-xl px-4 py-24 text-center">
      <h1 className="font-heading text-3xl font-medium tracking-tight text-on-surface">
        Publication not found
      </h1>
      <p className="mt-3 text-on-surface-variant">
        There is no publication with the ID “{publicationId}”. It may have been
        renamed or removed.
      </p>
      <Link to="/publications" className={buttonVariants({ className: "mt-8" })}>
        View all publications
      </Link>
    </div>
  );
}
