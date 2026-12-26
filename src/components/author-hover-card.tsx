import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./ui/hover-card";

interface AuthorHoverCardProps {
  name: string;
  link?: string;
  position: string[];
  affiliation: string;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function AuthorHoverCard({
  name,
  link,
  position,
  affiliation,
}: AuthorHoverCardProps) {
  const initials = getInitials(name);

  return (
    <HoverCard>
      <HoverCardTrigger
        delay={150}
        closeDelay={150}
        render={
          <a
            href={link}
            target={link?.startsWith("http") ? "_blank" : undefined}
            rel={link?.startsWith("http") ? "noreferrer" : undefined}
            className="font-medium text-primary underline decoration-primary/45 underline-offset-4 m3-motion-interactive hover:decoration-primary focus-visible:rounded-xs focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            {name}
          </a>
        }
      />
      <HoverCardContent className="w-72 rounded-2xl border border-outline-variant bg-surface-container-high p-4 text-on-surface">
        <div className="flex items-start gap-3.5">
          <Avatar className="shrink-0">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="font-heading text-base font-medium text-on-surface">
              {name}
            </p>
            <div className="mt-1 flex flex-col gap-0.5 text-xs text-on-surface-variant">
              {position.map((p) => (
                <span key={p}>{p}</span>
              ))}
            </div>
            <p className="mt-1.5 text-xs font-medium text-on-surface-variant">
              {affiliation}
            </p>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
