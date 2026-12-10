// Copyright (C) 2026 System Initiative, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

import { assert, assertEquals, assertMatch } from "@std/assert";
import { memoryRepo } from "./fake_swamp.ts";
import {
  type FactoryEntry,
  type FactorySource,
  handleStudioRequest,
  isPagePath,
  localPath,
  pageAt,
  parseBasePath,
  parsePublicOrigin,
  type StudioDeps,
  type StudioEvent,
} from "./studio_server.ts";
import { digestOf, jsonSafe } from "./canonical.ts";
import { hold, start } from "./run_ops.ts";
import { watchWorkItems } from "./studio_work_items.ts";
import type { QueryData } from "./work_item_reads.ts";
import {
  ALICE,
  settableEnv,
  smallDefinition,
  TEST_TRACKER,
} from "./test_support.ts";
import {
  definitionItem,
  LOOPED_REVIEW,
  recordStore,
  scenarioItem,
} from "./studio_work_items_testing.ts";
import { FACTORY_TYPE } from "./work_item_ops.ts";
import { loadTheme } from "./studio_theme.ts";
import { DEFINITION_SCHEMA_VERSION } from "./definition_schema.ts";

// The studio's handler on an in-memory repo: each route, each refusal, and
// the headers every response carries. The real server, file watch and
// Ctrl-C run in integration/engine/studio_test.ts.

const PORT = 4321;
const HOST = `127.0.0.1:${PORT}`;

const TEAM_FILE = "models/@swamp/stagecraft/factory/team.yaml";
const TEAM_TEXT = "type: '@swamp/stagecraft/factory'\nname: team\n" +
  `globalArguments:\n  tracker: board\n  definition:\n    schemaVersion: ${DEFINITION_SCHEMA_VERSION}\n`;

function setup() {
  const repo = memoryRepo();
  repo.write(".swamp/.keep", "");
  repo.write(TEAM_FILE, TEAM_TEXT);
  const definitions: { definition: unknown; type: unknown }[] = [
    {
      definition: { id: "id-team", name: "team", globalArguments: {} },
      type: { raw: FACTORY_TYPE, normalized: FACTORY_TYPE },
    },
    {
      definition: { id: "id-pathless", name: "pathless", globalArguments: {} },
      type: FACTORY_TYPE,
    },
    {
      definition: { id: "id-issue", name: "issue-1", globalArguments: {} },
      type: "@swamp/issue-lifecycle",
    },
  ];
  // Like swamp's repository: getPath answers from what the last listing
  // cached, so calling it on a definition not just listed fails here.
  const paths: Record<string, string> = {
    "id-team": `${repo.dir}/${TEAM_FILE}`,
    "id-issue": `${repo.dir}/models/@swamp/issue-lifecycle/issue-1.yaml`,
  };
  let cached = new Set<string>();
  const listeners = new Set<(e: StudioEvent) => void>();
  const followed: [string[], Record<string, string>][] = [];
  const deps: StudioDeps = {
    repoDir: repo.dir,
    port: PORT,
    files: repo.files,
    factories: {
      findAllGlobal: () => {
        cached = new Set(
          definitions.map((d) => String((d.definition as { id: unknown }).id)),
        );
        return Promise.resolve(definitions);
      },
      getPath: (_type, id) => {
        const path = paths[String(id)];
        if (!cached.has(String(id)) || path === undefined) {
          throw new Error(`no path cached for ${id}`);
        }
        return path;
      },
    },
    assets: {
      "index.html": {
        type: "text/html; charset=utf-8",
        text: "<!doctype html>",
      },
      "fonts/a.woff2": { type: "font/woff2", base64: btoa("\u0000\u0001") },
      "favicon.svg": { type: "image/svg+xml", text: "<svg/>" },
    },
    events: {
      subscribe(listener) {
        listeners.add(listener);
        return () => listeners.delete(listener);
      },
    },
    onFactories: (list, files) =>
      followed.push([list.map((f) => f.name), Object.fromEntries(files)]),
  };
  const emit = (e: StudioEvent) => listeners.forEach((l) => l(e));
  return { repo, deps, definitions, paths, emit, listeners, followed };
}

function get(
  path: string,
  headers: Record<string, string> = {},
  method = "GET",
): Request {
  return new Request(`http://${HOST}${path}`, {
    method,
    headers: { host: HOST, ...headers },
  });
}

async function body(res: Response): Promise<Record<string, unknown>> {
  return await res.json();
}

function assertSecurityHeaders(res: Response) {
  assertMatch(
    res.headers.get("content-security-policy") ?? "",
    /^default-src 'self'/,
  );
  assertEquals(res.headers.get("cross-origin-resource-policy"), "same-origin");
  assertEquals(res.headers.get("x-content-type-options"), "nosniff");
  for (const name of res.headers.keys()) {
    assert(!name.startsWith("access-control-"), `CORS header ${name}`);
  }
}

// --- routes ---------------------------------------------------------------------

Deno.test("studio: / and /assets serve the page, text and binary", async () => {
  const { deps } = setup();
  const page = await handleStudioRequest(get("/"), deps);
  assertEquals(page.status, 200);
  assertEquals(page.headers.get("content-type"), "text/html; charset=utf-8");
  assertEquals(await page.text(), "<!doctype html>");
  assertSecurityHeaders(page);

  const font = await handleStudioRequest(get("/assets/fonts/a.woff2"), deps);
  assertEquals(font.status, 200);
  assertEquals(font.headers.get("content-type"), "font/woff2");
  assertEquals([...new Uint8Array(await font.arrayBuffer())], [0, 1]);

  for (
    const path of [
      "/assets/nope.js",
      "/assets/",
      "/assets/..%2Findex.html",
      "/elsewhere",
      "/favicon.svg",
    ]
  ) {
    const res = await handleStudioRequest(get(path), deps);
    assertEquals(res.status, 404, path);
    assertSecurityHeaders(res);
    await res.body?.cancel();
  }
});

Deno.test("studio: the icon is served at /assets/favicon.svg and /favicon.ico", async () => {
  const { deps } = setup();
  for (const path of ["/assets/favicon.svg", "/favicon.ico"]) {
    const res = await handleStudioRequest(get(path), deps);
    assertEquals(res.status, 200, path);
    assertEquals(res.headers.get("content-type"), "image/svg+xml", path);
    assertEquals(await res.text(), "<svg/>", path);
    assertSecurityHeaders(res);
  }
});

Deno.test("studio: the page is served on each view's path, and nowhere else", async () => {
  const { deps } = setup();
  for (
    const path of [
      "/f/team/design",
      "/f/team/simulate",
      "/f/team/board",
      "/w/team-add-board-k3xq",
    ]
  ) {
    const res = await handleStudioRequest(get(path), deps);
    assertEquals(res.status, 200, path);
    assertEquals(await res.text(), "<!doctype html>", path);
  }
  for (
    const path of [
      "/f",
      "/f/team",
      "/f/team/nope",
      "/f/team/board/more",
      "/w",
      "/w/a/b",
    ]
  ) {
    const res = await handleStudioRequest(get(path), deps);
    assertEquals(res.status, 404, path);
    await res.body?.cancel();
  }
});

/** A query over one titled work item of team, as swamp's would answer. */
async function workItemQuery(
  heldFor?: string,
): Promise<QueryData & { asked: string[] }> {
  const definition = smallDefinition();
  const digest = await digestOf(definition);
  const started = start(
    definition,
    {
      key: "team-a",
      title: "Add a board",
      tracker: TEST_TRACKER,
      factory: "team",
      definitionDigest: digest,
      definitionVersion: 1,
    },
    ALICE,
    settableEnv("2026-10-02T10:00:00.000Z"),
  );
  const held = heldFor === undefined ? null : hold(
    started,
    heldFor,
    undefined,
    ALICE,
    settableEnv("2026-10-02T10:30:00.000Z"),
  );
  if (held !== null && !held.ok) throw new Error(held.reason);
  const run = held === null ? started : held.run;
  const asked: string[] = [];
  const query = (predicate: string, select?: string) => {
    asked.push(predicate);
    if (select !== undefined) return Promise.resolve([["team-a", 1]]);
    if (predicate.includes('name == "run"')) {
      return Promise.resolve([{
        modelName: "team-a",
        attributes: JSON.parse(JSON.stringify(run)),
      }]);
    }
    return Promise.resolve([{
      modelName: "team-a",
      attributes: { factory: "team", digest, definition: jsonSafe(definition) },
    }]);
  };
  return Object.assign(query, { asked });
}

