"use client"

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const toggleVariants = cva(
  "group/toggle relative m3-motion-interactive inline-flex items-center justify-center gap-1.5 rounded-full text-sm font-medium whitespace-nowrap outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30 active:rounded-md disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      variant: {
        default:
          "border border-outline-variant bg-pane-primary text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface aria-pressed:border-transparent aria-pressed:bg-primary-container aria-pressed:text-on-primary-container",
        outline:
          "border border-outline bg-transparent text-on-surface hover:bg-surface-container-high aria-pressed:border-transparent aria-pressed:bg-primary-container aria-pressed:text-on-primary-container",
      },
      size: {
        default:
          "min-h-8 px-3 py-1 before:absolute before:-inset-x-0.5 before:-inset-y-2 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5",
        sm: "min-h-8 px-3 py-1 text-xs before:absolute before:-inset-x-0.5 before:-inset-y-2 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        lg: "min-h-9 px-3.5 py-1.5 before:absolute before:-inset-x-0.5 before:-inset-y-1.5 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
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
