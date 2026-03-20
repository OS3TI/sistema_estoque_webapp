import React from "react";
import { cx } from "./cx";

type Variant = "primary" | "outline" | "danger" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center rounded-xl border transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

const sizeMap: Record<Size, string> = {
  sm: "px-2.5 py-1.5 text-xs",
  md: "px-3 py-2 text-sm",
  lg: "px-4 py-2.5 text-base",
};

const variantMap: Record<Variant, string> = {
  primary: "bg-brand-600 text-white border-transparent hover:bg-brand-500 focus:ring-brand-600",
  outline: "bg-surface text-text border-border hover:bg-brand-50",
  // danger: "bg-danger text-white border-border hover:opacity-90 focus:ring-red-600",
  danger: "bg-red-600 text-white border-transparent hover:bg-red-500 focus:ring-red-600",
  ghost: "bg-transparent text-text border-transparent hover:bg-brand-50",
};

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "outline", size = "sm", className, ...props },
  ref
) {
  return <button ref={ref} className={cx(base, sizeMap[size], variantMap[variant], className)} {...props} />;
});