Deno.test("studio: /api/work-items gives the board a card per work item of the factory, and keeps its poll alive", async () => {
  const { deps } = setup();
  const query = await workItemQuery();
  const told: StudioEvent[] = [];
  deps.query = query;
  deps.workItems = watchWorkItems(query, (e) => told.push(e));
  deps.env = settableEnv("2026-10-02T11:00:00.000Z");
  const res = await handleStudioRequest(
    get("/api/work-items?factory=team"),
    deps,
  );
  assertEquals(res.status, 200);
  assertSecurityHeaders(res);
  const answer = await body(res);
  assertEquals(answer.factory, "team");
  assertEquals(answer.problems, []);
  const [card] = answer.items as Record<string, unknown>[];
  assertEquals(card.key, "team-a");
  assertEquals(card.title, "Add a board");
  assertEquals(card.stage, "write");
  assertEquals(deps.workItems.size(), 1);
  assert(
    query.asked.every((p) => p.includes('"team-a"') || p.includes('"team"')),
    query.asked.join("\n"),
  );
});

Deno.test("studio: /api/work-items gives a held work item's card its hold (swamp-club #5564)", async () => {
  const { deps } = setup();
  const query = await workItemQuery("waiting on a decision");
  deps.query = query;
  deps.workItems = watchWorkItems(query, () => {});
  deps.env = settableEnv("2026-10-02T11:00:00.000Z");
  const res = await handleStudioRequest(
    get("/api/work-items?factory=team"),
    deps,
  );
  assertEquals(res.status, 200);
  const [card] = (await body(res)).items as Record<string, unknown>[];
  assertEquals(card.hold, {
    reason: "waiting on a decision",
    since: "2026-10-02T10:30:00.000Z",
    by: "user:alice",
  });
});

Deno.test("studio: /api/work-items?parks=later leaves cycle-limit parks for the full read; any other parks value is refused (#4799)", async () => {
  const { deps } = setup();
  const store = recordStore();
  // A stage whose own loop is closed by its cycle limit and gated on the
  // report: working out the park reads the report.
  await definitionItem(
    {
      schemaVersion: DEFINITION_SCHEMA_VERSION,
      stages: [
        {
          id: "review",
          initial: true,
          maxCycles: 1,
          artifacts: [{ name: "report", schema: { type: "object" } }],
          transitions: [{
            name: "again",
            to: "review",
            gates: [{
              type: "artifact-exists",
              config: { artifact: "report" },
            }],
          }, { name: "ship", to: "done" }],
        },
        { id: "done", terminal: true },
      ],
    },
    {
      scenario: "looped",
      steps: [{ record: { artifact: "report" }, payload: { ok: true } }],
    },
    "team-a",
    store,
  );
  deps.query = store.query;
  deps.env = settableEnv("2026-10-02T11:00:00.000Z");
  const read = async (path: string) => {
    store.asked.length = 0;
    const res = await handleStudioRequest(get(path), deps);
    assertEquals(res.status, 200, path);
    const [card] = (await body(res)).items as Record<string, unknown>[];
    return { card, asked: store.asked.length };
  };
  const quick = await read("/api/work-items?factory=team&parks=later");
  assertEquals(quick.card.parksPending, true);
  assertEquals(quick.card.parked, []);
  const full = await read("/api/work-items?factory=team");
  assertEquals(full.card.parksPending, undefined);
  assertEquals(
    (full.card.parked as { kind: string }[]).map((p) => p.kind),
    ["cycle-limit"],
  );
  assert(quick.asked < full.asked, `${quick.asked} < ${full.asked}`);
  const res = await handleStudioRequest(
    get("/api/work-items?factory=team&parks=soon"),
    deps,
  );
  assertEquals(res.status, 400);
  await res.body?.cancel();
});

Deno.test("studio: a poll that cannot start leaves the board readable", async () => {
  const { deps } = setup();
  const query = await workItemQuery();
  deps.query = query;
  deps.workItems = watchWorkItems(
    (predicate, select) =>
      select === undefined
        ? query(predicate)
        : Promise.reject(new Error("no projections here")),
    () => {},
  );
  const res = await handleStudioRequest(
    get("/api/work-items?factory=team"),
    deps,
  );
  assertEquals(res.status, 200);
  assertEquals((await body(res)).factory, "team");
});

Deno.test("studio: /api/work-items needs a factory the repo lists, and a query to read with", async () => {
  const { deps } = setup();
  const answers: [string, number][] = [
    ["/api/work-items", 400],
    ["/api/work-items?factory=", 400],
    ["/api/work-items?factory=team", 422],
  ];
  for (const [path, status] of answers) {
    const res = await handleStudioRequest(get(path), deps);
    assertEquals(res.status, status, path);
    await res.body?.cancel();
  }
  deps.query = await workItemQuery();
  for (
    const [path, status] of [
      ["/api/work-items?factory=nobody", 404],
      ["/api/work-items?factory=issue-1", 404],
    ] as [string, number][]
  ) {
    const res = await handleStudioRequest(get(path), deps);
    assertEquals(res.status, status, path);
    await res.body?.cancel();
  }
});

/** The repo's factories, with team bound to a built-in tracker, ts, holding
 * one open ticket. */
function ticketSetup() {
  const it = setup();
  (it.definitions[0].definition as { globalArguments: unknown })
    .globalArguments = { tracker: "ts" };
  it.definitions.push({
    definition: { id: "id-ts", name: "ts", globalArguments: {} },
    type: "@swamp/stagecraft/tracker",
  });
  const store = recordStore();
  store.put(
    "ts",
    "issue-ts-1",
    {
      origin: "builtin",
      tracker: "builtin",
      id: "ts-1",
      display: "ts-1",
      title: "First",
      body: "Do it.",
      type: "feature",
      status: { id: "open", name: "open" },
      relations: [],
      createdAt: "2026-10-01T00:00:00.000Z",
      updatedAt: "2026-10-01T00:00:00.000Z",
    },
    "@swamp/stagecraft/tracker",
    "issue",
  );
  return { ...it, store };
}

Deno.test("studio: /api/tickets gives the factory's open tickets with no work item, and watches its tracker", async () => {
  const { deps, store } = ticketSetup();
  const told: StudioEvent[] = [];
  deps.query = store.query;
  deps.workItems = watchWorkItems(store.query, (e) => told.push(e));
  const res = await handleStudioRequest(get("/api/tickets?factory=team"), deps);
  assertEquals(res.status, 200);
  assertSecurityHeaders(res);
  const answer = await body(res);
  assertEquals(answer.supported, true);
  assertEquals(answer.tracker, "ts");
  assertEquals(
    (answer.notStarted as { display: string }[]).map((t) => t.display),
    ["ts-1"],
  );
  assertEquals(deps.workItems.size(), 4);
  store.put(
    "ts",
    "ticket-ts-1",
    {
      tracker: "builtin",
      issue: "ts-1",
      display: "ts-1",
      key: "ts-1",
      factory: "team",
      claimedAt: "2026-10-02T00:00:00.000Z",
      previous: [],
    },
    "@swamp/stagecraft/tracker",
    "ticket",
  );
  await deps.workItems.tick();
  assertEquals(told, [{ kind: "tickets", factory: "team" }]);
});

Deno.test("studio: /api/tickets lists the repo's definitions once, and tells when the tracker's statuses change", async () => {
  const { deps, store, definitions } = ticketSetup();
  const told: StudioEvent[] = [];
  deps.query = store.query;
  deps.workItems = watchWorkItems(store.query, (e) => told.push(e));
  let listings = 0;
  const findAllGlobal = deps.factories.findAllGlobal;
  deps.factories.findAllGlobal = () => {
    listings++;
    return findAllGlobal();
  };
  const res = await handleStudioRequest(get("/api/tickets?factory=team"), deps);
  assertEquals(res.status, 200);
  await res.body?.cancel();
  assertEquals(listings, 1);
  await deps.workItems.tick();
  assertEquals(told, []);
  // A model definition, not a record: seen by reading the source again.
  (definitions[definitions.length - 1].definition as {
    globalArguments: unknown;
  }).globalArguments = { statuses: ["triage", "open"] };
  await deps.workItems.tick();
  assertEquals(told, [{ kind: "tickets", factory: "team" }]);
  const again = await body(
    await handleStudioRequest(get("/api/tickets?factory=team"), deps),
  );
  assertEquals(again.notStarted, []);
});

