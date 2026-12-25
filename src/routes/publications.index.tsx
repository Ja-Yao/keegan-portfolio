import { PublicationDetailPane } from "@/components/publication-detail-pane";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { allPublications, getAdjacent, matchesQuery } from "@/lib/publications";
import { createFileRoute } from "@tanstack/react-router";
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

  const firstMatch = allPublications.find(
    (p) =>
      (selected.length === 0 || selected.includes(p.conference)) &&
      (selectedTypes.length === 0 || selectedTypes.includes(p.venueType)) &&
      (selectedTopics.length === 0 ||
        selectedTopics.every((t) => p.tags.includes(t))) &&
      matchesQuery(p, q)
  );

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

  const { newer, older } = getAdjacent(firstMatch.id);
  return (
    <PublicationDetailPane
      publication={firstMatch}
      newer={newer}
      older={older}
    />
  );
}
