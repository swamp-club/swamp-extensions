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
import { parse as parseYaml, stringify as stringifyYaml } from "@std/yaml";
import {
  FAKE_TOKEN,
  ISSUE_UUID,
  linearFake,
} from "../../extensions/models/_lib/tracker/backends/linear_fake.ts";
import { trackedDefinition } from "../../extensions/models/_lib/tracker/core/test_support.ts";
import { BUILTIN_TYPE } from "../../extensions/models/_lib/tracker/backends/builtin.ts";
import { LINEAR_TYPE } from "../../extensions/models/_lib/tracker/backends/linear.ts";
import { WORK_ITEM_TYPE } from "../../extensions/models/_lib/engine/tracker.ts";
import { type SwampRepo, withRepo } from "../harness.ts";

// ---------------------------------------------------------------------------
// A rebind on the real engine (swamp-club #3292): a work item started on the
// built-in tracker moves to Linear (the fake) through the shipped rebind
// workflow. The built-in ticket gets a note naming where the work went, the
// Linear issue a note naming where it came from and the work from there, and
// there is one work item throughout. Set REBIND_EVIDENCE to a file path to
// have the run written out there.
// ---------------------------------------------------------------------------

async function setArgs(
  repo: SwampRepo,
  type: string,
  name: string,
  args: Record<string, unknown>,
): Promise<void> {
  const { stdout } = await repo.swamp([
    "behavior",
    "create",
    type,
    name,
    "--json",
  ]);
  const path = (JSON.parse(stdout) as { path: string }).path;
  const definition = parseYaml(await Deno.readTextFile(path)) as Record<
    string,
    unknown
  >;
  definition.globalArguments = args;
  await Deno.writeTextFile(path, stringifyYaml(definition));
}

/** Run a shipped workflow; a failed run throws with its output. */
async function workflow(
  repo: SwampRepo,
  name: string,
  inputs: Record<string, string>,
) {
  return await repo.swamp([
    "workflow",
    "run",
    `@swamp/stagecraft/${name}`,
    ...Object.entries(inputs).flatMap(([k, v]) => ["--input", `${k}=${v}`]),
    "--json",
  ]);
}

/** The built-in ticket's comments, oldest first. */
async function boardComments(repo: SwampRepo, id: string): Promise<string[]> {
  const names = Object.keys(await repo.versions("board")).filter((n) =>
    n.startsWith(`comment-${id}-`)
  );
  const comments = await Promise.all(names.map((n) => repo.data("board", n)));
  return comments
    .sort((a, b) => String(a.at).localeCompare(String(b.at)))
    .map((c) => String(c.body).split("\n")[0]);
}