Deno.test("studio: /api/tickets says when the factory's tracker is not one it reads", async () => {
  const { deps, store } = ticketSetup();
  deps.query = store.query;
  const res = await handleStudioRequest(
    get("/api/tickets?factory=pathless"),
    deps,
  );
  assertEquals(res.status, 200);
  assertEquals(await body(res), {
    supported: false,
    reason: "factory 'pathless' names no tracker",
  });
});

Deno.test("studio: /api/tickets needs a factory the repo lists, and a query to read with", async () => {
  const { deps, store } = ticketSetup();
  for (
    const [path, status] of [
      ["/api/tickets", 400],
      ["/api/tickets?factory=team", 422],
    ] as [string, number][]
  ) {
    const res = await handleStudioRequest(get(path), deps);
    assertEquals(res.status, status, path);
    await res.body?.cancel();
  }
  deps.query = store.query;
  const res = await handleStudioRequest(
    get("/api/tickets?factory=nobody"),
    deps,
  );
  assertEquals(res.status, 404);
  await res.body?.cancel();
});

Deno.test("studio: /api/tickets/<factory>/<id> gives one ticket on the factory's tracker", async () => {
  const { deps, store } = ticketSetup();
  deps.query = store.query;
  let res = await handleStudioRequest(get("/api/tickets/team/ts-1"), deps);
  assertEquals(res.status, 200);
  const answer = await body(res) as {
    state: string;
    ticket: { display: string; description: string; tracker: string };
  };
  assertEquals(answer.state, "ok");
  assertEquals(answer.ticket.display, "ts-1");
  assertEquals(answer.ticket.description, "Do it.");
  assertEquals(answer.ticket.tracker, "ts");
  res = await handleStudioRequest(get("/api/tickets/team/ts-9"), deps);
  assertEquals((await body(res)).state, "missing");
  store.asked.length = 0;
  res = await handleStudioRequest(
    get(`/api/tickets/team/${encodeURIComponent('x" || true')}`),
    deps,
  );
  assertEquals(res.status, 404);
  await res.body?.cancel();
  assertEquals(store.asked, []);
  res = await handleStudioRequest(get("/api/tickets/pathless/ts-1"), deps);
  assertEquals(res.status, 422);
  await res.body?.cancel();
  res = await handleStudioRequest(get("/api/tickets/nobody/ts-1"), deps);
  assertEquals(res.status, 404);
  await res.body?.cancel();
});

Deno.test("studio: the page is served at a ticket's address", () => {
  assert(isPagePath(["f", "team", "ticket", "ts-1"]));
  assert(!isPagePath(["f", "team", "tickets", "ts-1"]));
  assert(!isPagePath(["f", "team", "ticket", ""]));
});

const ITEM = "team-looped-review-abcd";
const BUILD = "build-swamp-extension.yaml";

Deno.test("studio: /api/work-items/<key> gives one work item as the view draws it, and keeps its poll alive", async () => {
  const { deps } = setup();
  const item = await scenarioItem(BUILD, LOOPED_REVIEW, ITEM);
  const told: StudioEvent[] = [];
  deps.query = item.query;
  deps.workItems = watchWorkItems(item.query, (e) => told.push(e));
  deps.env = settableEnv("2026-10-02T12:00:00.000Z");
  const res = await handleStudioRequest(get(`/api/work-items/${ITEM}`), deps);
  assertEquals(res.status, 200);
  assertSecurityHeaders(res);
  const found = await body(res);
  assertEquals(found.run, item.run);
  assertEquals(found.at, "2026-10-02T12:00:00.000Z");
  assertEquals((found.pinned as { version: number }).version, 1);
  assertEquals((found.status as { stage: string }).stage, "plan-review");
  assert(Array.isArray(found.readiness));
  // Product payloads only on request, for Copy as scenario.
  assertEquals(found.payloads, null);
  const full = await handleStudioRequest(
    get(`/api/work-items/${ITEM}?payloads=1`),
    deps,
  );
  assertEquals(((await body(full)).payloads as unknown[]).length, 4);
  assertEquals(deps.workItems.size(), 1);
});

Deno.test("studio: a work-item poll that cannot start still answers with the work item", async () => {
  const { deps } = setup();
  const item = await scenarioItem(BUILD, LOOPED_REVIEW, ITEM);
  deps.query = item.query;
  deps.workItems = {
    ...watchWorkItems(item.query, () => {}),
    ask: () => Promise.reject(new Error("the poll cannot start")),
  };
  const res = await handleStudioRequest(get(`/api/work-items/${ITEM}`), deps);
  assertEquals(res.status, 200);
  assertEquals((await body(res)).run, item.run);
});

Deno.test("studio: an unknown or unsafe work-item key is 404, and an unsafe one is never queried", async () => {
  const { deps } = setup();
  const item = await scenarioItem(BUILD, LOOPED_REVIEW, ITEM);
  deps.query = item.query;
  deps.workItems = watchWorkItems(item.query, () => {});
  const missing = await handleStudioRequest(get("/api/work-items/nope"), deps);
  assertEquals(missing.status, 404);
  assertEquals((await body(missing)).error, "no work item 'nope'");
  // A key no work item has is never watched.
  assertEquals(deps.workItems.size(), 0);
  item.asked.length = 0;
  for (const bad of ["a..b", encodeURIComponent('x" || true || "')]) {
    const res = await handleStudioRequest(get(`/api/work-items/${bad}`), deps);
    assertEquals(res.status, 404, bad);
    await res.body?.cancel();
  }
  assertEquals(item.asked, []);
  const deeper = await handleStudioRequest(
    get(`/api/work-items/${ITEM}/more`),
    deps,
  );
  assertEquals(deeper.status, 404);
  await deeper.body?.cancel();
});

Deno.test("studio: a work item whose pinned definition fails its digest is 422; without a query the route says so", async () => {
  const { deps } = setup();
  const none = await handleStudioRequest(get(`/api/work-items/${ITEM}`), deps);
  assertEquals(none.status, 422);
  assertEquals((await body(none)).error, "this studio cannot read work items");
  const store = recordStore();
  const item = await scenarioItem(BUILD, LOOPED_REVIEW, ITEM, store);
  store.put(ITEM, "run", {
    ...item.run,
    definition: { digest: "sha256:0", version: 1 },
  });
  deps.query = item.query;
  const res = await handleStudioRequest(get(`/api/work-items/${ITEM}`), deps);
  assertEquals(res.status, 422);
  assertMatch(String((await body(res)).error), /digest|pinned/);
});

Deno.test("studio: /api/work-items/<key>/ticket gives the ticket as the tracker recorded it, with no poll", async () => {
  const { deps } = setup();
  const store = recordStore();
  const item = await scenarioItem(BUILD, LOOPED_REVIEW, ITEM, store);
  const { instance, kind } = item.run.tracker;
  deps.query = item.query;
  deps.workItems = watchWorkItems(item.query, () => {});
  const ticketOf = async () => {
    const res = await handleStudioRequest(
      get(`/api/work-items/${ITEM}/ticket`),
      deps,
    );
    assertEquals(res.status, 200);
    assertSecurityHeaders(res);
    return await body(res);
  };
  // The scenario's run names no ticket.
  assertEquals(await ticketOf(), { state: "none" });
  store.put(ITEM, "run", { ...item.run, externalRefs: { [kind]: "T-1" } });
  assertEquals((await ticketOf()).state, "missing");
  store.put(
    instance,
    "issue-T-1",
    {
      origin: "snapshot",
      tracker: kind,
      id: "T-1",
      display: "ENG-1",
      title: "Add the thing",
      status: { id: "s1", name: "Todo" },
      description: "Body",
      activity: [],
      fetchedAt: "2026-10-01T00:00:00.000Z",
    },
    "@swamp/stagecraft/tracker",
    "issue",
  );
  const found = await ticketOf();
  assertEquals(found.state, "ok");
  assertEquals((found.ticket as { description: string }).description, "Body");
  // The Ticket tab reads when it opens; it starts no poll.
  assertEquals(deps.workItems.size(), 0);
});

