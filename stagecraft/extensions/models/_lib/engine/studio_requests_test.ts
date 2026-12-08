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

import { assert, assertEquals } from "@std/assert";
import { memoryRepo } from "./fake_swamp.ts";
import { answerAppRequest, type AppRequestDeps } from "./studio_requests.ts";
import {
  type FactorySource,
  handleStudioRequest,
  pageAt,
  type StudioDeps,
} from "./studio_server.ts";
import type { QueryData } from "./work_item_reads.ts";
import { FACTORY_TYPE } from "./work_item_ops.ts";

// studio serve answers the page's swamp app requests (POST /request) as the
// dashboard would, from the method context.

const PORT = 4321;
const HOST = `127.0.0.1:${PORT}`;

function setup() {
  const repo = memoryRepo();
  repo.write("models/@swamp/stagecraft/factory/team.yaml", "id: id-team\n");
  repo.write("docs/plan.md", "# Plan\n");
  repo.write("docs/private.md", "# Not named\n");
  repo.write(".env", "SECRET=1\n");
  const asked: [string, string | undefined][] = [];
  const query: QueryData = (predicate, select) => {
    asked.push([predicate, select]);
    return Promise.resolve(select === undefined ? [{ id: "r1" }] : ["eng-1"]);
  };
  const deps: AppRequestDeps = {
    repoDir: repo.dir,
    fs: repo.appFs,
    query,
    factories: {
      findAllGlobal: () =>
        Promise.resolve([
          {
            definition: {
              id: "id-team",
              name: "team",
              globalArguments: {
                tracker: "board",
                definition: {
                  stages: [{ id: "plan", work: { command: "docs/plan.md" } }],
                },
              },
            },
            type: { raw: FACTORY_TYPE, normalized: FACTORY_TYPE },
          },
          {
            definition: { id: "id-board", name: "board", globalArguments: {} },
            type: "@swamp/stagecraft/tracker",
          },
          {
            definition: {
              id: "id-db",
              name: "db",
              globalArguments: { password: "${{ vault.get(x, y) }}" },
            },
            type: "@acme/postgres",
          },
        ]),
      getPath: () => {
        throw new Error("not asked");
      },
    },
  };
  return { repo, deps, asked };
}

Deno.test("app requests: data.query answers records, or a projection's rows", async () => {
  const { deps, asked } = setup();
  const records = await answerAppRequest(deps, "data.query", {
    predicate: 'name == "run"',
  });
  assertEquals(records, {
    ok: true,
    payload: { data: { results: [{ id: "r1" }], limited: false } },
  });
  const projected = await answerAppRequest(deps, "data.query", {
    predicate: 'name == "run"',
    select: "modelName",
  });
  assertEquals(projected, {
    ok: true,
    payload: {
      data: { projected: { shape: "list", rows: ["eng-1"] }, limited: false },
    },
  });
  const own = (p: string) =>
    `modelType.startsWith("@swamp/stagecraft/") && (${p})`;
  assertEquals(asked, [
    [own('name == "run"'), undefined],
    [own('name == "run"'), "modelName"],
  ]);
});

Deno.test("app requests: data.query answers only stagecraft's records, and a predicate cannot reach past its parentheses", async () => {
  const { deps, asked } = setup();
  const escape = await answerAppRequest(deps, "data.query", {
    predicate: "true) || (true",
  });
  assertEquals(escape.ok ? "answered" : escape.code, "invalid_request");
  assertEquals(asked, []);
});

