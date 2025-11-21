// src/ThemeProvider.js
import React from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";

// Define your custom theme
const theme = createTheme({
  palette: {
    mode: "light", // change to "dark" if needed
    primary: {
      main: "#1976d2", // blue
    },
    secondary: {
      main: "#9c27b0", // purple
    },
  },
});

export default function AppThemeProvider({ children }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