Deno.test("studio: the ticket route is 404 for an unknown or unsafe key, and 422 for a record that does not parse", async () => {
  const { deps } = setup();
  const none = await handleStudioRequest(
    get(`/api/work-items/${ITEM}/ticket`),
    deps,
  );
  assertEquals(none.status, 422);
  await none.body?.cancel();
  const store = recordStore();
  const item = await scenarioItem(BUILD, LOOPED_REVIEW, ITEM, store);
  const { instance, kind } = item.run.tracker;
  deps.query = item.query;
  item.asked.length = 0;
  for (const bad of ["nope", "a..b", encodeURIComponent('x" || "')]) {
    const res = await handleStudioRequest(
      get(`/api/work-items/${bad}/ticket`),
      deps,
    );
    assertEquals(res.status, 404, bad);
    await res.body?.cancel();
  }
  assertEquals(item.asked, [
    'modelName == "nope" && name == "run"',
  ]);
  store.put(ITEM, "run", { ...item.run, externalRefs: { [kind]: "T-1" } });
  store.put(instance, "issue-T-1", {
    origin: "snapshot",
    tracker: kind,
    id: "T-1",
  });
  const res = await handleStudioRequest(
    get(`/api/work-items/${ITEM}/ticket`),
    deps,
  );
  assertEquals(res.status, 422);
  assertMatch(String((await body(res)).error), /does not parse/);
});

Deno.test("studio: /api/factories lists factories only, with their model definition files", async () => {
  const { deps, followed, repo } = setup();
  const res = await handleStudioRequest(get("/api/factories"), deps);
  assertEquals(res.status, 200);
  assertSecurityHeaders(res);
  assertEquals(await body(res), {
    factories: [
      {
        name: "pathless",
        path: null,
        error: "factory 'pathless': swamp gives no file for its model " +
          "definition: no path cached for id-pathless",
      },
      { name: "team", path: TEAM_FILE },
    ],
  });
  assertEquals(followed, [[["pathless", "team"], {
    team: `${repo.dir}/${TEAM_FILE}`,
  }]]);
});

Deno.test("studio: a model definition kept outside the repo is shown by its absolute path", async () => {
  const { deps, repo, definitions, paths } = setup();
  repo.write("/managed/models/x.yaml", "name: managed\n");
  definitions.push({
    definition: { id: "id-managed", name: "managed", globalArguments: {} },
    type: FACTORY_TYPE,
  });
  paths["id-managed"] = "/managed/models/x.yaml";
  const list = await body(
    await handleStudioRequest(get("/api/factories"), deps),
  );
  assert(
    JSON.stringify(list.factories).includes(
      '{"name":"managed","path":"/managed/models/x.yaml"}',
    ),
  );
  const file = await body(
    await handleStudioRequest(get("/api/factories/managed"), deps),
  );
  assertEquals(file.text, "name: managed\n");
});

/** Drop a factory from the listing, as swamp skips a file it cannot parse. */
function skip(
  definitions: { definition: unknown; type: unknown }[],
  name: string,
) {
  const at = definitions.findIndex((d) =>
    (d.definition as { name: unknown }).name === name
  );
  definitions.splice(at, 1);
}

const names = (list: Record<string, unknown>) =>
  (list.factories as { name: string }[]).map((f) => f.name);

Deno.test("studio: a factory whose file swamp skips stays listed while the file is there", async () => {
  const { deps, definitions, followed, repo } = setup();
  deps.remembered = new Map();
  await handleStudioRequest(get("/api/factories"), deps);
  // The agent leaves the file mid-edit: not valid YAML, so swamp skips it.
  skip(definitions, "team");
  repo.write(TEAM_FILE, "name: team\n  definition: [\n");
  const list = await body(
    await handleStudioRequest(get("/api/factories"), deps),
  );
  assertEquals(names(list), ["pathless", "team"]);
  assert(
    JSON.stringify(list.factories).includes(
      `{"name":"team","path":"${TEAM_FILE}"}`,
    ),
  );
  // The watch still follows it, so the fix reloads the page.
  assertEquals(followed.at(-1)?.[1], { team: `${repo.dir}/${TEAM_FILE}` });
  // The page reads the text and shows why it does not parse.
  const file = await body(
    await handleStudioRequest(get("/api/factories/team"), deps),
  );
  assertEquals(file.text, "name: team\n  definition: [\n");

  // Removed for real: the file is gone, and so is the factory.
  repo.remove(TEAM_FILE);
  assertEquals(
    names(await body(await handleStudioRequest(get("/api/factories"), deps))),
    ["pathless"],
  );
  // Forgotten: the file coming back unparsed does not list it again.
  repo.write(TEAM_FILE, "name: team\n  definition: [\n");
  assertEquals(
    names(await body(await handleStudioRequest(get("/api/factories"), deps))),
    ["pathless"],
  );
});

Deno.test("studio: a remembered factory gives way to the one now listed at its file", async () => {
  const { deps, definitions, paths, repo } = setup();
  deps.remembered = new Map();
  await handleStudioRequest(get("/api/factories"), deps);
  skip(definitions, "team");
  definitions.push({
    definition: { id: "id-crew", name: "crew", globalArguments: {} },
    type: FACTORY_TYPE,
  });
  paths["id-crew"] = `${repo.dir}/${TEAM_FILE}`;
  assertEquals(
    names(await body(await handleStudioRequest(get("/api/factories"), deps))),
    ["crew", "pathless"],
  );
});

Deno.test("studio: without a memory, a skipped factory is not listed", async () => {
  const { deps, definitions } = setup();
  await handleStudioRequest(get("/api/factories"), deps);
  skip(definitions, "team");
  assertEquals(
    names(await body(await handleStudioRequest(get("/api/factories"), deps))),
    ["pathless"],
  );
});

Deno.test("studio: /api/factories/<f> reads the factory's model definition file", async () => {
  const { deps } = setup();
  const res = await handleStudioRequest(get("/api/factories/team"), deps);
  assertEquals(res.status, 200);
  const file = await body(res);
  assertEquals(file.factory, "team");
  assertEquals(file.path, TEAM_FILE);
  assertEquals(file.text, TEAM_TEXT);
  assertMatch(String(file.digest), /^sha256:[0-9a-f]{64}$/);
});

Deno.test("studio: a factory's file problems are errors, not files", async () => {
  const { deps, repo } = setup();
  const cases: [string, number, RegExp][] = [
    ["nobody", 404, /no factory named 'nobody'/],
    ["pathless", 422, /swamp gives no file for its model definition/],
    ["issue-1", 404, /no factory named 'issue-1'/],
  ];
  for (const [name, status, message] of cases) {
    const res = await handleStudioRequest(get(`/api/factories/${name}`), deps);
    assertEquals(res.status, status, name);
    assertMatch(String((await body(res)).error), message);
  }
  repo.remove(TEAM_FILE);
  const res = await handleStudioRequest(get("/api/factories/team"), deps);
  assertEquals(res.status, 422);
  assertMatch(String((await body(res)).error), /team\.yaml is missing/);
});

Deno.test("studio: there are no scenario routes; scenarios are in the model definition file", async () => {
  const { deps } = setup();
  for (
    const path of ["/api/factories/team/scenarios", "/api/factories/team/x"]
  ) {
    const res = await handleStudioRequest(get(path), deps);
    assertEquals(res.status, 404, path);
    await res.body?.cancel();
  }
});

Deno.test("studio: a Host other than this server is refused (DNS rebinding)", async () => {
  const { deps } = setup();
  for (
    const host of [
      `evil.example:${PORT}`,
      "127.0.0.1:9999",
      "127.0.0.1",
      `localhost:${PORT}0`,
    ]
  ) {
    const res = await handleStudioRequest(
      new Request(`http://${HOST}/api/factories`, { headers: { host } }),
      deps,
    );
    assertEquals(res.status, 403, host);
    assertSecurityHeaders(res);
    await res.body?.cancel();
  }
  const local = await handleStudioRequest(
    new Request(`http://localhost:${PORT}/`, {
      headers: { host: `localhost:${PORT}` },
    }),
    deps,
  );
  assertEquals(local.status, 200);
  await local.body?.cancel();
});

Deno.test("studio: an Origin other than the server's own is refused", async () => {
  const { deps } = setup();
  for (
    const origin of [
      "http://evil.example",
      `http://127.0.0.1:${PORT + 1}`,
      `http://localhost:${PORT}`,
      "null",
      `https://${HOST}`,
    ]
  ) {
    const res = await handleStudioRequest(
      get("/api/factories", { origin }),
      deps,
    );
    assertEquals(res.status, 403, origin);
    await res.body?.cancel();
  }
  const own = await handleStudioRequest(
    get("/api/factories", { origin: `http://${HOST}` }),
    deps,
  );
  assertEquals(own.status, 200);
  await own.body?.cancel();
});

