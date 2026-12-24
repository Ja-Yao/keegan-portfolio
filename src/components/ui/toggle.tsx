"use client"

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const toggleVariants = cva(
  "group/toggle inline-flex items-center justify-center gap-1.5 text-sm font-medium whitespace-nowrap transition-[border-radius,background-color,color] duration-(--dur-spatial-fast) ease-(--ease-spring-spatial-fast) outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      variant: {
        default:
          "rounded-sm bg-pane-primary text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface aria-pressed:rounded-full aria-pressed:bg-secondary-container aria-pressed:font-semibold aria-pressed:text-on-secondary-container",
        outline:
          "rounded-sm border border-outline bg-transparent text-on-surface hover:bg-surface-container-high aria-pressed:rounded-full aria-pressed:border-transparent aria-pressed:bg-secondary-container aria-pressed:font-semibold aria-pressed:text-on-secondary-container",
      },
      size: {
        default:
          "min-h-8 px-3 py-1 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5",
        sm: "min-h-7 px-2.5 py-0.5 text-xs has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        lg: "min-h-9 px-3.5 py-1.5 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
