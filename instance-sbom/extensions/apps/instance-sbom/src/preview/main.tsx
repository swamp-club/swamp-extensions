// Dev only: `bunx vite` then open /preview.html (add ?theme=dark for dark).

import { createRoot } from "react-dom/client";
import { createMockHost } from "@swamp-club/app-sdk";
import { SwampAppProvider } from "@swamp-club/app-sdk/react";
import { Toaster, TooltipProvider } from "@swamp-club/ui";
import { App } from "../App.tsx";
import { SAMPLE_MEMBERS, sampleQuery } from "./sample.ts";
import "../index.css";

const dark = new URLSearchParams(location.search).get("theme") === "dark";

/** The dashboard's dark tokens; light uses theme.css's defaults. */
const DARK_TOKENS: Record<string, string> = {
  "bg": "#0b0d12",
  "surface": "#141720",
  "surface-hover": "#1a1e2a",
  "surface-inset": "#0f1117",
  "text-1": "#e8eaf0",
  "text-2": "#9498a6",
  "text-3": "#838794",
  "border": "#1f2430",
  "border-strong": "#666971",
  "accent": "#34d399",
  "accent-hover": "#6ee7b7",
  "accent-subtle": "#0d2818",
  "on-accent": "#0b0d12",
  "success": "#34d399",
  "warning": "#fbbf24",
  "danger": "#f87171",
  "info": "#60a5fa",
};

const host = createMockHost({
  app: {
    name: "@swamp/instance-sbom",
    title: "Instance SBOM",
    capabilities: ["federation:read", "data:read"],
  },
  theme: dark
    ? { mode: "dark", tokens: DARK_TOKENS }
    : { mode: "light", tokens: {} },
  responses: {
    "federation.member.list": () => ({
      members: structuredClone(SAMPLE_MEMBERS),
    }),
    "data.query": (p: unknown) => sampleQuery(p),
    "server.version": { version: "20261218.014708.0", gitSha: "c66f0828" },
  },
});

createRoot(document.getElementById("root")!).render(
  // no StrictMode: the mock host sends its init once, and StrictMode's second
  // mount would wait for it forever
  <SwampAppProvider
    port={host.port}
    fallback={<p className="p-6 text-muted-foreground">Connecting…</p>}
  >
    <TooltipProvider>
      <App />
      <Toaster />
    </TooltipProvider>
  </SwampAppProvider>,
);