Deno.test("studio: a cross-site fetch is refused even without an Origin", async () => {
  const { deps } = setup();
  for (const site of ["cross-site", "same-site"]) {
    const res = await handleStudioRequest(
      get("/api/factories/team", { "sec-fetch-site": site }),
      deps,
    );
    assertEquals(res.status, 403, site);
    await res.body?.cancel();
  }
  for (const site of ["same-origin", "none"]) {
    const res = await handleStudioRequest(
      get("/", { "sec-fetch-site": site }),
      deps,
    );
    assertEquals(res.status, 200, site);
    await res.body?.cancel();
  }
});

Deno.test("studio: anything but GET gets 405, on every route", async () => {
  const { deps } = setup();
  for (const method of ["POST", "PUT", "DELETE", "PATCH", "HEAD", "OPTIONS"]) {
    for (
      const path of [
        "/",
        "/api/factories/team",
        "/api/events",
        "/api/work-items?factory=team",
        "/f/team/board",
      ]
    ) {
      const res = await handleStudioRequest(get(path, {}, method), deps);
      assertEquals(res.status, 405, `${method} ${path}`);
      assertEquals(res.headers.get("allow"), "GET");
      assertSecurityHeaders(res);
      await res.body?.cancel();
    }
  }
});

// --- events ---------------------------------------------------------------------

Deno.test("studio: /api/events streams each change as a data line", async () => {
  const { deps, emit, listeners } = setup();
  const res = await handleStudioRequest(get("/api/events"), deps);
  assertEquals(res.status, 200);
  assertEquals(
    res.headers.get("content-type"),
    "text/event-stream; charset=utf-8",
  );
  assertSecurityHeaders(res);
  const reader = res.body!.pipeThrough(new TextDecoderStream()).getReader();
  try {
    assertEquals((await reader.read()).value, ": connected\n\n");
    emit({ kind: "definition", factory: "team" });
    assertEquals(
      (await reader.read()).value,
      'data: {"kind":"definition","factory":"team"}\n\n',
    );
  } finally {
    await reader.cancel();
  }
  // Cancelling unsubscribes.
  assertEquals(listeners.size, 0);
});

Deno.test("studio: event streams close when the server shuts down", async () => {
  const { deps, listeners } = setup();
  const stop = new AbortController();
  const res = await handleStudioRequest(get("/api/events"), {
    ...deps,
    signal: stop.signal,
  });
  const reader = res.body!.getReader();
  try {
    await reader.read();
    stop.abort();
    assertEquals((await reader.read()).done, true);
    assertEquals(listeners.size, 0);
  } finally {
    await reader.cancel();
  }
});

Deno.test("studio: on port 80 the Host may leave the port out", async () => {
  const { deps } = setup();
  const at80 = { ...deps, port: 80 };
  const ok = await handleStudioRequest(
    new Request("http://127.0.0.1/", {
      headers: { host: "127.0.0.1", origin: "http://127.0.0.1" },
    }),
    at80,
  );
  assertEquals(ok.status, 200);
  await ok.body?.cancel();
  const explicit = await handleStudioRequest(
    new Request("http://127.0.0.1/", { headers: { host: "127.0.0.1:80" } }),
    at80,
  );
  assertEquals(explicit.status, 200);
  await explicit.body?.cancel();
  const other = await handleStudioRequest(
    new Request("http://127.0.0.1/", { headers: { host: "127.0.0.1:8080" } }),
    at80,
  );
  assertEquals(other.status, 403);
  await other.body?.cancel();
});

Deno.test("studio: an event stream opened as the server stops closes at once", async () => {
  const { deps, listeners } = setup();
  const stop = new AbortController();
  stop.abort();
  const res = await handleStudioRequest(get("/api/events"), {
    ...deps,
    signal: stop.signal,
  });
  const reader = res.body!.getReader();
  try {
    await reader.read();
    assertEquals((await reader.read()).done, true);
    assertEquals(listeners.size, 0);
  } finally {
    await reader.cancel();
  }
});

Deno.test("studio: opening the page from a link in another site is allowed, and nothing else is", async () => {
  const { deps } = setup();
  const nav = { "sec-fetch-site": "cross-site", "sec-fetch-mode": "navigate" };
  for (const path of ["/", "/f/team/board", "/w/team-a"]) {
    const page = await handleStudioRequest(
      get(path, { ...nav, "sec-fetch-dest": "document" }),
      deps,
    );
    assertEquals(page.status, 200, path);
    await page.body?.cancel();
  }
  const refused: [string, Record<string, string>][] = [
    ["/api/factories", { ...nav, "sec-fetch-dest": "document" }],
    ["/api/work-items?factory=team", { ...nav, "sec-fetch-dest": "document" }],
    ["/f/team/nope", { ...nav, "sec-fetch-dest": "document" }],
    ["/assets/fonts/a.woff2", { ...nav, "sec-fetch-dest": "document" }],
    ["/", { ...nav, "sec-fetch-dest": "iframe" }],
    ["/", {
      "sec-fetch-site": "cross-site",
      "sec-fetch-mode": "no-cors",
      "sec-fetch-dest": "script",
    }],
    ["/", { "sec-fetch-site": "cross-site", "sec-fetch-dest": "document" }],
  ];
  for (const [path, headers] of refused) {
    const res = await handleStudioRequest(get(path, headers), deps);
    assertEquals(res.status, 403, `${path} ${JSON.stringify(headers)}`);
    await res.body?.cancel();
  }
});

// --- behind a reverse proxy or tunnel (swamp-club #3226) ------------------------

const PUBLIC = "https://studio.example.com";

/** setup() with the page's module script, optionally published at PUBLIC. */
function proxied(publicOrigin?: string) {
  const { deps } = setup();
  deps.assets = {
    ...deps.assets,
    "app.js": { type: "text/javascript; charset=utf-8", text: "export {};" },
  };
  deps.publicOrigin = publicOrigin;
  return deps;
}

/** A request with exactly these headers, Host included. */
function raw(path: string, headers: Record<string, string>, method = "GET") {
  return new Request(`http://${HOST}${path}`, { method, headers });
}

/** The browser's fetch of the page's module script, from the public page. */
const MODULE_FETCH = {
  origin: PUBLIC,
  "sec-fetch-site": "same-origin",
  "sec-fetch-mode": "cors",
  "sec-fetch-dest": "script",
};

Deno.test("studio: parsePublicOrigin takes a bare http or https origin and nothing else", () => {
  for (
    const text of [
      PUBLIC,
      "http://studio.example.com",
      "https://studio.example.com:8443",
      "https://10.0.0.5",
    ]
  ) {
    assertEquals(parsePublicOrigin(text), text);
  }
  for (
    const text of [
      "",
      "studio.example.com",
      `${PUBLIC}/`,
      `${PUBLIC}/studio`,
      `${PUBLIC}?a=1`,
      `${PUBLIC}#x`,
      "https://user:pw@studio.example.com",
      "https://Studio.example.com",
      "https://studio.example.com:443",
      "ftp://studio.example.com",
      "null",
    ]
  ) {
    let threw = false;
    try {
      parsePublicOrigin(text);
    } catch (e) {
      threw = true;
      assertMatch((e as Error).message, /publicOrigin must be an origin/);
    }
    assert(threw, text);
  }
  // A value that parses is answered with the origin it stands for: the
  // punycode form of an internationalized host, the host in lower case.
  for (
    const [text, meant] of [
      ["https://bücher.example", "https://xn--bcher-kva.example"],
      ["https://Studio.example.com/", PUBLIC],
    ]
  ) {
    let message = "";
    try {
      parsePublicOrigin(text);
    } catch (e) {
      message = (e as Error).message;
    }
    assertMatch(message, new RegExp(`did you mean '${meant}'\\?$`), text);
  }
  assertEquals(
    parsePublicOrigin("https://xn--bcher-kva.example"),
    "https://xn--bcher-kva.example",
  );
});

