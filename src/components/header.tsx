import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, FileDown, Home, User } from "lucide-react";
import { ModeToggle } from "./ui/mode-toggle";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "./ui/sidebar";

const navLinks = [
  { label: "Home", to: "/", icon: Home },
  { label: "Publications", to: "/publications", icon: BookOpen },
  { label: "About", to: "/about", icon: User },
] as const;

export function Header() {
  const { state, isMobile } = useSidebar();
  const expanded = isMobile || state === "expanded";
  const pathname = useRouterState({
    select: (s) => s.location.pathname,
  });

  function isActive(to: string) {
    if (to === "/") return pathname === "/";
    return pathname.startsWith(to);
  }

  return (
    <>
      <Sidebar collapsible="icon" aria-label="Primary navigation">
        <SidebarHeader
          className={cn(
            "pt-4 pb-2",
            expanded ? "px-3" : "items-center px-2"
          )}
        >
          <div
            className={cn(
              "flex w-full items-center",
              expanded ? "justify-between px-1" : "justify-center"
            )}
          >
            {expanded && (
              <Link
                to="/"
                className="truncate font-heading text-base font-bold tracking-tight text-on-surface"
              >
                Keegan Yao
              </Link>
            )}
            <SidebarTrigger className="size-10 rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface" />
          </div>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup className={cn(expanded ? "px-3" : "items-center px-2")}>
            <SidebarGroupContent>
              <SidebarMenu className="gap-1.5">
                {navLinks.map(({ label, to, icon: Icon }) => {
                  const active = isActive(to);
                  return (
                    <SidebarMenuItem key={to}>
                      <SidebarMenuButton
                        isActive={active}
                        tooltip={label}
                        render={<Link to={to} aria-label={label} />}
                        className={cn(
                          "h-11 rounded-full transition-[background-color,color,border-radius] duration-(--dur-spatial-fast) ease-(--ease-spring-spatial-fast)",
                          active
                            ? "bg-secondary-container font-semibold text-on-secondary-container hover:bg-secondary-container hover:text-on-secondary-container data-active:bg-secondary-container data-active:font-semibold data-active:text-on-secondary-container"
                            : "font-medium text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface",
                          expanded ? "px-3.5" : "mx-auto size-11! justify-center p-0!"
                        )}
                      >
                        <Icon
                          strokeWidth={active ? 2.4 : 1.8}
                          aria-hidden="true"
                        />
                        {expanded && <span>{label}</span>}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter
          className={cn(
            "pb-4",
            expanded ? "px-3" : "items-center px-2"
          )}
        >
          <SidebarMenu className="gap-1.5">
            <SidebarMenuItem>
              <SidebarMenuButton
                tooltip="Download CV"
                render={<a href="/cv.pdf" aria-label="Download CV" />}
                className={cn(
                  "h-11 rounded-full text-on-surface-variant transition-colors duration-(--dur-effects-fast) ease-(--ease-spring-effects-fast) hover:bg-surface-container-high hover:text-on-surface",
                  expanded ? "px-3.5" : "mx-auto size-11! justify-center p-0!"
                )}
              >
                <FileDown aria-hidden="true" />
                {expanded && <span>Download CV</span>}
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <div
                className={cn(
                  "flex",
                  expanded ? "px-1 pt-1" : "justify-center pt-1"
                )}
              >
                <ModeToggle />
              </div>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>

      {/* Mobile: Compact top bar using Sidebar's built-in Sheet trigger */}
      <header className="sticky top-0 z-20 flex h-14 items-center justify-between bg-pane-shell px-3 md:hidden">
        <div className="flex items-center gap-2">
          <SidebarTrigger className="size-10 rounded-full text-on-surface" />
          <Link
            to="/"
            className="font-heading text-base font-bold tracking-tight text-on-surface"
          >
            Keegan Yao
          </Link>
        </div>
        <ModeToggle />
      </header>
    </>
  );
}
