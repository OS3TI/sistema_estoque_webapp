import React from "react";
import type { ReactNode } from "react";
import { Select as MuiSelect, MenuItem } from "@mui/material";
import type { SelectChangeEvent } from "@mui/material";

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  fullWidth?: boolean;
  children?: ReactNode;
}

function toMenuItems(children: ReactNode) {
  const items: React.ReactNode[] = [];
  React.Children.forEach(children, (child, index) => {
    if (React.isValidElement(child) && child.type === "option") {
      const value = (child.props as any).value;
      items.push(
        <MenuItem key={index} value={value}>
          {child.props.children}
        </MenuItem>
      );
    }
  });
  return items;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ fullWidth = true, children, onChange, name, value, disabled, required, ...rest }, ref) => {
    const handleChange = (e: SelectChangeEvent<unknown>) => {
      // Adapta o evento para parecer com HTMLSelectElement
      const target = e.target as unknown as HTMLSelectElement;
      (onChange as any)?.(e as unknown as React.ChangeEvent<HTMLSelectElement>);
      return target;
    };

    return (
      <MuiSelect
        fullWidth={fullWidth}
        size="small"
        variant="outlined"
        value={value as any}
        onChange={handleChange}
        disabled={disabled}
        required={required}
        name={name}
        displayEmpty
        inputProps={{ "aria-label": name }}
        // @ts-expect-error ref de tipos diferentes, não utilizada diretamente
        inputRef={ref}
        {...(rest as any)}
      >
        {toMenuItems(children)}
      </MuiSelect>
    );
  }
);
Select.displayName = "Select";
