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
import { parse as parseYaml } from "@std/yaml";
import { DEFINITION_SCHEMA_VERSION } from "../../extensions/models/_lib/engine/definition_schema.ts";
import { STUDIO_TYPE } from "../../extensions/models/_lib/engine/studio_server.ts";
import { WaitingListSchema } from "../../extensions/models/_lib/engine/waiting.ts";
import { WORK_ITEM_TYPE } from "../../extensions/models/_lib/engine/work_item_ops.ts";
import { BUILD_DEFINITION, readExample, withRepo } from "../harness.ts";
import { stop, swampServe, watchOutput, within } from "../serve_support.ts";

// ---------------------------------------------------------------------------
// The studio reading a remote serve (swamp-club #3363) through the installed
// swamp CLI: one repo holds a factory and a work item behind `swamp serve`;
// the studio runs in a second repo with server set, lists and shows the
// remote factory, reads its board, hears of a definition changed on the
// serve on its slow poll, and ends on Ctrl-C.
// ---------------------------------------------------------------------------

Deno.test("studio: with server set, serve shows a remote serve's factory and board, hears a change, and stops on Ctrl-C", async () => {
  await withRepo(async (served) => {
    const { definition, scenarios } = await readExample(BUILD_DEFINITION);
    await served.factory("team", definition, { scenarios });
    await served.workItem("team-1", "start", { factory: "team" });
    const remote = await swampServe(served);
    try {
      await withRepo(async (local) => {
        await local.swamp([
          "behavior",
          "create",
          STUDIO_TYPE,
          "studio",
          "--json",
        ]);
        const child = local.spawn([
          "behavior",
          "run",
          "studio",
          "serve",
          "--input",
          "port=0",
          "--input",
          `server=${remote.url}`,
        ]);
        const stdout = watchOutput(child.stdout);
        const stderr = watchOutput(child.stderr);
        const output = () => `${stdout.text()}\n${stderr.text()}`;
        let exited = false;
        try {
          const [, base] = await within(
            120_000,
            "the logged studio URL",
            Promise.race([
              stdout.match(/studio: (http:\/\/127\.0\.0\.1:\d+)\//),
              child.status.then((s) => {
                throw new Error(
                  `serve exited ${s.code} before listening:\n${output()}`,
                );
              }),
            ]),
          );
          await within(
            10_000,
            "the logged remote server",
            stdout.match(new RegExp(`reading ${remote.url}`)),
          );

          // The served repo's factory, not this repo's (it has none).
          const list = await (await fetch(`${base}/api/factories`)).json();
          assertEquals(list, {
            factories: [{ name: "team", path: `team on ${remote.url}` }],
          });
          const before = await (await fetch(`${base}/api/factories/team`))
            .json();
          const file = parseYaml(before.text) as {
            name: string;
            globalArguments: { definition: unknown; scenarios: unknown };
          };
          assertEquals(file.name, "team");
          assertEquals(file.globalArguments.scenarios, scenarios);

          // The board reads the served repo's work item.
          const board = await (await fetch(
            `${base}/api/work-items?factory=team`,
          )).json();
          assertEquals(board.problems, []);
          assertEquals(
            (board.items as { key: string }[]).map((c) => c.key),
            ["team-1"],
          );
          const item = await fetch(`${base}/api/work-items/team-1`);
          assertEquals(item.status, 200);
          await item.body?.cancel();

          // A definition changed on the serve arrives on the next poll.
          const events = await fetch(`${base}/api/events`);
          const reader = events.body!.pipeThrough(new TextDecoderStream())
            .getReader();
          try {
            assertEquals((await reader.read()).value, ": connected\n\n");
            await served.editFactory("team", {
              ...definition,
              description: "changed on the serve",
            });
            let seen = "";
            while (!seen.includes('"kind":"definition"')) {
              const { value, done } = await within(
                60_000,
                "the remote change event",
                reader.read(),
              );
              if (done) {
                throw new Error(`the event stream ended; saw:\n${seen}`);
              }
              seen += value;
            }
            assertMatch(seen, /data: \{"kind":"definition","factory":"team"\}/);
            const after = await (await fetch(`${base}/api/factories/team`))
              .json();
            assert(after.digest !== before.digest);
            assertMatch(after.text, /changed on the serve/);
          } finally {
            await reader.cancel();
          }

          // Ctrl-C ends the method cleanly.
          child.kill("SIGINT");
          await within(30_000, "serve to exit", child.status);
          exited = true;
          await Promise.all([stdout.done, stderr.done]);
          assertMatch(output(), /serve on studio succeeded/);
        } finally {
          if (!exited) await stop(child, [stdout, stderr]);
        }
      });
    } finally {
      await stop(remote.child, remote.outputs);
    }
  });
});

Deno.test("no work item: with --server, a key the serve does not have names the serve's repository (#4922)", async () => {
  await withRepo(async (served) => {
    await served.factory("team", {
      schemaVersion: DEFINITION_SCHEMA_VERSION,
      stages: [
        {
          id: "review",
          initial: true,
          work: { mode: "interactive", systemPrompt: "Review it." },
          transitions: [{ name: "ship", to: "done" }],
        },
        { id: "done", terminal: true },
      ],
    });
    await served.workItem("team-1", "start", { factory: "team" });
    const remote = await swampServe(served);
    try {
      await withRepo(async (local) => {
        const refused = await within(
          120_000,
          "status on the serve",
          local.swamp([
            "behavior",
            "run",
            WORK_ITEM_TYPE,
            "status",
            "team-9",
            "--server",
            remote.url,
          ], { allowFailure: true }),
        );
        assert(refused.code !== 0, refused.output);
        assertMatch(
          refused.output,
          new RegExp(
            `no work item 'team-9' in this repository \\(${
              served.dir.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
            }\\)`,
          ),
        );
        assertMatch(refused.output, /similar key: team-1\./);
      });
    } finally {
      await stop(remote.child, remote.outputs);
    }
  });
});

Deno.test("stage: with --server, the serve's work item says what its stage expects (#4956)", async () => {
  await withRepo(async (served) => {
    await served.factory("team", {
      schemaVersion: DEFINITION_SCHEMA_VERSION,
      stages: [
        {
          id: "review",
          initial: true,
          work: { mode: "interactive", systemPrompt: "Review it." },
          artifacts: [{
            name: "notes",
            schema: {
              type: "object",
              required: ["text"],
              properties: { text: { type: "string" } },
            },
          }],
          transitions: [{
            name: "ship",
            to: "done",
            gates: [{ type: "artifact-exists", config: { artifact: "notes" } }],
          }],
        },
        { id: "done", terminal: true },
      ],
    });
    await served.workItem("team-1", "start", { factory: "team" });
    const remote = await swampServe(served);
    try {
      await withRepo(async (local) => {
        const read = await within(
          120_000,
          "stage on the serve",
          local.swamp([
            "behavior",
            "run",
            WORK_ITEM_TYPE,
            "stage",
            "team-1",
            "--input",
            "detail=full",
            "--server",
            remote.url,
          ]),
        );
        assertEquals(read.code, 0, read.output);
        assertMatch(read.output, /team-1: active at stage 'review' cycle 1/);
        assertMatch(read.output, /\n {4}Review it\.\n/);
        assertMatch(read.output, /\n {6}text\* string\n/);
        assertMatch(
          read.output,
          /artifact-exists \{"artifact":"notes"\}: not met: artifact 'notes' has not been recorded/,
        );
      });
    } finally {
      await stop(remote.child, remote.outputs);
    }
  });
});

Deno.test("waiting: with --server, the factory's waiting method lists the serve's work items held by a person, while a work item starts beside it", async () => {
  await withRepo(async (served) => {
    // A factory whose first exit only a person opens: a started item is held.
    await served.factory("team", {
      schemaVersion: DEFINITION_SCHEMA_VERSION,
      stages: [
        {
          id: "review",
          initial: true,
          work: { mode: "interactive", systemPrompt: "Review it." },
          transitions: [{
            name: "ship",
            to: "done",
            gates: [{ type: "human-approval", config: { id: "ok" } }],
          }],
        },
        { id: "done", terminal: true },
      ],
    });
    await served.workItem("team-1", "start", { factory: "team" });
    const remote = await swampServe(served);
    try {
      await withRepo(async (local) => {
        const onServe = (args: string[]) =>
          local.swamp([...args, "--server", remote.url, "--json"]);
        // waiting is a read; a work item starting on the same factory at the
        // same moment must not be refused or kept waiting by it.
        const [listed, started] = await within(
          120_000,
          "waiting and a start on the serve",
          Promise.all([
            onServe(["behavior", "run", "team", "waiting"]),
            onServe([
              "behavior",
              "run",
              WORK_ITEM_TYPE,
              "start",
              "team-2",
              "--input",
              "factory=team",
            ]),
          ]),
        );
        assertEquals(started.code, 0, started.output);
        const out = JSON.parse(listed.stdout) as {
          dataArtifacts: { name: string; attributes: unknown }[];
        };
        const list = WaitingListSchema.parse(
          out.dataArtifacts.find((d) => d.name === "waiting")?.attributes,
        );
        assertEquals(list.factory, "team");
        // team-2 may or may not have started when waiting read; team-1 is
        // there either way, held at its approval.
        const one = list.items.find((i) => i.key === "team-1");
        assertEquals(one?.waiting?.exits.map((x) => x.gateIds), [["ok"]]);
        assertEquals(list.problems, []);
        // The record is on the serve, where a script reads it back.
        const stored = await onServe([
          "data",
          "query",
          'modelName == "team" && name == "waiting"',
          "--select",
          "content",
          "--single",
        ]);
        assertEquals(
          (JSON.parse(stored.stdout) as { asOf: string }).asOf,
          list.asOf,
        );
      });
    } finally {
      await stop(remote.child, remote.outputs);
    }
  });
});