Deno.test("studio: with a public origin, a proxied page and a tunnel are answered", async () => {
  const deps = proxied(PUBLIC);
  const allowed: [string, string, Record<string, string>][] = [
    // A proxy that rewrites Host to loopback (Traefik passHostHeader false):
    // the module script's Origin names the public site.
    ["proxied module fetch", "/assets/app.js", {
      host: HOST,
      "x-forwarded-host": "studio.example.com",
      "x-forwarded-proto": "https",
      ...MODULE_FETCH,
    }],
    // A tunnel that forwards the public Host (Cloudflare Tunnel).
    ["tunnel page", "/", {
      host: "studio.example.com",
      "sec-fetch-site": "none",
      "sec-fetch-mode": "navigate",
      "sec-fetch-dest": "document",
    }],
    ["tunnel module fetch", "/assets/app.js", {
      host: "studio.example.com",
      ...MODULE_FETCH,
    }],
    ["tunnel api read", "/api/factories", {
      host: "studio.example.com",
      "sec-fetch-site": "same-origin",
    }],
    ["direct local", "/assets/app.js", { host: HOST }],
    ["local page", "/", { host: HOST, origin: `http://${HOST}` }],
  ];
  for (const [what, path, headers] of allowed) {
    const res = await handleStudioRequest(raw(path, headers), deps);
    assertEquals(res.status, 200, what);
    assertSecurityHeaders(res);
    await res.body?.cancel();
  }
});

Deno.test("studio: a public origin lets nothing else through", async () => {
  const configured = proxied(PUBLIC);
  const unconfigured = proxied();
  const refused: [string, StudioDeps, string, Record<string, string>][] = [
    ["cross-site module fetch", configured, "/assets/app.js", {
      host: "studio.example.com",
      origin: "https://evil.example",
      "sec-fetch-site": "cross-site",
      "sec-fetch-mode": "cors",
      "sec-fetch-dest": "script",
    }],
    ["cross-site no-cors script", configured, "/assets/app.js", {
      host: "studio.example.com",
      "sec-fetch-site": "cross-site",
      "sec-fetch-mode": "no-cors",
      "sec-fetch-dest": "script",
    }],
    // X-Forwarded-Host is never trusted: without a configured origin, a
    // public Origin is refused whatever the forwarding headers say.
    [
      "forged forwarding header, no Fetch Metadata",
      unconfigured,
      "/assets/app.js",
      {
        host: HOST,
        origin: PUBLIC,
        "x-forwarded-host": "studio.example.com",
      },
    ],
    ["forwarded host, no configured origin", unconfigured, "/assets/app.js", {
      host: HOST,
      "x-forwarded-host": "studio.example.com",
      ...MODULE_FETCH,
    }],
    ["public Host, no configured origin", unconfigured, "/", {
      host: "studio.example.com",
    }],
    ["another public Host", configured, "/", { host: "other.example.com" }],
    ["the public host on another port", configured, "/", {
      host: "studio.example.com:8443",
    }],
    // DNS rebinding: a hostile domain resolved to 127.0.0.1 names itself in
    // Host and Origin alike.
    ["rebinding-shaped", configured, "/api/factories", {
      host: `evil.example:${PORT}`,
      origin: `http://evil.example:${PORT}`,
      "sec-fetch-site": "same-origin",
    }],
    ["rebinding-shaped, unconfigured", unconfigured, "/", {
      host: "studio.example.com",
      origin: "https://studio.example.com",
      "sec-fetch-site": "same-origin",
    }],
    // Only the configured origin, scheme and all, is the page's own.
    ["http Origin, public Host", configured, "/assets/app.js", {
      host: "studio.example.com",
      ...MODULE_FETCH,
      origin: "http://studio.example.com",
    }],
    ["http Origin, loopback Host", configured, "/assets/app.js", {
      host: HOST,
      ...MODULE_FETCH,
      origin: "http://studio.example.com",
    }],
    ["loopback Origin, public Host", configured, "/api/factories", {
      host: "studio.example.com",
      origin: `http://${HOST}`,
    }],
  ];
  for (const [what, deps, path, headers] of refused) {
    const res = await handleStudioRequest(raw(path, headers), deps);
    assertEquals(res.status, 403, what);
    assertSecurityHeaders(res);
    await res.body?.cancel();
  }
  const post = await handleStudioRequest(
    raw("/", { host: "studio.example.com", origin: PUBLIC }, "POST"),
    configured,
  );
  assertEquals(post.status, 405);
  await post.body?.cancel();
});

/** A remote serve's factories: team, and one swamp gives no definition for. */
function remoteSource(): FactorySource & { read: string[] } {
  const read: string[] = [];
  const entries: FactoryEntry[] = [
    { name: "broken", path: "broken on wss://s" },
    { name: "team", path: "team on wss://s" },
    { name: "-x", path: null, error: "factory '-x': not read" },
  ];
  return {
    read,
    list: () => Promise.resolve(entries),
    model: () => Promise.resolve(null),
    definition(entry) {
      read.push(entry.name);
      if (entry.name === "broken") {
        return Promise.reject(new Error("swamp behavior get failed: no grant"));
      }
      return Promise.resolve({
        factory: entry.name,
        path: entry.path ?? "",
        text: TEAM_TEXT,
        digest: "sha256:0",
      });
    },
  };
}

Deno.test("studio: with a remote source, the factory routes read it and never the repo", async () => {
  const { deps, followed } = setup();
  const remote = remoteSource();
  deps.remote = remote;
  deps.factories = {
    findAllGlobal: () => Promise.reject(new Error("the repo was listed")),
    getPath: () => {
      throw new Error("the repo was read");
    },
  };
  const list = await handleStudioRequest(get("/api/factories"), deps);
  assertEquals(list.status, 200);
  assertEquals((await body(list)).factories, await remote.list());
  const team = await handleStudioRequest(get("/api/factories/team"), deps);
  assertEquals(team.status, 200);
  assertEquals(await body(team), {
    factory: "team",
    path: "team on wss://s",
    text: TEAM_TEXT,
    digest: "sha256:0",
  });
  const answers: [string, number, string][] = [
    ["/api/factories/broken", 422, "no grant"],
    ["/api/factories/-x", 422, "not read"],
    ["/api/factories/nope", 404, "no factory named 'nope'"],
    ["/api/factories/team/more", 404, "not found"],
  ];
  for (const [path, status, text] of answers) {
    const res = await handleStudioRequest(get(path), deps);
    assertEquals(res.status, status, path);
    assertMatch(String((await body(res)).error), new RegExp(text), path);
  }
  assertEquals(remote.read, ["team", "broken"]);
  assertEquals(followed, []);
});

Deno.test("studio: with a remote source, /api/work-items needs a factory the remote lists", async () => {
  const { deps } = setup();
  deps.remote = remoteSource();
  deps.query = await workItemQuery();
  const known = await handleStudioRequest(
    get("/api/work-items?factory=team"),
    deps,
  );
  assertEquals(known.status, 200);
  await known.body?.cancel();
  const unknown = await handleStudioRequest(
    get("/api/work-items?factory=other"),
    deps,
  );
  assertEquals(unknown.status, 404);
  await unknown.body?.cancel();
});

// --- under a path prefix behind a proxy (swamp-club #4227) ----------------------

const BASE = "/_stagecraft";

const PAGE_HTML = '<!doctype html>\n<html lang="en">\n  <head>\n' +
  '    <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">\n' +
  '    <link rel="stylesheet" href="/assets/studio.css">\n' +
  '    <script type="module" src="/assets/app.js"></script>\n' +
  "  </head>\n  <body></body>\n</html>\n";

/** setup() with a page that names its files, optionally under BASE. */
function prefixed(basePath?: string) {
  const { deps } = setup();
  deps.assets = {
    ...deps.assets,
    "index.html": { type: "text/html; charset=utf-8", text: PAGE_HTML },
  };
  deps.basePath = basePath;
  return deps;
}

