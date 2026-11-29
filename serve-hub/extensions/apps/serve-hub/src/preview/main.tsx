// Dev only: `bunx vite` then open /preview.html (add ?theme=dark for dark).

import { createRoot } from "react-dom/client";
import { createMockHost } from "@swamp-club/app-sdk";
import { useEffect } from "react";
import { SwampAppProvider, useSwamp } from "@swamp-club/app-sdk/react";
import { Toaster, TooltipProvider } from "@swamp-club/ui";
import { App } from "../App.tsx";
import { HUB_VERSION } from "../fixtures.ts";
import { MEMBER_DATA_NAME, MEMBER_TYPE } from "../data/source.ts";
import { bigFleet, SAMPLE_FLEET, sampleVersions } from "./sample.ts";
import "../index.css";

const dark = new URLSearchParams(location.search).get("theme") === "dark";

/** The dashboard's dark tokens (packages/dashboard/src/styles.css); light uses theme.css's defaults. */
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
  "running": "#a78bfa",
  "cancelled": "#9ca3af",
  "chart-grid": "#1f2430",
  "chart-label": "#838794",
};

const params = new URLSearchParams(location.search);

// failure modes to try by hand: ?skew=120 (this browser's clock is fast),
// ?storm=1 (changes outrun replies), ?flaky=1 (server.version fails after the
// first answer), ?revoke=1 (access is withdrawn after the first answer)
const skewMs = Number(params.get("skew") ?? 0) * 1_000;
const storm = params.has("storm");
if (skewMs !== 0) {
  const real = Date.now.bind(Date);
  Date.now = () => real() + skewMs;
}
const started = performance.now();
const later = () => performance.now() - started > 4_000;
const many = Number(params.get("members") ?? 0);
const FLEET = many > 0 ? bigFleet(many) : SAMPLE_FLEET;

/** ?view=table and ?member=<name> open the preview there, for screenshots. */
function StartAt() {
  const { navigate } = useSwamp();
  useEffect(() => {
    const view = params.get("view") === "table" ? "/table" : "";
    const member = params.get("member");
    const path = `${view}${
      member ? `/member/${encodeURIComponent(member)}` : ""
    }`;
    if (path !== "") navigate(path);
  }, [navigate]);
  return null;
}

const host = createMockHost({
  app: {
    name: "@swamp/serve-hub",
    title: "Serve hub",
    capabilities: ["federation:read", "data:read"],
  },
  theme: dark
    ? { mode: "dark", tokens: DARK_TOKENS }
    : { mode: "light", tokens: {} },
  // a live change feed that says a member record changed every ~5 s, so the
  // preview refetches (and pulses) without waiting for the 30 s poll
  streams: {
    "data.subscribe": () => ({
      async *[Symbol.asyncIterator]() {
        let cursor = 0;
        for (;;) {
          await new Promise((r) => setTimeout(r, storm ? 100 : 5_000));
          cursor++;
          yield {
            kind: "changes",
            changes: [{
              cursor,
              at: new Date().toISOString(),
              behavior: "edge-eu",
              type: MEMBER_TYPE,
              name: MEMBER_DATA_NAME,
              change: "saved",
            }],
            cursor,
            head: cursor,
          };
        }
      },
    }),
  },
  responses: {
    // each poll, some online members have checked in since the last
    "federation.member.list": () => {
      for (const m of FLEET) {
        if (m.status === "online" && Math.random() < 0.6) {
          const at = new Date().toISOString();
          m.live = {
            lastSeenAt: at,
            instances: m.live.instances.map((i, n) =>
              n === 0 ? { ...i, lastSeenAt: at } : i
            ),
          };
        }
      }
      // a fresh copy, as a reply over the wire always is
      return { members: structuredClone(FLEET) };
    },
    "federation.member.get": (p: unknown) => ({
      member: FLEET.find((m) => m.name === (p as { name: string }).name),
    }),
    "server.version": { version: HUB_VERSION, gitSha: "88d06532" },
    "data.versions": (p: unknown) => {
      const name = (p as { modelIdOrName: string }).modelIdOrName;
      const versions = sampleVersions(name, FLEET);
      return {
        data: {
          dataName: MEMBER_DATA_NAME,
          modelId: name,
          modelName: name,
          modelType: MEMBER_TYPE,
          versions: versions.map((v, i) => ({
            version: v.version,
            createdAt: v.createdAt,
            isLatest: i === versions.length - 1,
          })),
          total: versions.length,
        },
      };
    },
    "data.get": (p: unknown) => {
      const { modelIdOrName, version } = p as {
        modelIdOrName: string;
        version: number;
      };
      const v = sampleVersions(modelIdOrName, FLEET).find((x) =>
        x.version === version
      );
      return {
        data: { content: JSON.stringify(v?.content), contentEncoding: "utf-8" },
      };
    },
  },
});

// the mock host only answers successes at once, so the failure modes sit between
// it and the app
const post = host.port.postMessage.bind(host.port);
/** Every request the app has sent, for checking what it sends while hidden. */
const sent: string[] = [];
Object.assign(globalThis, {
  preview: {
    sent,
    show: (visible: boolean) =>
      host.port.onmessage?.({ data: { kind: "visibility", visible } }),
    connect: (connected: boolean) =>
      host.port.onmessage?.({ data: { kind: "connection", connected } }),
    /** The last member goes offline, which adds a ring. */
    fail: () => Object.assign(FLEET[FLEET.length - 1], { status: "offline" }),
  },
});
host.port.postMessage = (message: unknown) => {
  const asked = (message as { frame?: { type?: string } }).frame?.type;
  if (asked !== undefined) sent.push(asked);
  const frame = (message as { frame?: { type?: string; id?: string } }).frame;
  const fail = (code: string) =>
    host.port.onmessage?.({
      data: {
        kind: "frame",
        frame: { type: "error", id: frame?.id, error: { code, message: code } },
      },
    });
  if (params.has("flaky") && frame?.type === "server.version" && later()) {
    return fail("internal_error");
  }
  if (
    params.has("revoke") && frame?.type === "federation.member.list" && later()
  ) return fail("unauthorized");
  const wanted = (frame as { payload?: { name?: string } } | undefined)?.payload
    ?.name;
  if (
    frame?.type === "federation.member.get" &&
    !FLEET.some((m) => m.name === wanted)
  ) return fail("not_found");
  if (storm && frame?.type === "federation.member.list") {
    setTimeout(() => post(message), 400);
    return;
  }
  post(message);
};

createRoot(document.getElementById("root")!).render(
  // no StrictMode: the mock host sends its init once, and StrictMode's second
  // mount would wait for it forever
  <SwampAppProvider
    port={host.port}
    fallback={<p className="p-6 text-muted-foreground">Connecting…</p>}
  >
    <TooltipProvider>
      <StartAt />
      <App />
      <Toaster />
    </TooltipProvider>
  </SwampAppProvider>,
);
