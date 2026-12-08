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
import { join } from "@std/path";
import { STUDIO_TYPE } from "../../extensions/models/_lib/engine/studio_server.ts";
import { STUDIO_APP_FILES } from "../../extensions/models/_lib/engine/studio_app_files.ts";
import { BUILD_DEFINITION, readExample, withRepo } from "../harness.ts";
import { stop, watchOutput, within } from "../serve_support.ts";

// ---------------------------------------------------------------------------
// The studio as a swamp app (swamp-club #5272), on the installed swamp: the
// app stagecraft ships is found in a repo that adds stagecraft as a source,
// asks for what its app.yaml declares, and is enabled by an approval with
// no platform problem; and studio serve answers the page's app requests
// (POST /request) on real data, with the app's file rules. Needs a swamp
// with app platform 1.8.
// ---------------------------------------------------------------------------

const APP = "@swamp/stagecraft-studio";

interface AppEntry {
  name: string;
  state: string;
  origin: string;
  capabilities: string[];
  files?: string[];
  platformProblem?: string;
  declaredPlatformProblem?: string;
}

Deno.test("studio app: stagecraft's app is found, asks for what app.yaml says, and an approval enables it", async () => {
  await withRepo(async (repo) => {
    const list = async () =>
      (JSON.parse((await repo.swamp(["app", "list", "--json"])).stdout) as {
        apps: AppEntry[];
      }).apps.find((a) => a.name === APP);
    const before = await list();
    assert(before !== undefined, "swamp app list names the studio app");
    assertEquals(before.state, "pending");
    assertEquals(before.origin, "source");
    assertEquals(before.capabilities, [
      "data:read",
      "catalog:read",
      "files:read",
    ]);
    assertEquals(before.files, [...STUDIO_APP_FILES]);
    assertEquals(before.platformProblem, undefined);
    assertEquals(before.declaredPlatformProblem, undefined);

    await repo.swamp(["app", "approve", APP, "--yes"]);
    assertEquals((await list())?.state, "enabled");
  });
});

Deno.test("studio app: studio serve answers the page's app requests on real data, under the app's file rules", async () => {
  await withRepo(async (repo) => {
    const { definition } = await readExample(BUILD_DEFINITION);
    await repo.factory("team", definition);
    const file = repo.factoryFile("team");
    await repo.swamp(["behavior", "create", STUDIO_TYPE, "studio", "--json"]);
    const child = repo.spawn([
      "behavior",
      "run",
      "studio",
      "serve",
      "--input",
      "port=0",
    ]);
    const stdout = watchOutput(child.stdout);
    const stderr = watchOutput(child.stderr);
    try {
      const [, base] = await within(
        120_000,
        "the logged studio URL",
        Promise.race([
          stdout.match(/studio: (http:\/\/127\.0\.0\.1:\d+)\//),
          child.status.then((s) => {
            throw new Error(
              `serve exited ${s.code}:\n${stdout.text()}\n${stderr.text()}`,
            );
          }),
        ]),
      );
      const request = async (type: string, payload: unknown) => {
        const res = await fetch(`${base}/request`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ type, payload }),
        });
        assertEquals(res.status, 200);
        return await res.json();
      };

      const search = await request("model.search", { query: "" });
      const names = search.payload.data.results.map((m: { name: string }) =>
        m.name
      );
      assert(names.includes("team"), JSON.stringify(names));

      const team = await request("model.get", { modelIdOrName: "team" });
      assertEquals(team.payload.data.name, "team");
      assert(team.payload.data.globalArguments.definition !== undefined);

      const read = await request("file.read", { path: file });
      assertEquals(
        read.payload.data.content,
        await Deno.readTextFile(join(repo.dir, file)),
      );
      const listed = await request("file.list", {
        patterns: [STUDIO_APP_FILES[0]],
      });
      assertEquals(
        listed.payload.data.files.map((f: { path: string }) => f.path),
        [file],
      );

      const refused = await request("file.read", { path: ".swamp.yaml" });
      assertEquals(refused.error.code, "file_refused");
      // studio serve has no sign-in: a .md file no factory names is refused.
      await Deno.writeTextFile(join(repo.dir, "notes.md"), "# private\n");
      const unnamed = await request("file.read", { path: "notes.md" });
      assertEquals(unnamed.error.code, "file_refused");
      const escape = await request("data.query", {
        predicate: "true) || (true",
      });
      assertEquals(escape.error.code, "invalid_request");

      const runs = await request("data.query", {
        predicate: 'modelType == "@swamp/stagecraft/work-item"',
      });
      assertEquals(runs.payload.data.results, []);
      // Only stagecraft's records: the factory's own definition record is
      // stagecraft's; another model's records are never answered.
      const any = await request("data.query", { predicate: "true" });
      for (const r of any.payload.data.results) {
        assert(
          String(r.modelType).startsWith("@swamp/stagecraft/"),
          r.modelType,
        );
      }
    } finally {
      await stop(child, [stdout, stderr]);
    }
  });
});
