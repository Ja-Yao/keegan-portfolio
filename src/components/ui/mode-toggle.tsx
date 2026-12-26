import { Monitor, Moon, Sun } from "lucide-react";
import { useState } from "react";

import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const THEME_OPTIONS = [
  { value: "light", label: "Light", icon: Sun },
  { value: "system", label: "System", icon: Monitor },
  { value: "dark", label: "Dark", icon: Moon },
] as const;

export function ModeToggle({
  expanded = false,
  side = "top",
  align = "end",
}: {
  expanded?: boolean;
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
}) {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  if (expanded) {
    return (
      <div
        role="radiogroup"
        aria-label="Color theme"
        className="flex min-h-11 w-full items-center gap-0.5"
      >
        {THEME_OPTIONS.map(({ value, label, icon: Icon }, index) => {
          const selected = theme === value;
          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={`${label} theme`}
              title={`${label} theme`}
              onClick={() => setTheme(value)}
              className={cn(
                "m3-motion-interactive inline-flex h-11 flex-1 items-center justify-center gap-1.5 px-2 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring active:rounded-md",
                selected
                  ? "rounded-full bg-secondary-container text-on-secondary-container"
                  : cn(
                      "rounded-md bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface",
                      index === 0 && "rounded-l-full",
                      index === THEME_OPTIONS.length - 1 && "rounded-r-full"
                    )
              )}
            >
              <Icon className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger
        render={
          <Button
            variant="secondary"
            size="icon"
            className="relative rounded-full bg-surface-container-high text-on-surface before:absolute before:-inset-1 hover:bg-surface-container-highest active:rounded-md"
          >
            <Sun className="size-4 scale-100 rotate-0 transition-transform duration-(--dur-spatial-fast) ease-spatial-fast dark:scale-0 dark:-rotate-90" />
            <Moon className="absolute size-4 scale-0 rotate-90 transition-transform duration-(--dur-spatial-fast) ease-spatial-fast dark:scale-100 dark:rotate-0" />
            <span className="sr-only">Change theme</span>
          </Button>
        }
      />
      <DropdownMenuContent
        align={align}
        side={side}
        sideOffset={side === "right" ? 12 : 8}
        className="min-w-36 p-1.5"
      >
        <DropdownMenuGroup>
          <DropdownMenuRadioGroup
            value={theme}
            onValueChange={(next) => {
              setTheme(next);
              setOpen(false);
            }}
          >
            <DropdownMenuLabel className="px-3 py-1.5">Theme</DropdownMenuLabel>
            {THEME_OPTIONS.map(({ value, label, icon: Icon }) => (
              <DropdownMenuRadioItem
                key={value}
                value={value}
                className={cn(
                  "min-h-10 rounded-full px-3 py-2",
                  theme === value &&
                    "bg-secondary-container font-medium text-on-secondary-container"
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
