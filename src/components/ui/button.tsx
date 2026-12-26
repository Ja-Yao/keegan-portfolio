import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const buttonVariants = cva(
  "group/button m3-motion-interactive relative inline-flex shrink-0 items-center justify-center rounded-full border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 active:rounded-md disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-on-primary hover:bg-primary/90 active:scale-[0.98]",
        outline:
          "border-outline bg-transparent text-on-surface hover:bg-surface-container-high aria-expanded:bg-surface-container-high",
        secondary:
          "bg-secondary-container text-on-secondary-container hover:bg-surface-container-highest aria-expanded:bg-secondary-container",
        ghost:
          "text-on-surface hover:bg-surface-container-high aria-expanded:bg-surface-container-high",
        destructive:
          "bg-destructive text-on-destructive hover:bg-destructive/90 focus-visible:border-destructive/40 focus-visible:ring-destructive/20",
        link: "text-primary underline underline-offset-4 hover:text-primary/80",
        fab: "rounded-xl bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary active:scale-[0.96] active:rounded-lg",
      },
      size: {
        default:
          "h-10 gap-2 px-4 before:absolute before:-inset-1 has-data-[icon=inline-end]:pr-3.5 has-data-[icon=inline-start]:pl-3.5",
        xs: "h-7 gap-1 px-3 text-xs before:absolute before:-inset-2 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 px-3.5 text-sm before:absolute before:-inset-1.5 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        lg: "h-11 gap-2 px-5 text-sm font-medium active:rounded-lg has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
        icon: "size-10 before:absolute before:-inset-1",
        "icon-xs": "size-7 before:absolute before:-inset-2 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-9 before:absolute before:-inset-1.5",
        "icon-lg": "size-11",
        fab: "size-14 [&_svg:not([class*='size-'])]:size-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
