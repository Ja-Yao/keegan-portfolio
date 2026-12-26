import { PublicationDetailPane } from "@/components/publication-detail-pane";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { filterPublications, getAdjacent } from "@/lib/publications";
import { createFileRoute, useLoaderData } from "@tanstack/react-router";
import { BookOpen } from "lucide-react";

export const Route = createFileRoute("/publications/")({
  component: PublicationsIndexPane,
});

function PublicationsIndexPane() {
  const {
    q = "",
    venue: selected = [],
    type: selectedTypes = [],
    topic: selectedTopics = [],
  } = Route.useSearch();
  const { publications, abstractsById, authorsById, venueMetaByCode } =
    useLoaderData({ from: "/publications" });

  const firstMatch = filterPublications(
    publications,
    {
      q,
      venue: selected,
      type: selectedTypes,
      topic: selectedTopics,
    },
    authorsById
  ).at(0);

  if (!firstMatch) {
    return (
      <Empty className="min-h-112 py-20">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <BookOpen aria-hidden="true" />
          </EmptyMedia>
          <EmptyTitle>No publication selected</EmptyTitle>
          <EmptyDescription>
            Adjust your search or filters on the left to view a paper.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  const { newer, older } = getAdjacent(publications, firstMatch.id);
  return (
    <PublicationDetailPane
      publication={firstMatch}
      abstractHtml={abstractsById[firstMatch.id] ?? ""}
      authorsById={authorsById}
      venueMetaByCode={venueMetaByCode}
      newer={newer}
      older={older}
    />
  );
}