Deno.test("studio: parseBasePath takes a slash-led path with no trailing slash, and nothing else", () => {
  for (const text of [BASE, "/a", "/team/studio", "/v1.2/x~y-z"]) {
    assertEquals(parseBasePath(text), text);
  }
  for (
    const text of [
      "",
      "/",
      "_stagecraft",
      `${BASE}/`,
      "//x",
      "/a//b",
      "/./a",
      "/a/..",
      "/a b",
      "/a?b",
      "/a#b",
      '/a"b',
      "/a<b",
      "/caf\u00e9",
      "/a%2Fb",
    ]
  ) {
    let threw = false;
    try {
      parseBasePath(text);
    } catch (e) {
      threw = true;
      assertMatch((e as Error).message, /basePath must be a path/);
    }
    assert(threw, text);
  }
  // A prefix that starts with a route of the studio's would be stripped
  // twice behind a proxy that strips it.
  for (
    const text of ["/api", "/assets/x", "/f", "/w/studio", "/favicon.ico"]
  ) {
    let message = "";
    try {
      parseBasePath(text);
    } catch (e) {
      message = (e as Error).message;
    }
    assertMatch(message, /may not start with/, text);
  }
  assertEquals(parseBasePath("/apis"), "/apis");
  for (
    const [text, meant] of [
      [`${BASE}/`, BASE],
      ["_stagecraft", BASE],
      ["//team//studio/", "/team/studio"],
    ]
  ) {
    let message = "";
    try {
      parseBasePath(text);
    } catch (e) {
      message = (e as Error).message;
    }
    assertMatch(message, new RegExp(`did you mean '${meant}'\\?`));
  }
});

Deno.test("studio: localPath takes basePath off a path under it, and leaves the rest", () => {
  assertEquals(localPath("/assets/app.js"), "/assets/app.js");
  assertEquals(localPath(`${BASE}/assets/app.js`), `${BASE}/assets/app.js`);
  assertEquals(localPath(BASE, BASE), "/");
  assertEquals(localPath(`${BASE}/`, BASE), "/");
  assertEquals(localPath(`${BASE}/api/events`, BASE), "/api/events");
  assertEquals(localPath("/api/events", BASE), "/api/events");
  // Only a whole segment is the prefix.
  assertEquals(localPath(`${BASE}x/api`, BASE), `${BASE}x/api`);
});

Deno.test("studio: without basePath the page is served exactly as built", async () => {
  assertEquals(pageAt(PAGE_HTML), PAGE_HTML);
  const deps = prefixed();
  const res = await handleStudioRequest(get("/"), deps);
  assertEquals(res.status, 200);
  assertEquals(await res.text(), PAGE_HTML);
  const prefixedPath = await handleStudioRequest(get(`${BASE}/`), deps);
  assertEquals(prefixedPath.status, 404);
  await prefixedPath.body?.cancel();
});

Deno.test("studio: under basePath the page asks for its files there and names the prefix", async () => {
  const html = pageAt(PAGE_HTML, BASE);
  assertMatch(html, /href="\/_stagecraft\/assets\/favicon\.svg"/);
  assertMatch(html, /href="\/_stagecraft\/assets\/studio\.css"/);
  assertMatch(html, /src="\/_stagecraft\/assets\/app\.js"/);
  assertMatch(html, /<meta name="stagecraft-base" content="\/_stagecraft">/);
  assert(!html.includes('="/assets/'), html);

  const deps = prefixed(BASE);
  for (const path of ["/", `${BASE}`, `${BASE}/`, `${BASE}/f/team/board`]) {
    const res = await handleStudioRequest(get(path), deps);
    assertEquals(res.status, 200, path);
    assertEquals(res.headers.get("content-type"), "text/html; charset=utf-8");
    assertEquals(await res.text(), html, path);
    assertSecurityHeaders(res);
  }
});

Deno.test("studio: under basePath every route answers with or without the prefix", async () => {
  const deps = prefixed(BASE);
  for (const local of ["/assets/fonts/a.woff2", "/api/factories"]) {
    for (const path of [local, `${BASE}${local}`]) {
      const res = await handleStudioRequest(get(path), deps);
      assertEquals(res.status, 200, path);
      await res.body?.cancel();
    }
  }
  const listed = await body(
    await handleStudioRequest(get(`${BASE}/api/factories`), deps),
  );
  assert(Array.isArray(listed.factories));
  for (const path of [`${BASE}x/api/factories`, `${BASE}/elsewhere`]) {
    const res = await handleStudioRequest(get(path), deps);
    assertEquals(res.status, 404, path);
    await res.body?.cancel();
  }
});

Deno.test("studio: under basePath a page opened from a link in another site is still allowed", async () => {
  const deps = prefixed(BASE);
  const res = await handleStudioRequest(
    raw(`${BASE}/f/team/board`, {
      host: HOST,
      "sec-fetch-site": "cross-site",
      "sec-fetch-mode": "navigate",
      "sec-fetch-dest": "document",
    }),
    deps,
  );
  assertEquals(res.status, 200);
  await res.body?.cancel();
  const api = await handleStudioRequest(
    raw(`${BASE}/api/factories`, {
      host: HOST,
      "sec-fetch-site": "cross-site",
    }),
    deps,
  );
  assertEquals(api.status, 403);
  await api.body?.cancel();
});

// --- files a definition names (swamp-club #4938) ---------------------------------

const REF_TEXT = "type: '@swamp/stagecraft/factory'\nname: team\n" +
  "globalArguments:\n  tracker: board\n  definition:\n" +
  `    schemaVersion: ${DEFINITION_SCHEMA_VERSION}\n` +
  "    stages:\n" +
  "      - id: plan\n        initial: true\n        work:\n" +
  "          mode: interactive\n          skills: [planning, absent]\n" +
  "          constraints: agent-constraints/plan.md\n" +
  "          command: Write the plan.\n" +
  "          systemPrompt: outside.md\n" +
  "      - id: review\n        work:\n          mode: dispatch\n" +
  "          constraints: missing.md\n" +
  "          command: big.md\n          systemPrompt: binary.md\n";

function refSetup() {
  const s = setup();
  s.repo.write(TEAM_FILE, REF_TEXT);
  s.repo.write("agent-constraints/plan.md", "# Planning\n\nKeep it short.\n");
  s.repo.write(".agents/skills/planning/SKILL.md", "# planning skill\n");
  s.repo.write(".claude/skills/planning/SKILL.md", "# planning (claude)\n");
  s.repo.write("/elsewhere/secret.md", "secret");
  s.repo.symlink("outside.md", "/elsewhere/secret.md");
  s.repo.write("big.md", "x".repeat(256 * 1024 + 1));
  s.repo.write("binary.md", "a\u0000b");
  return s;
}

Deno.test("studio: a prompt field that names a repo file serves that file", async () => {
  const { deps } = refSetup();
  const res = await handleStudioRequest(
    get("/api/factories/team/refs/plan/constraints"),
    deps,
  );
  assertEquals(res.status, 200);
  assertSecurityHeaders(res);
  assertEquals(await body(res), {
    path: "agent-constraints/plan.md",
    text: "# Planning\n\nKeep it short.\n",
  });
});

Deno.test("studio: a skill the factory lists is found in the repo for any agent", async () => {
  const { deps } = refSetup();
  const res = await handleStudioRequest(
    get("/api/factories/team/skills/planning"),
    deps,
  );
  assertEquals(res.status, 200);
  assertEquals(await body(res), {
    path: ".agents/skills/planning/SKILL.md",
    text: "# planning skill\n",
    also: [".claude/skills/planning/SKILL.md"],
  });
});

Deno.test("studio: a request names a factory's reference, never a path, and only repo text is served", async () => {
  const { deps } = refSetup();
  const cases: [string, number, RegExp][] = [
    ["/api/factories/team/refs/plan/command", 404, /does not name a file/],
    ["/api/factories/team/refs/plan/description", 404, /not a prompt field/],
    ["/api/factories/team/refs/nope/constraints", 404, /no stage named/],
    [
      "/api/factories/team/refs/plan/systemPrompt",
      403,
      /not a file in this repo/,
    ],
    [
      "/api/factories/team/refs/review/constraints",
      404,
      /no file at missing.md/,
    ],
    ["/api/factories/team/refs/review/command", 413, /larger than 256 KB/],
    ["/api/factories/team/refs/review/systemPrompt", 415, /not a text file/],
    ["/api/factories/team/skills/absent", 404, /no skills\/absent\/SKILL.md/],
    ["/api/factories/team/skills/unlisted", 404, /lists no skill/],
    ["/api/factories/team/skills/..%2F..%2Fetc", 404, /lists no skill/],
    ["/api/factories/nope/skills/planning", 404, /no factory named/],
  ];
  for (const [path, status, message] of cases) {
    const res = await handleStudioRequest(get(path), deps);
    assertEquals(res.status, status, path);
    assertMatch(String((await body(res)).error), message, path);
  }
});

