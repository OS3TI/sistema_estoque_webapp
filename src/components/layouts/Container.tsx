import React from "react";
import { Container as MuiContainer } from "@mui/material";

type ContainerTag = "div" | "main" | "section" | "article";

export interface ContainerProps extends React.HTMLAttributes<HTMLElement> {
  as?: ContainerTag;
  busy?: boolean;
}

export function Container({ as = "div", busy, ...props }: ContainerProps) {
  return (
    <MuiContainer
      component={as as any}
      maxWidth="lg"
      sx={{ py: 6, px: { xs: 2, sm: 3 } }}
      aria-busy={busy}
      {...(props as any)}
    />
  );
}