Deno.test("app requests: another extension's tracker is named and typed, without its arguments, and its records are the page's too", async () => {
  const { deps, asked } = setup();
  const factories = await deps.factories.findAllGlobal();
  const withLinear = {
    ...deps,
    factories: {
      ...deps.factories,
      findAllGlobal: () =>
        Promise.resolve([
          ...factories.map((f) =>
            (f.definition as { name: string }).name === "team"
              ? {
                ...f,
                definition: {
                  ...(f.definition as object),
                  globalArguments: { tracker: "linear" },
                },
              }
              : f
          ),
          {
            definition: {
              id: "id-linear",
              name: "linear",
              globalArguments: { apiKey: "${{ vault.get(linear, key) }}" },
            },
            type: "@acme/linear-tracker",
          },
        ]),
    },
  };
  const found = await answerAppRequest(withLinear, "model.get", {
    modelIdOrName: "linear",
  });
  assert(found.ok);
  // Another extension's tracker: name and type, never its arguments.
  assertEquals(
    (found.payload as { data: unknown })
      .data,
    {
      id: "id-linear",
      name: "linear",
      type: "@acme/linear-tracker",
      globalArguments: {},
    },
  );
  await answerAppRequest(withLinear, "data.query", {
    predicate: 'modelName == "linear" && specName == "ticket"',
  });
  assertEquals(asked, [[
    '(modelType.startsWith("@swamp/stagecraft/") || modelName in ["linear"]) && (modelName == "linear" && specName == "ticket")',
    undefined,
  ]]);
});

Deno.test("app requests: tracker names are kept across requests, not listed again for each query", async () => {
  const { deps } = setup();
  let listed = 0;
  const factories = {
    ...deps.factories,
    findAllGlobal: () => {
      listed++;
      return deps.factories.findAllGlobal();
    },
  };
  // studio serve builds new deps for every request; the lister is the same.
  for (let i = 0; i < 3; i++) {
    const reply = await answerAppRequest({ ...deps, factories }, "data.query", {
      predicate: "true",
    });
    assert(reply.ok);
  }
  assertEquals(listed, 1);
});

Deno.test("app requests: model.search lists definitions, model.get gives one with its arguments", async () => {
  const { deps } = setup();
  const found = await answerAppRequest(deps, "model.search", { query: "" });
  assertEquals(found, {
    ok: true,
    payload: {
      data: {
        results: [
          { id: "id-team", name: "team", type: FACTORY_TYPE },
          { id: "id-board", name: "board", type: "@swamp/stagecraft/tracker" },
        ],
      },
    },
  });
  const team = await answerAppRequest(deps, "model.get", {
    modelIdOrName: "team",
  });
  assertEquals(
    team.ok &&
      (team.payload as { data: { globalArguments: { tracker: unknown } } })
        .data.globalArguments.tracker,
    "board",
  );
  const other = await answerAppRequest(deps, "model.get", {
    modelIdOrName: "db",
  });
  assertEquals(other.ok ? "answered" : other.code, "not_found");
  const missing = await answerAppRequest(deps, "model.get", {
    modelIdOrName: "nope",
  });
  assertEquals(missing.ok, false);
});

Deno.test("app requests: files under the app's rules; anything else is refused", async () => {
  const { deps } = setup();
  const read = await answerAppRequest(deps, "file.read", {
    path: "docs/plan.md",
  });
  assert(read.ok);
  assertEquals(
    (read.payload as { data: { content: string } }).data.content,
    "# Plan\n",
  );
  const secret = await answerAppRequest(deps, "file.read", { path: ".env" });
  assertEquals(secret.ok ? "read" : secret.code, "file_refused");
  const unnamed = await answerAppRequest(deps, "file.read", {
    path: "docs/private.md",
  });
  assertEquals(unnamed.ok ? "read" : unnamed.code, "file_refused");
  const listed = await answerAppRequest(deps, "file.list", {});
  assert(listed.ok);
  assertEquals(
    (listed.payload as { data: { files: { path: string }[] } }).data.files
      .map((f) => f.path),
    ["docs/plan.md", "models/@swamp/stagecraft/factory/team.yaml"],
  );
  for (const type of ["model.method.run", "workflow.run", "data.get"]) {
    const refused = await answerAppRequest(deps, type, {});
    assertEquals(
      refused.ok ? "answered" : refused.code,
      "app_capability_denied",
    );
  }
});

