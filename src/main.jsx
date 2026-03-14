import React from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Fake_Products from "./Fake_Products";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Fake_Products />
  </StrictMode>
);