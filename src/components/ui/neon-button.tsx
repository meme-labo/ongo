import React from "react";
import { cn } from "@/lib/utils";
import { VariantProps, cva } from "class-variance-authority";

const buttonVariants = cva(
  "relative group border font-body text-center rounded-none cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-cuivre text-creme border-cuivre hover:bg-cuivre-light hover:border-cuivre-light",
        ghost:
          "bg-transparent text-creme border-stone-500 hover:border-creme",
      },
      size: {
        default: "px-9 py-4 text-sm font-bold tracking-[.12em] uppercase",
        sm: "px-6 py-2.5 text-[11px] font-bold tracking-[.12em] uppercase",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface NeonButtonProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof buttonVariants> {
  neon?: boolean;
  as?: "a" | "button";
}

const NeonButton = React.forwardRef<HTMLAnchorElement, NeonButtonProps>(
  ({ className, neon = true, size, variant, children, ...props }, ref) => {
    return (
      <a
        className={cn(
          buttonVariants({ variant, size }),
          "transition-all duration-200 hover:-translate-y-0.5 inline-block",
          className
        )}
        ref={ref}
        style={{ fontFamily: "var(--font-body)", ...props.style }}
        {...props}
      >
        {/* top neon line */}
        <span
          className={cn(
            "absolute h-px opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out inset-x-0 top-0 bg-gradient-to-r w-3/4 mx-auto from-transparent via-cuivre-light to-transparent hidden",
            neon && "block"
          )}
        />
        {children}
        {/* bottom neon line */}
        <span
          className={cn(
            "absolute group-hover:opacity-60 opacity-0 transition-all duration-500 ease-in-out inset-x-0 h-px -bottom-px bg-gradient-to-r w-3/4 mx-auto from-transparent via-cuivre-light to-transparent hidden",
            neon && "block"
          )}
        />
      </a>
    );
  }
);

NeonButton.displayName = "NeonButton";

export { NeonButton, buttonVariants };
