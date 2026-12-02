import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fieldnotes/ui/styles.css";
import { App } from "./App";
import { AdminAuthProvider } from "./auth/AdminAuthContext";
import { buildId } from "./pendo-build";

// Boot the Pendo agent once, anonymously. The visitor is identified after sign-in.
pendo.initialize({ buildId, visitor: { id: "" } });

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root element");

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <AdminAuthProvider>
        <App />
      </AdminAuthProvider>
    </BrowserRouter>
  </StrictMode>
);