Deno.test("app requests: reading a remote serve, models are the remote's and only theme files are read here", async () => {
  const { deps } = setup();
  const remote: FactorySource = {
    list: () => Promise.resolve([{ name: "far", path: "x.yaml" }]),
    definition: () => Promise.reject(new Error("not asked")),
    model: (name) =>
      Promise.resolve(
        name === "far"
          ? { type: FACTORY_TYPE, globalArguments: { tracker: "t" } }
          : null,
      ),
  };
  const remoteDeps = { ...deps, remote };
  const found = await answerAppRequest(remoteDeps, "model.search", {});
  assertEquals(found, {
    ok: true,
    payload: {
      data: { results: [{ id: "far", name: "far", type: FACTORY_TYPE }] },
    },
  });
  const far = await answerAppRequest(remoteDeps, "model.get", {
    modelIdOrName: "far",
  });
  assertEquals(
    far.ok && (far.payload as { data: { globalArguments: unknown } }).data
      .globalArguments,
    { tracker: "t" },
  );
  const prompt = await answerAppRequest(remoteDeps, "file.read", {
    path: "docs/plan.md",
  });
  assertEquals(prompt.ok ? "read" : prompt.code, "file_refused");
});

// --- POST /request on the studio server ---------------------------------------

function serverDeps(): StudioDeps {
  const { repo, deps } = setup();
  return {
    repoDir: repo.dir,
    port: PORT,
    files: repo.files,
    appFs: repo.appFs,
    factories: deps.factories,
    query: deps.query,
    assets: {
      "index.html": {
        type: "text/html; charset=utf-8",
        text: "<!doctype html><head></head>",
      },
    },
    events: { subscribe: () => () => {} },
  };
}

function post(
  body: string,
  headers: Record<string, string> = {},
  path = "/request",
): Request {
  return new Request(`http://${HOST}${path}`, {
    method: "POST",
    headers: { host: HOST, "content-type": "application/json", ...headers },
    body,
  });
}

Deno.test("studio: POST /request answers the page's app request", async () => {
  const res = await handleStudioRequest(
    post(
      JSON.stringify({ type: "model.get", payload: { modelIdOrName: "team" } }),
    ),
    serverDeps(),
  );
  assertEquals(res.status, 200);
  const body = await res.json();
  assertEquals(body.payload.data.name, "team");
  const refused = await handleStudioRequest(
    post(JSON.stringify({ type: "file.read", payload: { path: ".env" } })),
    serverDeps(),
  );
  assertEquals((await refused.json()).error.code, "file_refused");
});

Deno.test("studio: POST is answered only at /request, as JSON, from the studio's own origin", async () => {
  const deps = serverDeps();
  const ok = JSON.stringify({ type: "model.search", payload: {} });
  assertEquals(
    (await handleStudioRequest(post(ok, {}, "/api/factories"), deps)).status,
    405,
  );
  assertEquals(
    (await handleStudioRequest(
      post(ok, { "content-type": "text/plain" }),
      deps,
    ))
      .status,
    415,
  );
  assertEquals(
    (await handleStudioRequest(
      post(ok, { origin: "https://evil.example" }),
      deps,
    ))
      .status,
    403,
  );
  assertEquals(
    (await handleStudioRequest(
      post(ok, { "sec-fetch-site": "cross-site" }),
      deps,
    ))
      .status,
    403,
  );
  assertEquals(
    (await handleStudioRequest(post(ok, { host: "evil.example" }), deps))
      .status,
    403,
  );
  assertEquals(
    (await handleStudioRequest(post("not json"), deps)).status,
    400,
  );
  assertEquals(
    (await handleStudioRequest(post(JSON.stringify({ type: 1 })), deps)).status,
    400,
  );
  assertEquals(
    (await handleStudioRequest(post("x".repeat(70 * 1024)), deps)).status,
    413,
  );
  assertEquals(
    (await handleStudioRequest(post(ok, { origin: `http://${HOST}` }), deps))
      .status,
    200,
  );
});

Deno.test("studio: the page is told its base path, theme and pace", () => {
  const html = '<link href="/assets/studio.css"><head></head>';
  assertEquals(pageAt(html), html);
  const out = pageAt(html, "/studio", 'studio/"a"&<b>.css', 15);
  assert(out.includes('href="/studio/assets/studio.css"'));
  assert(out.includes('<meta name="stagecraft-base" content="/studio">'));
  assert(
    out.includes(
      '<meta name="stagecraft-theme" content="studio/&quot;a&quot;&amp;&lt;b&gt;.css">',
    ),
  );
  assert(out.includes('<meta name="stagecraft-poll" content="15">'));
});
