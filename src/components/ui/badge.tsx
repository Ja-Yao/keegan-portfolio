import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const badgeVariants = cva(
  "group/badge inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap tabular-nums transition-colors duration-(--dur-effects-fast) ease-effects-fast focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 aria-invalid:border-destructive aria-invalid:ring-destructive/20 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-primary text-on-primary [a]:hover:bg-primary/90",
        secondary:
          "bg-secondary-container text-on-secondary-container [a]:hover:bg-surface-container-highest",
        tertiary:
          "bg-tertiary-container text-on-tertiary-container [a]:hover:bg-tertiary-container/80",
        destructive:
          "bg-error-container text-on-error-container focus-visible:ring-destructive/20 [a]:hover:bg-error-container/85",
        outline:
          "border-outline text-on-surface [a]:hover:bg-surface-container-high",
        ghost:
          "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface",
        link: "text-primary underline underline-offset-4",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  });
}

export { Badge, badgeVariants };
