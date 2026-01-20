import React from "react";
import { createRoot } from "react-dom/client";
import RootComponent from "./root.component";

const container = document.getElementById("root");
const root = createRoot(container);

root.render(
  <React.StrictMode>
    <RootComponent />
  </React.StrictMode>
);
