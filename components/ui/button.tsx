import * as React from "react";
import { cn } from "./cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  asChild?: boolean;
}

const base =
  "btn-premium rounded-btn inline-flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-[0.18em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tone focus-visible:ring-offset-2 focus-visible:ring-offset-page-bg disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary: "btn-premium-primary border border-accent bg-accent text-accent-fg",
  secondary: "btn-premium-secondary border border-border-strong text-fg-muted hover:bg-surface",
  ghost: "text-fg-muted hover:text-fg",
};

const sizes: Record<Variant, Record<Size, string>> = {
  primary: { md: "px-7 py-4", lg: "px-8 py-5 text-sm" },
  secondary: { md: "px-7 py-4", lg: "px-8 py-5 text-sm" },
  ghost: { md: "px-4 py-2.5", lg: "px-5 py-3" },
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      className,
      variant = "primary",
      size = "md",
      asChild = false,
      children,
      ...props
    },
    ref,
  ) {
    const classes = cn(base, variants[variant], sizes[variant][size], className);

    if (asChild && React.isValidElement(children)) {
      const child = children as React.ReactElement<{ className?: string }>;
      // Forward the remaining props (e.g. onMouseEnter/Leave used by the hero
      // CTA to nudge the canvas) onto the rendered child — child props win on
      // collision so author overrides on the element are preserved.
      return React.cloneElement(child, {
        ...props,
        ...child.props,
        className: cn(classes, child.props.className),
      });
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  },
);
