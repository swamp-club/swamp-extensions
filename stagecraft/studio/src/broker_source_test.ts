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

import { assert, assertEquals, assertRejects } from "@std/assert";
import {
  brokerQuery,
  type BrokerRequest,
  BrokerSource,
  fileId,
  NO_FILE_DIR,
  themePath,
} from "./broker_source.ts";
import { memoryRepo } from "../../extensions/models/_lib/engine/fake_swamp.ts";
import { answerAppRequest } from "../../extensions/models/_lib/engine/studio_requests.ts";
import type { StudioEvent } from "../../extensions/models/_lib/engine/studio_server.ts";
import { FACTORY_TYPE } from "../../extensions/models/_lib/engine/work_item_ops.ts";
import { DEFINITION_SCHEMA_VERSION } from "../../extensions/models/_lib/engine/definition_schema.ts";

// The studio's reads as a swamp app. The page's source runs against studio
// serve's own answers to app requests (studio_requests.ts) on an in-memory
// repo, so these hold the page and studio serve to each other.

const TEAM_FILE = "models/@swamp/stagecraft/factory/team.yaml";
const STUDIO_CSS = await Deno.readTextFile(
  new URL("./studio.css", import.meta.url),
);
const teamText = (extra = "") =>
  [
    "type: '@swamp/stagecraft/factory'",
    "id: id-team",
    "name: team",
    "globalArguments:",
    "  definition:",
    `    schemaVersion: ${DEFINITION_SCHEMA_VERSION}`,
    "    stages:",
    "      - id: plan",
    "        initial: true",
    "        work:",
    "          mode: dispatch",
    "          constraints: docs/constraints.md",
    "          skills: [review]",
    extra,
  ].join("\n");

interface Model {
  id: string;
  name: string;
  type: string;
  globalArguments: Record<string, unknown>;
}

function setup(visible?: () => boolean) {
  const repo = memoryRepo();
  repo.write(TEAM_FILE, teamText());
  repo.write("docs/constraints.md", "# Constraints\n");
  repo.write(".claude/skills/review/SKILL.md", "# Review\n");
  const models: Model[] = [
    {
      id: "id-team",
      name: "team",
      type: FACTORY_TYPE,
      // As swamp gives it: the definition the file holds.
      globalArguments: {
        definition: {
          stages: [{
            id: "plan",
            work: { constraints: "docs/constraints.md" },
          }],
        },
      },
    },
    {
      id: "id-kept",
      name: "kept",
      type: FACTORY_TYPE,
      globalArguments: { definition: { stages: [] } },
    },
  ];
  const calls: string[] = [];
  let refuseFiles = false;
  const request: BrokerRequest = async (type, payload) => {
    calls.push(type);
    if (refuseFiles && type.startsWith("file.")) {
      throw Object.assign(new Error("no grant"), { code: "permission_denied" });
    }
    const reply = await answerAppRequest(
      {
        repoDir: repo.dir,
        fs: repo.appFs,
        query: () => Promise.resolve([]),
        factories: {
          findAllGlobal: () =>
            Promise.resolve(
              models.map((m) => ({
                type: m.type,
                definition: {
                  id: m.id,
                  name: m.name,
                  globalArguments: m.globalArguments,
                },
              })),
            ),
          getPath: () => {
            throw new Error("not asked");
          },
        },
      },
      type,
      payload ?? {},
    );
    if (!reply.ok) {
      throw Object.assign(new Error(reply.message), { code: reply.code });
    }
    return reply.payload;
  };
  const source = new BrokerSource(request, {
    builtinCss: STUDIO_CSS,
    timers: false,
    visible,
  });
  const events: StudioEvent[] = [];
  source.subscribe((e) => events.push(e));
  return {
    repo,
    models,
    calls,
    source,
    events,
    refuseFiles: () => (refuseFiles = true),
  };
}

const json = async (res: Response) => {
  assertEquals(res.status, 200, await res.clone().text());
  return await res.json();
};

Deno.test("broker query: every match, a sorted page at a time", async () => {
  const sent: Record<string, unknown>[] = [];
  const pages = [
    { results: [1, 2], nextCursor: "c1", limited: true },
    { results: [3], limited: false },
  ];
  const query = brokerQuery((_type, payload) => {
    sent.push(payload!);
    return Promise.resolve({ data: pages[sent.length - 1] });
  });
  assertEquals(await query('name == "run"'), [1, 2, 3]);
  assertEquals(sent[0].sort, { field: "createdAt", direction: "asc" });
  assertEquals(sent[0].cursor, undefined);
  assertEquals(sent[1].cursor, "c1");
});

Deno.test("broker query: a projection's values or rows; a capped reply with no cursor is refused", async () => {
  const scalar = brokerQuery(() =>
    Promise.resolve({ data: { projected: { shape: "scalar", values: ["a"] } } })
  );
  assertEquals(await scalar("p", "modelName"), ["a"]);
  const rows = brokerQuery(() =>
    Promise.resolve({
      data: { projected: { shape: "list", rows: [["a", 1]] } },
    })
  );
  assertEquals(await rows("p", "[modelName, version]"), [["a", 1]]);
  const capped = brokerQuery(() =>
    Promise.resolve({ data: { results: [1], limited: true } })
  );
  await assertRejects(() => capped("p"), Error, "no cursor");
});

