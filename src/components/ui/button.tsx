import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-[border-radius,background-color,color,border-color] duration-(--dur-effects-fast) ease-(--ease-spring-effects-fast) outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "rounded-full bg-primary text-on-primary transition-[border-radius,background-color,color] duration-(--dur-spatial-fast) ease-(--ease-spring-spatial-fast) hover:bg-primary/90 active:rounded-md",
        outline:
          "rounded-sm border-outline bg-transparent text-on-surface hover:bg-surface-container-high aria-expanded:bg-surface-container-high",
        secondary:
          "rounded-sm bg-secondary-container text-on-secondary-container hover:bg-surface-container-highest aria-expanded:bg-secondary-container",
        ghost:
          "rounded-sm text-on-surface hover:bg-surface-container-high aria-expanded:bg-surface-container-high",
        destructive:
          "rounded-sm bg-destructive text-on-destructive hover:bg-destructive/90 focus-visible:border-destructive/40 focus-visible:ring-destructive/20",
        link: "rounded-sm text-primary underline underline-offset-4 hover:text-primary/80",
        fab: "rounded-[16px] bg-primary-container text-on-primary-container transition-[border-radius,background-color,color] duration-(--dur-spatial-fast) ease-(--ease-spring-spatial-fast) hover:bg-primary hover:text-on-primary active:rounded-[12px]",
      },
      size: {
        default:
          "h-10 gap-2 px-4 has-data-[icon=inline-end]:pr-3.5 has-data-[icon=inline-start]:pl-3.5",
        xs: "h-7 gap-1 px-2.5 text-xs has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 px-3 text-sm has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5",
        lg: "h-11 gap-2 px-5 text-sm font-semibold has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
        icon: "size-10",
        "icon-xs": "size-7 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-9",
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
