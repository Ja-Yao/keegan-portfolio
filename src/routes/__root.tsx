import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";

import { Header } from "@/components/navigation-rail";
import { ThemeProvider } from "@/components/theme-provider";
import { buttonVariants } from "@/components/ui/button";
import { TooltipProvider } from "@/components/ui/tooltip";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        name: "color-scheme",
        content: "light dark",
      },
      {
        name: "theme-color",
        media: "(prefers-color-scheme: light)",
        content: "#f9fbf8",
      },
      {
        name: "theme-color",
        media: "(prefers-color-scheme: dark)",
        content: "#080b08",
      },
      {
        title: "Keegan Yao",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "manifest",
        href: "/manifest.json",
      },
    ],
  }),
  notFoundComponent: () => (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center px-4 py-24 text-center">
      <h1 className="font-heading text-3xl font-medium tracking-tight text-on-surface">
        Page not found
      </h1>
      <p className="mt-3 max-w-[46ch] text-base leading-relaxed text-on-surface-variant">
        The requested page could not be found. It may have been moved or is not
        yet available.
      </p>
      <Link to="/" className={buttonVariants({ variant: "default", className: "mt-8" })}>
        Back to home
      </Link>
    </div>
  ),
  shellComponent: RootDocument,
});

function RootDocument() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <ThemeProvider defaultTheme="system" storageKey="theme">
          <TooltipProvider>
            <div className="flex min-h-dvh flex-col bg-surface m3-md:flex-row">
              <Header />
              <main className="min-w-0 flex-1 pb-[calc(4rem+env(safe-area-inset-bottom))] m3-md:pb-0">
                <Outlet />
              </main>
            </div>
          </TooltipProvider>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  );
}