Deno.test("broker source: factories carry their files, tied by id; one with no file shows swamp's definition", async () => {
  const { source } = setup();
  const list = await json(await source.get("/api/factories"));
  assertEquals(list.factories, [
    { name: "kept", path: `${NO_FILE_DIR}/kept.yaml` },
    { name: "team", path: TEAM_FILE },
  ]);
  const team = await json(await source.get("/api/factories/team"));
  assertEquals(team.path, TEAM_FILE);
  assertEquals(team.text, teamText());
  const kept = await json(await source.get("/api/factories/kept"));
  assert(kept.text.includes("rebuilt, not the file"), kept.text);
  assert(kept.text.includes("name: kept"), kept.text);
});

Deno.test("broker source: the files a definition names, read through file requests", async () => {
  const { source } = setup();
  const prompt = await json(
    await source.get("/api/factories/team/refs/plan/constraints"),
  );
  assertEquals(prompt, {
    path: "docs/constraints.md",
    text: "# Constraints\n",
  });
  const skill = await json(
    await source.get("/api/factories/team/skills/review"),
  );
  assertEquals(skill.path, ".claude/skills/review/SKILL.md");
});

Deno.test("broker source: with file reads refused, factories show swamp's definitions", async () => {
  const { source, refuseFiles } = setup();
  refuseFiles();
  const list = await json(await source.get("/api/factories"));
  assertEquals(list.factories.map((f: { path: string }) => f.path), [
    `${NO_FILE_DIR}/kept.yaml`,
    `${NO_FILE_DIR}/team.yaml`,
  ]);
  const prompt = await source.get("/api/factories/team/refs/plan/constraints");
  assertEquals(prompt.status, 404);
});

Deno.test("broker source: requests share one listing until the next relist", async () => {
  const { source, calls } = setup();
  await source.get("/api/factories");
  await source.get("/api/factories/team");
  assertEquals(calls.filter((c) => c === "model.search").length, 1);
  await source.relist();
  assertEquals(calls.filter((c) => c === "model.search").length, 2);
});

Deno.test("broker source: an unchanged file is not sent again", async () => {
  const { source, calls } = setup();
  await source.get("/api/factories/team");
  const reads = calls.filter((c) => c === "file.read").length;
  const again = await json(await source.get("/api/factories/team"));
  assertEquals(again.text, teamText());
  // Read again, with its digest: serve answers unchanged and the page keeps
  // the text it had.
  assert(calls.filter((c) => c === "file.read").length > reads);
});

Deno.test("broker source: a relist tells the page of a new factory and a changed file", async () => {
  const { source, events, models, repo } = setup();
  await source.start();
  assertEquals(events, []);
  models.push({
    id: "id-new",
    name: "new",
    type: FACTORY_TYPE,
    globalArguments: {},
  });
  await source.relist();
  assertEquals(events, [{ kind: "factories" }]);
  events.length = 0;
  repo.write(TEAM_FILE, teamText("    # a longer file"));
  await source.relist();
  assertEquals(events, [{ kind: "definition", factory: "team" }]);
});

Deno.test("broker source: a repo's first factory is told to the page", async () => {
  const { source, events, models } = setup();
  const kept = models.splice(0);
  await source.start();
  assertEquals(events, []);
  models.push(...kept);
  await source.relist();
  assertEquals(events, [{ kind: "factories" }]);
});

Deno.test("broker source: a hidden page reads no work items, and reads them when shown", async () => {
  let visible = true;
  const { source, calls } = setup(() => visible);
  await source.start();
  await json(await source.get("/api/work-items?factory=team"));
  visible = false;
  calls.length = 0;
  await source.tick();
  assertEquals(calls, []);
  visible = true;
  await source.shown();
  assertEquals(calls.includes("data.query"), true);
  calls.length = 0;
  await source.shown();
  assertEquals(calls, []);
});

Deno.test("broker source: the repo theme is the studio model's, read through file requests", async () => {
  const { source, events, models, repo } = setup();
  repo.write("studio/theme.css", ":root { --accent: #2255aa; }\n");
  models.push({
    id: "id-studio",
    name: "studio",
    type: "@swamp/stagecraft/studio",
    globalArguments: { theme: "studio/theme.css" },
  });
  await source.start();
  const first = source.theme();
  assertEquals(first?.report.path, "studio/theme.css");
  assertEquals(first?.report.applied, true);
  repo.write("studio/theme.css", ":root { --accent: #aa2255; }\n");
  await source.relist();
  assert(events.some((e) => e.kind === "theme"));
  const report = await json(await source.get("/api/theme"));
  assertEquals(report.digest, source.theme()?.digest);
});

Deno.test("broker source: helpers", () => {
  assertEquals(fileId("type: x\nid: 'abc-1'\nname: n\n"), "abc-1");
  assertEquals(fileId("name: n\n"), null);
  assertEquals(
    themePath([
      {
        id: "2",
        name: "b",
        type: "@swamp/stagecraft/studio",
        globalArguments: { theme: "b.css" },
      },
      {
        id: "1",
        name: "a",
        type: "@swamp/stagecraft/studio",
        globalArguments: {},
      },
    ]),
    "b.css",
  );
});
