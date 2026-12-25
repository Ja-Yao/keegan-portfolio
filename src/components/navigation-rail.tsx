import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BookOpen,
  FileDown,
  Home,
  Menu,
  PanelLeftClose,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import { ModeToggle } from "./ui/mode-toggle";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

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

  return (
    <>
      {/* Compact (< 600px): Small Top App Bar */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-outline-variant bg-surface-container px-4 m3-md:hidden">
        <Link
          to="/"
          className="inline-flex min-h-12 items-center gap-2.5 rounded-full pr-2 outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span
            aria-hidden="true"
            className="grid size-10 place-items-center rounded-full bg-secondary-container font-heading text-sm font-bold text-on-secondary-container"
          >
            KY
          </span>
          <span className="font-heading text-base font-semibold tracking-tight text-on-surface">
            Keegan Yao
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <a
            href="/cv.pdf"
            aria-label="Download CV"
            className="relative m3-motion-interactive inline-flex h-10 items-center gap-1.5 rounded-full bg-primary-container px-3.5 text-xs font-semibold text-on-primary-container before:absolute before:-inset-1 hover:bg-primary hover:text-on-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-[0.97] active:rounded-sm"
          >
            <FileDown className="size-4 shrink-0" aria-hidden="true" />
            <span>CV</span>
          </a>
          <ModeToggle />
        </div>
      </header>

      {/* Compact (< 600px): Docked 100%-width M3 Flexible Navigation Bar */}
      <nav
        aria-label="Primary navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-outline-variant bg-surface-container pb-[env(safe-area-inset-bottom)] m3-md:hidden"
      >
        <ul className="grid h-16 grid-cols-3">
          {navLinks.map(({ label, to, icon: Icon }) => {
            const active = isActive(to);
            return (
              <li key={to} className="flex">
                <Link
                  to={to}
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
                      "text-xs leading-4 tracking-[0.02em]",
                      active
                        ? "font-bold text-secondary"
                        : "font-medium text-on-surface-variant"
                    )}
                  >
                    {label}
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
        {/* Top slot: Monogram / Expand toggle + FAB / Extended FAB */}
        <div
          className={cn(
            "flex flex-col gap-3 pt-4 pb-2",
            expanded ? "items-center m3-exp:items-stretch m3-exp:px-4" : "items-center"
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
                className="hidden truncate font-heading text-base font-bold tracking-tight text-on-surface m3-exp:inline-flex"
              >
                Keegan Yao
              </Link>
            )}
            <Link
              to="/"
              aria-label="Keegan Yao home"
              className={cn(
                "grid size-10 place-items-center rounded-full bg-secondary-container font-heading text-sm font-bold text-on-secondary-container outline-none focus-visible:ring-2 focus-visible:ring-ring",
                expanded ? "m3-exp:hidden" : "m3-exp:hidden"
              )}
            >
              KY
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

          <Tooltip>
            <TooltipTrigger
              render={
                <a
                  href="/cv.pdf"
                  aria-label="Download CV"
                  className={cn(
                    "inline-flex items-center justify-center rounded-2xl bg-primary-container text-on-primary-container outline-none m3-motion-interactive hover:bg-primary hover:text-on-primary focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.96] active:rounded-xl",
                    expanded
                      ? "size-14 m3-exp:h-14 m3-exp:w-fit m3-exp:gap-2.5 m3-exp:px-4"
                      : "size-14"
                  )}
                >
                  <FileDown className="size-6 shrink-0" aria-hidden="true" />
                  {expanded && (
                    <span className="hidden text-sm font-semibold whitespace-nowrap m3-exp:inline">
                      Download CV
                    </span>
                  )}
                </a>
              }
            />
            {!expanded && (
              <TooltipContent side="right">Download CV</TooltipContent>
            )}
          </Tooltip>
        </div>

        {/* Center slot: Vertically centered navigation destinations */}
        <nav aria-label="Main pages" className="my-auto py-4">
          <ul className="flex flex-col gap-1.5">
            {navLinks.map(({ label, shortLabel, to, icon: Icon }) => {
              const active = isActive(to);
              return (
                <li key={to}>
                  {/* Vertical / Collapsed item (always on m3-md, and when collapsed on m3-exp+) */}
                  <Link
                    to={to}
                    aria-label={label}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group flex min-h-14 w-full flex-col items-center justify-center gap-1 py-1.5 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                      expanded && "m3-exp:hidden"
                    )}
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
                        "text-xs leading-4 tracking-[0.02em]",
                        active
                          ? "font-bold text-secondary"
                          : "font-medium text-on-surface-variant"
                      )}
                    >
                      <span className="m3-exp:hidden">{shortLabel}</span>
                      <span className="hidden m3-exp:inline">{label}</span>
                    </span>
                  </Link>

                  {/* Horizontal / Expanded item (only when expanded on m3-exp+) */}
                  {expanded && (
                    <Link
                      to={to}
                      aria-current={active ? "page" : undefined}
                      className="group hidden h-14 w-full items-center px-3 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset m3-exp:flex"
                    >
                      <span
                        className={cn(
                          "inline-flex h-14 items-center gap-3 rounded-full px-4 m3-motion-interactive",
                          active
                            ? "bg-secondary-container font-bold text-on-secondary-container"
                            : "bg-transparent font-medium text-on-surface-variant group-hover:bg-surface-container-high group-hover:text-on-surface"
                        )}
                      >
                        <Icon
                          className="size-6 shrink-0"
                          strokeWidth={active ? 2.4 : 1.75}
                          aria-hidden="true"
                        />
                        <span className="text-sm whitespace-nowrap">
                          {label}
                        </span>
                      </span>
                    </Link>
                  )}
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
                <ModeToggle />
              </div>
              <div className="hidden w-full m3-exp:block">
                <ModeToggle expanded />
              </div>
            </>
          ) : (
            <ModeToggle />
          )}
        </div>
      </aside>
    </>
  );
}
