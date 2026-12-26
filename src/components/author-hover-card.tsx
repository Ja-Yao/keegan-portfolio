import { HoverCard, HoverCardContent, HoverCardTrigger } from "./ui/hover-card";

interface AuthorHoverCardProps {
  name: string;
  link?: string;
  position: string[];
  affiliation?: string;
}

export function AuthorHoverCard({
  name,
  link,
  position,
  affiliation,
}: AuthorHoverCardProps) {
  return (
    <HoverCard>
      <HoverCardTrigger
        delay={150}
        closeDelay={150}
        render={
          link ? (
            <a
              href={link}
              target={link.startsWith("http") ? "_blank" : undefined}
              rel={link.startsWith("http") ? "noreferrer" : undefined}
              className="font-medium text-primary underline decoration-primary/45 underline-offset-4 m3-motion-interactive hover:decoration-primary focus-visible:rounded-xs focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {name}
            </a>
          ) : (
            <span className="cursor-default font-medium text-primary underline decoration-primary/45 decoration-dotted underline-offset-4">
              {name}
            </span>
          )
        }
      />
      <HoverCardContent className="w-80 rounded-2xl border border-outline-variant bg-surface-container p-4 text-on-surface-container">
        <div className="min-w-0">
          <p className="font-heading text-lg leading-snug font-medium text-on-surface">
            {name}
          </p>
          {position.length > 0 && (
            <div className="mt-1.5 flex flex-col gap-0.5 text-base leading-snug text-on-surface-variant">
              {position.map((p) => (
                <span key={p}>{p}</span>
              ))}
            </div>
          )}
          {affiliation && (
            <p className="mt-2 text-base font-medium text-on-surface-variant">
              {affiliation}
            </p>
          )}
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
