import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
// import { ThemeProvider } from "./components/theme/ThemeProvider";
import { ThemeProvider as MuiThemeProvider, CssBaseline } from "@mui/material";
import theme from "./theme";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <MuiThemeProvider theme={theme}>
      <CssBaseline />
      {/*<ThemeProvider initial="light">*/}
        <App />
      {/*</ThemeProvider>*/}
    </MuiThemeProvider>
  </React.StrictMode>
);