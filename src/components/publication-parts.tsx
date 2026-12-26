import { Code2, ExternalLink, FileText } from "lucide-react";

import {
  describeLink,
  OWNER_NAME,
  venueClasses,
  venueSwatchClasses,
  type LinkKind,
  type VenueType,
} from "@/lib/publications";
import { cn } from "@/lib/utils";
import { Badge } from "./ui/badge";
import { buttonVariants } from "./ui/button";

const icons: Record<LinkKind, typeof Code2> = {
  code: Code2,
  pdf: FileText,
  external: ExternalLink,
};

export function VenueTag({
  venueType,
  label,
  className,
}: {
  venueType: VenueType;
  label: string;
  className?: string;
}) {
  return (
    <Badge
      className={cn(
        venueClasses[venueType],
        "gap-1.5 font-medium",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 shrink-0 rounded-full", venueSwatchClasses[venueType])}
      />
      {label}
    </Badge>
  );
}

export function Authors({
  authors,
  className,
}: {
  authors: string[];
  className?: string;
}) {
  return (
    <span className={cn("text-on-surface-variant", className)}>
      {authors.map((name, i) => (
        <span key={name}>
          {name === OWNER_NAME ? (
            <span className="font-medium text-on-surface">{name}</span>
          ) : (
            name
          )}
          {i < authors.length - 1 ? ", " : ""}
        </span>
      ))}
    </span>
  );
}

export function PublicationLinks({
  links,
  className,
}: {
  links: string[];
  className?: string;
}) {
  if (links.length === 0) return null;
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {links.map((url) => {
        const { label, kind } = describeLink(url);
        const Icon = icons[kind];
        return (
          <li key={url}>
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "text-xs"
              )}
            >
              <Icon data-icon="inline-start" aria-hidden="true" />
              {label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