Deno.test("rebind: a work item moves from the built-in tracker to Linear; each ticket gets its note, and one work item carries on", async () => {
  const fake = linearFake();
  try {
    await withRepo(async (repo) => {
      await setArgs(repo, BUILTIN_TYPE, "board", {
        prefix: "ops",
        statuses: ["open", "in_progress", "in_review", "shipped"],
        types: ["bug", "feature"],
      });
      await repo.swamp(["vault", "create", "local_encryption", "secrets"]);
      await repo.swamp(["vault", "put", "secrets", "linear-token", FAKE_TOKEN]);
      await setArgs(repo, LINEAR_TYPE, "linear", {
        apiToken: "${{ vault.get(secrets, linear-token) }}",
        apiUrl: fake.url,
        statuses: {
          in_progress: "In Progress",
          in_review: "In Review",
          shipped: "Done",
        },
      });
      await repo.factory("tracked", trackedDefinition(), { tracker: "board" });

      // Work starts on the built-in tracker, from a ticket.
      await workflow(repo, "create", {
        tracker: "board",
        title: "Rotate the pager",
        type: "feature",
      });
      const id = "ops-1";
      await workflow(repo, "claim", {
        tracker: "board",
        issue: id,
        factory: "tracked",
      });
      const key = String((await repo.data("board", `ticket-${id}`)).key);
      await repo.workItem(key, "start", {
        factory: "tracked",
        externalRefs: JSON.stringify({ builtin: id, "builtin.display": id }),
      });
      await workflow(repo, "publish", { tracker: "board", workItem: key });
      assertEquals(await boardComments(repo, id), [
        `**${key}** started in factory \`tracked\`, at stage **write**.`,
      ]);

      // The team moves the factory to Linear, then the work in flight.
      const file = join(repo.dir, repo.factoryFile("tracked"));
      const model = parseYaml(await Deno.readTextFile(file)) as {
        globalArguments: Record<string, unknown>;
      };
      model.globalArguments.tracker = "linear";
      model.globalArguments.definition = {
        ...trackedDefinition(),
        tracker: { kind: "linear" },
      };
      await Deno.writeTextFile(file, stringifyYaml(model));
      await repo.factoryMethod("tracked", "validate");
      const rebound = await workflow(repo, "rebind", {
        tracker: "linear",
        workItem: key,
        issue: "GW-16",
        reason: "the team moved to Linear",
        ...await repo.expected(key),
      });

      const run = await repo.run(key);
      assertEquals(run.tracker, { instance: "linear", kind: "linear" });
      assertEquals(run.externalRefs, {
        linear: ISSUE_UUID,
        "linear.display": "GW-16",
      });
      const oldNotes = await boardComments(repo, id);
      assertEquals(oldNotes, [
        `**${key}** started in factory \`tracked\`, at stage **write**.`,
        `**${key}** moved to tracker \`linear\` (GW-16); its updates ` +
        "continue there.",
      ]);
      assertEquals(
        fake.comments.map((c) => c.body.split("\n")[0]),
        [
          `**${key}** continued here from tracker \`board\` (${id}), at ` +
          "stage **write**.",
        ],
      );
      assertEquals(fake.issues[0].stateId, "state-progress");

      // The work goes on, and reaches Linear only: the advance publishes it
      // there itself (swamp-club #4916), so neither tracker is behind, and
      // the publishes after it deliver nothing new.
      const advanced = await repo.workItem(key, "advance", {
        transition: "submit",
        ...await repo.expected(key),
      });
      assert(
        advanced.output.includes("published to tracker 'linear'"),
        advanced.output,
      );
      assert(!advanced.output.includes("tracker 'board'"), advanced.output);
      const status = await repo.workItem(key, "status");
      assert(!status.output.includes("tracker 'linear'"), status.output);
      assert(!status.output.includes("tracker 'board'"), status.output);
      await workflow(repo, "publish", { tracker: "linear", workItem: key });
      await workflow(repo, "publish", { tracker: "board", workItem: key });
      assertEquals(await boardComments(repo, id), oldNotes);
      const newNotes = fake.comments.map((c) => c.body.split("\n")[0]);
      assertEquals(newNotes.slice(1), [
        `**${key}** entered **review** (cycle 1) by \`submit\`.`,
        `**${key}** is waiting on a person in **review**:`,
      ]);
      assertEquals(fake.issues[0].stateId, "state-review");

      // Each ticket's index: the Linear issue names the work item, settled;
      // the built-in ticket still names it, and claim there finds it moved.
      const index = await repo.data("linear", `ticket-${ISSUE_UUID}`);
      assertEquals([index.key, index.adopting], [key, undefined]);
      assertEquals((await repo.data("board", `ticket-${id}`)).key, key);
      // By the method, whose summary its output carries.
      const oldClaim = await repo.swamp([
        "behavior",
        "run",
        "board",
        "claim",
        "--input",
        `issue=${id}`,
        "--input",
        "dryRun=true",
      ]);
      assert(
        oldClaim.output.includes("has finished or moved"),
        oldClaim.output,
      );
      const newClaim = await repo.swamp([
        "behavior",
        "run",
        "linear",
        "claim",
        "--input",
        "issue=GW-16",
      ]);
      assert(
        newClaim.output.includes(`already started: '${key}'`),
        newClaim.output,
      );

      // One work item throughout.
      const { stdout } = await repo.swamp([
        "data",
        "query",
        `modelType == "${WORK_ITEM_TYPE}" && name == "run"`,
        "--select",
        "modelName",
        "--json",
      ]);
      const parsed = JSON.parse(stdout) as unknown;
      const rows = Array.isArray(parsed) ? parsed : Object.values(
        parsed as Record<string, unknown>,
      ).find(Array.isArray) ?? [];
      const names = new Set(
        (rows as unknown[]).map((r) =>
          typeof r === "string" ? r : String(
            (r as Record<string, unknown>).modelName ??
              (r as Record<string, unknown>).content ?? JSON.stringify(r),
          )
        ),
      );
      assertEquals(names.size, 1, [...names].join(", "));

      const evidence = Deno.env.get("REBIND_EVIDENCE");
      if (evidence !== undefined) {
        await Deno.writeTextFile(
          evidence,
          [
            `# Rebind ${key}: built-in ${id} -> Linear GW-16`,
            "",
            "## rebind workflow output (tail)",
            "",
            "```",
            rebound.output.split("\n").slice(-25).join("\n"),
            "```",
            "",
            `## Built-in ticket ${id}: comments`,
            "",
            ...oldNotes.map((n) => `- ${n}`),
            "",
            "## Linear issue GW-16 (fake): comments",
            "",
            ...newNotes.map((n) => `- ${n}`),
            "",
            `Linear issue state: ${fake.issues[0].stateId}`,
            "",
            "## Ticket index",
            "",
            `- board ticket-${id}: ${
              JSON.stringify(await repo.data("board", `ticket-${id}`))
            }`,
            `- linear ticket-${ISSUE_UUID}: ${JSON.stringify(index)}`,
            "",
            "## claim on each ticket",
            "",
            "```",
            oldClaim.output.split("\n").filter((l) => l.includes("work item"))
              .join("\n"),
            newClaim.output.split("\n").filter((l) =>
              l.includes("already started")
            ).join("\n"),
            "```",
            "",
            `## Work items in the repo: ${[...names].join(", ")}`,
            "",
            "## The run's journal",
            "",
            ...(await repo.run(key)).journal.map((e) =>
              `- ${e.type}${
                e.type === "rebound"
                  ? `: ${e.from.tracker.instance} -> ${e.to.tracker.instance}`
                  : ""
              } (stage ${e.stage})`
            ),
            "",
          ].join("\n"),
        );
      }
    });
  } finally {
    await fake.close();
  }
});
