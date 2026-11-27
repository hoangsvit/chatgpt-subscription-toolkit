import "@mantine/core/styles.css";
import "./styles.css";
import { ColorSchemeScript, MantineProvider } from "@mantine/core";
import React from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { theme } from "./theme";
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ColorSchemeScript defaultColorScheme="light" />
    <MantineProvider theme={theme} defaultColorScheme="light">
      <App />
    </MantineProvider>
  </React.StrictMode>,
);
