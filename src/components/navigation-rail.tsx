import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link, useLoaderData, useRouterState } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BookOpen,
  FileText,
  Home,
  Menu,
  PanelLeftClose,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import { ModeToggle } from "./ui/mode-toggle";

const navLinks = [
  { label: "Home", shortLabel: "Home", to: "/", icon: Home },
  {
    label: "Publications",
    shortLabel: "Papers",
    to: "/publications",
    icon: BookOpen,
  },
  { label: "About", shortLabel: "About", to: "/about", icon: User },
] as const;

export function Header() {
  const { profile, cvMeta } = useLoaderData({ from: "__root__" });
  const ownerName = profile.ownerName;
  const monogram = profile.monogram;
  const [expanded, setExpanded] = useState(false);
  const pathname = useRouterState({
    select: (s) => s.location.pathname,
  });

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "b" &&
        window.innerWidth >= 840
      ) {
        event.preventDefault();
        setExpanded((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  function isActive(to: string) {
    if (to === "/") return pathname === "/";
    return pathname.startsWith(to);
  }

  const mobileTitle = pathname.startsWith("/publications")
    ? "Publications"
    : pathname.startsWith("/about")
      ? "About"
      : ownerName;

  return (
    <>
      {/* Compact (< 600px): Small Top App Bar */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-outline-variant bg-surface-container px-4 m3-md:hidden">
        <Link
          to="/"
          aria-label={`${ownerName} home`}
          className="inline-flex min-h-12 items-center gap-2.5 rounded-full pr-2 outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span
            aria-hidden="true"
            className="grid size-10 place-items-center rounded-full bg-secondary-container font-heading text-sm font-medium text-on-secondary-container"
          >
            {monogram}
          </span>
          <span className="font-heading text-base font-medium tracking-tight text-on-surface">
            {mobileTitle}
          </span>
        </Link>
        <div className="flex items-center gap-2">
          {cvMeta && (
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noreferrer"
              aria-label="Curriculum Vitae (opens PDF in a new tab)"
              className={cn(
                buttonVariants({ variant: "fab", size: "sm" }),
                "h-10 gap-1.5 rounded-full px-3.5 text-xs font-medium"
              )}
            >
              <FileText className="size-4" aria-hidden="true" />
              CV
            </a>
          )}
          <ModeToggle side="bottom" align="end" />
        </div>
      </header>

      {/* Compact (< 600px): Docked 100%-width M3 Flexible Navigation Bar */}
      <nav
        aria-label="Primary navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-outline-variant bg-surface-container pb-[env(safe-area-inset-bottom)] m3-md:hidden"
      >
        <ul className="grid h-16 grid-cols-3">
          {navLinks.map(({ label, shortLabel, to, icon: Icon }) => {
            const active = isActive(to);
            return (
              <li key={to} className="flex">
                <Link
                  to={to}
                  aria-label={label}
                  aria-current={active ? "page" : undefined}
                  className="group flex w-full flex-col items-center justify-center gap-1 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                >
                  <span
                    className={cn(
                      "grid h-8 w-14 place-items-center rounded-full m3-motion-interactive",
                      active
                        ? "bg-secondary-container text-on-secondary-container"
                        : "bg-transparent text-on-surface-variant group-hover:bg-surface-container-high group-hover:text-on-surface"
                    )}
                  >
                    <Icon
                      className="size-6"
                      strokeWidth={active ? 2.4 : 1.75}
                      aria-hidden="true"
                    />
                  </span>
                  <span
                    className={cn(
                      "text-xs leading-4 tracking-[0.02em] font-medium",
                      active ? "text-secondary" : "text-on-surface-variant"
                    )}
                  >
                    {shortLabel}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Medium (600–839px) & Expanded+ (840px+): M3 Navigation Rail */}
      <aside
        aria-label="Primary navigation"
        className={cn(
          "sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-outline-variant bg-surface-container m3-motion-sidebar m3-md:flex",
          expanded ? "w-20 m3-exp:w-60" : "w-20 m3-exp:w-24"
        )}
      >
        {/* Top slot: Monogram / Expand toggle */}
        <div
          className={cn(
            "flex flex-col gap-3 pt-4 pb-2",
            expanded
              ? "items-center m3-exp:items-stretch m3-exp:px-4"
              : "items-center"
          )}
        >
          <div
            className={cn(
              "flex w-full items-center justify-center",
              expanded && "m3-exp:justify-between m3-exp:px-1"
            )}
          >
            {expanded && (
              <Link
                to="/"
                className="hidden min-h-11 items-center truncate rounded-lg px-2 font-heading text-base font-medium tracking-tight text-on-surface outline-none focus-visible:ring-2 focus-visible:ring-ring m3-exp:inline-flex"
              >
                {ownerName}
              </Link>
            )}
            <Link
              to="/"
              aria-label={`${ownerName} home`}
              className="grid size-10 place-items-center rounded-full bg-secondary-container font-heading text-sm font-medium text-on-secondary-container outline-none focus-visible:ring-2 focus-visible:ring-ring m3-exp:hidden"
            >
              {monogram}
            </Link>
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              aria-label={
                expanded ? "Collapse navigation" : "Expand navigation"
              }
              className="hidden size-12 place-items-center rounded-full text-on-surface-variant outline-none m3-motion-interactive hover:bg-surface-container-high hover:text-on-surface focus-visible:ring-2 focus-visible:ring-ring active:rounded-lg m3-exp:grid"
            >
              {expanded ? (
                <PanelLeftClose className="size-6" aria-hidden="true" />
              ) : (
                <Menu className="size-6" aria-hidden="true" />
              )}
            </button>
          </div>

          {cvMeta && (
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noreferrer"
              title={
                cvMeta.updatedLabel
                  ? `Curriculum Vitae (Updated ${cvMeta.updatedLabel})`
                  : "Curriculum Vitae (PDF)"
              }
              aria-label="Curriculum Vitae (opens PDF in a new tab)"
              className={cn(
                buttonVariants({ variant: "fab", size: "fab" }),
                expanded &&
                  "m3-exp:h-14 m3-exp:w-full m3-exp:justify-start m3-exp:gap-3 m3-exp:px-4"
              )}
            >
              <FileText className="size-5 shrink-0" aria-hidden="true" />
              {expanded && (
                <>
                  <span className="hidden truncate text-sm font-medium m3-exp:inline">
                    Curriculum Vitae
                  </span>
                  <ArrowUpRight
                    className="ml-auto hidden size-4 shrink-0 opacity-70 m3-exp:inline"
                    aria-hidden="true"
                  />
                </>
              )}
            </a>
          )}
        </div>

        {/* Center slot: Vertically centered navigation destinations */}
        <nav aria-label="Main pages" className="my-auto py-4">
          <ul className="flex flex-col gap-1.5">
            {navLinks.map(({ label, shortLabel, to, icon: Icon }) => {
              const active = isActive(to);
              return (
                <li key={to}>
                  <Link
                    to={to}
                    aria-label={label}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group flex min-h-14 w-full flex-col items-center justify-center gap-1 py-1.5 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                      expanded &&
                        "m3-exp:h-14 m3-exp:flex-row m3-exp:justify-start m3-exp:px-3 m3-exp:py-0"
                    )}
                  >
                    <span
                      className={cn(
                        "grid h-8 w-14 place-items-center rounded-full m3-motion-interactive",
                        active
                          ? "bg-secondary-container text-on-secondary-container"
                          : "bg-transparent text-on-surface-variant group-hover:bg-surface-container-high group-hover:text-on-surface",
                        expanded &&
                          "m3-exp:inline-flex m3-exp:h-14 m3-exp:w-auto m3-exp:items-center m3-exp:gap-3 m3-exp:px-4 m3-exp:font-medium m3-exp:active:rounded-lg"
                      )}
                    >
                      <Icon
                        className="size-6 shrink-0"
                        strokeWidth={active ? 2.4 : 1.75}
                        aria-hidden="true"
                      />
                      {expanded && (
                        <span className="hidden text-sm whitespace-nowrap m3-exp:inline">
                          {label}
                        </span>
                      )}
                    </span>
                    <span
                      className={cn(
                        "text-xs leading-4 tracking-[0.02em] font-medium",
                        active ? "text-secondary" : "text-on-surface-variant",
                        expanded && "m3-exp:hidden"
                      )}
                    >
                      {shortLabel}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom slot: Theme toggle */}
        <div
          className={cn(
            "mt-auto flex flex-col pb-4",
            expanded ? "items-center m3-exp:px-3" : "items-center"
          )}
        >
          {expanded ? (
            <>
              <div className="m3-exp:hidden">
                <ModeToggle side="right" align="end" />
              </div>
              <div className="hidden w-full m3-exp:block">
                <ModeToggle expanded />
              </div>
            </>
          ) : (
            <ModeToggle side="right" align="end" />
          )}
        </div>
      </aside>
    </>
  );
}
