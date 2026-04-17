import React from "react";
import { TextField } from "@mui/material";
import type { TextFieldProps } from "@mui/material";

export interface InputProps
  extends Omit<TextFieldProps, "variant" | "size" | "fullWidth"> {
  fullWidth?: boolean;
  min?: number;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ fullWidth = true, type, min, ...props }, ref) => {
    return (
      <TextField
        inputRef={ref}
        fullWidth={fullWidth}
        size="small"
        type={type}
        variant="outlined"
        inputProps={min !== undefined ? { min } : undefined}
        {...(props as any)}
      />
    );
  }
);
Input.displayName = "Input";
