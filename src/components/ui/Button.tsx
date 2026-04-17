import React from "react";
import { Button as MuiButton, CircularProgress } from "@mui/material";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

type MuiColor = "inherit" | "primary" | "secondary" | "success" | "info" | "warning" | "error";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
  color?: MuiColor;
}

function mapVariant(variant: Variant): "contained" | "outlined" | "text" {
  switch (variant) {
    case "primary":
      return "contained";
    case "secondary":
      return "outlined";
    case "ghost":
    default:
      return "text";
  }
}

function mapSize(size: Size): "small" | "medium" | "large" {
  switch (size) {
    case "sm":
      return "small";
    case "lg":
      return "large";
    case "md":
    default:
      return "medium";
  }
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      fullWidth = false,
      color,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <MuiButton
        ref={ref as any}
        variant={mapVariant(variant)}
        size={mapSize(size)}
        color={color ?? "primary"}
        fullWidth={fullWidth}
        disabled={disabled || loading}
        sx={{ fontWeight: 600, borderRadius: 2.5 }}
        {...(props as any)}
        startIcon={
          loading ? <CircularProgress size={16} color="inherit" /> : undefined
        }
      >
        {children}
      </MuiButton>
    );
  }
);
Button.displayName = "Button";