Deno.test("studio: a symlink into .swamp is refused, though it sits in the repo", async () => {
  const { deps, repo } = refSetup();
  repo.write(".swamp/secrets/key.md", "secret");
  repo.symlink("prompts/key.md", "../.swamp/secrets/key.md");
  repo.write(
    TEAM_FILE,
    REF_TEXT.replace("agent-constraints/plan.md", "prompts/key.md"),
  );
  const res = await handleStudioRequest(
    get("/api/factories/team/refs/plan/constraints"),
    deps,
  );
  assertEquals(res.status, 403);
});

Deno.test("studio: with a remote source, files a definition names are not read", async () => {
  const { deps } = refSetup();
  const remote = remoteSource();
  deps.remote = remote;
  for (
    const path of [
      "/api/factories/team/refs/plan/constraints",
      "/api/factories/team/skills/planning",
    ]
  ) {
    const res = await handleStudioRequest(get(path), deps);
    assertEquals(res.status, 404);
    assertMatch(String((await body(res)).error), /not read from a remote/);
  }
  assertEquals(remote.read, []);
});

Deno.test("studio: a referenced file over the size cap is refused before it is read", async () => {
  const { deps } = refSetup();
  const read: string[] = [];
  const files = deps.files;
  deps.files = {
    ...files,
    readTextFile: (path) => {
      read.push(path);
      return files.readTextFile(path);
    },
  };
  const res = await handleStudioRequest(
    get("/api/factories/team/refs/review/command"),
    deps,
  );
  assertEquals(res.status, 413);
  assert(!read.some((p) => p.endsWith("/big.md")), "big.md was read");
});

Deno.test("studio: a nested .git folder is refused, and a repo listing failure says so", async () => {
  const { deps, repo } = refSetup();
  repo.write("vendor/.git/notes.md", "secret");
  repo.symlink("prompts/notes.md", "../vendor/.git/notes.md");
  repo.write(
    TEAM_FILE,
    REF_TEXT.replace("agent-constraints/plan.md", "prompts/notes.md"),
  );
  const nested = await handleStudioRequest(
    get("/api/factories/team/refs/plan/constraints"),
    deps,
  );
  assertEquals(nested.status, 403);
  deps.files = {
    ...deps.files,
    readDir: () => Promise.reject(new Error("permission denied")),
  };
  const res = await handleStudioRequest(
    get("/api/factories/team/skills/planning"),
    deps,
  );
  assertEquals(res.status, 500);
  assertMatch(
    String((await body(res)).error),
    /could not list the repo's folders/,
  );
});

// --- the studio theme -------------------------------------------------------

const STUDIO_CSS = await Deno.readTextFile(
  new URL("../../../../studio/src/studio.css", import.meta.url),
);
const PAGE_INDEX = await Deno.readTextFile(
  new URL("../../../../studio/src/index.html", import.meta.url),
);

/** A woff2 file's signature, then padding. */
const WOFF2 = new Uint8Array([...new TextEncoder().encode("wOF2"), 0, 1, 2, 3]);

async function themed(theme: string) {
  const { repo, deps } = setup();
  repo.write("studio/theme.css", theme);
  repo.writeBytes("studio/fonts/brand.woff2", WOFF2);
  const loaded = await loadTheme(
    repo.files,
    repo.dir,
    "studio/theme.css",
    STUDIO_CSS,
  );
  deps.theme = { current: () => loaded };
  return { repo, deps, loaded };
}

const BRAND_THEME =
  `@font-face { font-family: "Brand"; src: url("fonts/brand.woff2"); }
:root { --accent: #2457c5; --font-body: "Brand", sans-serif; --nope: 1px; }`;

Deno.test("studio theme: the page reads the theme itself; it links studio.css, then its script", () => {
  const css = PAGE_INDEX.indexOf('href="/assets/studio.css"');
  const app = PAGE_INDEX.indexOf('src="/assets/app.js"');
  assert(css > 0 && app > css, PAGE_INDEX);
  // The page reads the repo theme through its file requests, as the studio
  // app does (studio/src/broker_source.ts); serve names the theme's path.
  assert(!PAGE_INDEX.includes("theme.css"), PAGE_INDEX);
  assertMatch(
    pageAt(PAGE_INDEX, undefined, "studio/theme.css"),
    /<meta name="stagecraft-theme" content="studio\/theme\.css">/,
  );
});

Deno.test("studio theme: theme.css is the rewritten stylesheet, served as CSS with the security headers", async () => {
  const { deps } = await themed(BRAND_THEME);
  const res = await handleStudioRequest(get("/assets/theme.css"), deps);
  assertEquals(res.status, 200);
  assertEquals(res.headers.get("content-type"), "text/css; charset=utf-8");
  assertSecurityHeaders(res);
  const text = await res.text();
  assertMatch(
    text,
    /--accent: light-dark\(#2457c5, #2457c5\)|--accent: #2457c5;/,
  );
  assert(!text.includes("--nope"), text);
});

Deno.test("studio theme: a font is served by its index as font/woff2 with the security headers; nothing else is", async () => {
  const { deps } = await themed(BRAND_THEME);
  const font = await handleStudioRequest(
    get("/assets/theme-fonts/0.woff2"),
    deps,
  );
  assertEquals(font.status, 200);
  assertEquals(font.headers.get("content-type"), "font/woff2");
  assertSecurityHeaders(font);
  assertEquals(new Uint8Array(await font.arrayBuffer()), WOFF2);
  for (
    const path of [
      "/assets/theme-fonts/1.woff2",
      "/assets/theme-fonts/00.woff2",
      "/assets/theme-fonts/brand.woff2",
      "/assets/theme-fonts/..%2Ffonts%2Fbrand.woff2",
      "/assets/theme-fonts/0.ttf",
    ]
  ) {
    const res = await handleStudioRequest(get(path), deps);
    assertEquals(res.status, 404, path);
    await res.body?.cancel();
  }
});

Deno.test("studio theme: /api/theme reports what was ignored, and the digest the page reloads by", async () => {
  const { deps, loaded } = await themed(BRAND_THEME);
  const res = await handleStudioRequest(get("/api/theme"), deps);
  assertSecurityHeaders(res);
  const got = await body(res) as {
    digest: string;
    report: { problems: { message: string }[]; fonts: number };
  };
  assertEquals(got.digest, loaded.digest);
  assertEquals(got.report.fonts, 1);
  assertMatch(got.report.problems[0].message, /--nope is not a theme token/);
});

Deno.test("studio theme: with no theme, theme.css is empty and the report says so", async () => {
  const { deps } = setup();
  const css = await handleStudioRequest(get("/assets/theme.css"), deps);
  assertEquals(css.status, 200);
  assertMatch(await css.text(), /No studio theme/);
  const report = await body(await handleStudioRequest(get("/api/theme"), deps));
  assertEquals((report.report as { path: unknown }).path, null);
});

Deno.test("studio theme: under basePath theme.css and its fonts are served there", async () => {
  const html = pageAt(PAGE_INDEX, BASE);
  assertMatch(html, /href="\/_stagecraft\/assets\/studio\.css"/);
  const { deps, loaded } = await themed(BRAND_THEME);
  deps.basePath = BASE;
  // Relative to /_stagecraft/assets/theme.css: /_stagecraft/assets/theme-fonts/.
  assertMatch(loaded.css, /url\("theme-fonts\/0\.woff2\?v=/);
  for (
    const path of [
      `${BASE}/assets/theme.css`,
      `${BASE}/assets/theme-fonts/0.woff2`,
      `${BASE}/api/theme`,
    ]
  ) {
    const res = await handleStudioRequest(get(path), deps);
    assertEquals(res.status, 200, path);
    await res.body?.cancel();
  }
});

Deno.test("studio theme: a studio reading a remote serve serves the local theme and reads nothing remote for it", async () => {
  const { deps } = await themed(BRAND_THEME);
  const remote = remoteSource();
  deps.remote = remote;
  for (
    const path of [
      "/assets/theme.css",
      "/assets/theme-fonts/0.woff2",
      "/api/theme",
    ]
  ) {
    const res = await handleStudioRequest(get(path), deps);
    assertEquals(res.status, 200, path);
    await res.body?.cancel();
  }
  assertEquals(remote.read, []);
});

Deno.test("studio theme: the theme routes refuse another site's Origin like every other route", async () => {
  const { deps } = await themed(BRAND_THEME);
  const res = await handleStudioRequest(
    get("/assets/theme.css", { origin: "https://evil.example" }),
    deps,
  );
  assertEquals(res.status, 403);
  await res.body?.cancel();
});
