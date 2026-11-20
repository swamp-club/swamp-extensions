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

import { assert, assertEquals, assertNotEquals } from "@std/assert";
import { dirname, join } from "@std/path";
import { readExample, type SwampRepo, withRepo } from "../harness.ts";

// ---------------------------------------------------------------------------
// Included files (swamp-club #4937) through the installed swamp CLI: a
// factory whose prompts are files in the repository validates, starts and
// dispatches as its inline twin does; validate names every file it cannot
// include; a file edited after a start reaches new work items and a
// repinning reset, never a running one. Workers and serve are in
// includes_worker_test.ts.
// ---------------------------------------------------------------------------

const STARTER = new URL(
  "../../.claude/skills/stagecraft/references/examples/starter.yaml",
  import.meta.url,
);

type Definition = {
  stages: {
    id: string;
    work?: Record<string, unknown>;
  }[];
} & Record<string, unknown>;

/** The starter example's definition, inline as it ships. */
async function starter(): Promise<Definition> {
  return (await readExample(STARTER)).definition as Definition;
}

/** Write repo-relative files. */
async function writeFiles(repo: SwampRepo, files: Record<string, string>) {
  for (const [path, text] of Object.entries(files)) {
    await Deno.mkdir(dirname(join(repo.dir, path)), { recursive: true });
    await Deno.writeTextFile(join(repo.dir, path), text);
  }
}

/**
 * `definition` with every stage's systemPrompt, command and constraints moved
 * to prompts/<factory>/<stage>-<field>.md, and the files to write.
 */
function moveToFiles(definition: Definition, factory: string) {
  const moved = structuredClone(definition);
  const files: Record<string, string> = {};
  for (const stage of moved.stages) {
    for (const field of ["systemPrompt", "command", "constraints"]) {
      const text = stage.work?.[field];
      if (typeof text !== "string") continue;
      const path = `prompts/${factory}/${stage.id}-${field}.md`;
      files[path] = text;
      stage.work![field] = { file: path };
    }
  }
  return { moved, files };
}

/** The dispatch output with the work item's key and dispatch-specific names
 * taken out, to compare two work items' packets. */
function packetText(output: string, key: string): string {
  return output.replaceAll(key, "<key>")
    .split("\n")
    .filter((line) =>
      !/^\s*(expect:|open dispatch|Executing|Completed|\d{4}-\d\d-\d\d)/
        .test(line)
    )
    .join("\n");
}

async function dispatchText(repo: SwampRepo, key: string): Promise<string> {
  const resultDir = join(repo.dir, "results");
  await Deno.mkdir(resultDir, { recursive: true });
  const out = await repo.workItem(key, "dispatch", {
    resultDir,
    ...await repo.expected(key),
  });
  return packetText(out.output, key);
}

Deno.test("includes: a starter with its prompts in files validates, starts and dispatches as the inline one does", async () => {
  await withRepo(async (repo) => {
    const inline = await starter();
    const { moved, files } = moveToFiles(inline, "files");
    assert(Object.keys(files).length >= 3, Object.keys(files).join());
    await writeFiles(repo, files);
    await repo.factory("inline", inline);
    await repo.factory("files", moved);

    // swamp's own check of the factory takes the include form.
    await repo.swamp(["behavior", "validate", "files", "--json"]);
    const valid = await repo.factoryMethod("files", "validate");
    assert(valid.output.includes("factory 'files' is valid"), valid.output);
    assert(
      valid.output.includes(`${Object.keys(files).length} included file(s)`),
      valid.output,
    );

    await repo.workItem("in-1", "start", { factory: "inline" });
    const started = await repo.workItem("fi-1", "start", { factory: "files" });
    assert(started.output.includes("included file(s)"), started.output);
    assertEquals(
      (await repo.run("fi-1")).definition.digest,
      (await repo.run("in-1")).definition.digest,
      "the same text pins the same definition",
    );
    const pinned = await repo.data("fi-1", "definition");
    assertEquals(
      (pinned.sources as { path: string }[]).map((s) => s.path).sort(),
      Object.keys(files).sort(),
    );
    assertEquals((pinned.includes as { from: string }).from, "files");
    // Byte for byte the same, once the key and timestamps are taken out.
    assertEquals(
      await dispatchText(repo, "fi-1"),
      await dispatchText(repo, "in-1"),
    );
    // The factory's snapshot was taken, for workers.
    const snapshot = await repo.data("files", "snapshot");
    assertEquals(
      (snapshot.files as { path: string }[]).map((f) => f.path).sort(),
      Object.keys(files).sort(),
    );
  });
});

Deno.test("includes: validate names the stage, field and path of every file it cannot include", async () => {
  await withRepo(async (repo) => {
    const outside = await Deno.makeTempDir({ prefix: "stagecraft-outside-" });
    try {
      await Deno.writeTextFile(join(outside, "secret.md"), "secret\n");
      await writeFiles(repo, { "prompts/empty.md": "  \n" });
      await Deno.symlink(
        join(outside, "secret.md"),
        join(repo.dir, "prompts", "escape.md"),
      );
      const definition = await starter();
      const plan = definition.stages[0];
      plan.work!.systemPrompt = { file: "prompts/missing.md" };
      plan.work!.constraints = { file: "prompts/empty.md" };
      const second = definition.stages.find((s) =>
        s.work !== undefined &&
        s !== plan
      )!;
      second.work!.systemPrompt = { file: "prompts/escape.md" };
      second.work!.command = { file: "../outside.md" };
      await repo.factory("bad", definition);
      const failed = await repo.factoryMethod("bad", "validate", {
        allowFailure: true,
      });
      assertNotEquals(failed.code, 0);
      for (
        const line of [
          `stage '${plan.id}' systemPrompt (stages.0.work.systemPrompt) ` +
          "includes prompts/missing.md: there is no file there in the " +
          "repository",
          `stage '${plan.id}' constraints (stages.0.work.constraints) ` +
          "includes prompts/empty.md: it is empty",
          `stage '${second.id}' systemPrompt`,
          "includes prompts/escape.md: it resolves outside the repository " +
          "(through a symlink)",
          `stage '${second.id}' command`,
          "includes ../outside.md: the path may not have an empty, '.' or " +
          "'..' segment",
        ]
      ) {
        assert(failed.output.includes(line), `${line}\n---\n${failed.output}`);
      }
      // A start is refused the same way, and nothing is pinned.
      const refused = await repo.workItem(
        "bad-1",
        "start",
        { factory: "bad" },
        {
          allowFailure: true,
        },
      );
      assertNotEquals(refused.code, 0);
      assert(refused.output.includes("prompts/missing.md"), refused.output);
    } finally {
      await Deno.remove(outside, { recursive: true });
    }
  });
});

Deno.test("includes: a placeholder in a file is checked as inline, and filled at dispatch", async () => {
  await withRepo(async (repo) => {
    const definition = await starter();
    const plan = definition.stages[0];
    plan.work!.let = { ...(plan.work!.let as object ?? {}), who: "item.key" };
    plan.work!.systemPrompt = { file: "prompts/plan.md" };
    await writeFiles(repo, { "prompts/plan.md": "Plan for {{nobody}}.\n" });
    await repo.factory("team", definition);
    const failed = await repo.factoryMethod("team", "validate", {
      allowFailure: true,
    });
    assertNotEquals(failed.code, 0);
    assert(
      failed.output.includes("{{nobody}} is not a declared let value") &&
        failed.output.includes("(in prompts/plan.md)"),
      failed.output,
    );
    await writeFiles(repo, { "prompts/plan.md": "Plan for {{who}}.\n" });
    await repo.factoryMethod("team", "validate");
    await repo.workItem("team-1", "start", { factory: "team" });
    const dispatched = await dispatchText(repo, "team-1");
    assert(dispatched.includes("Plan for <key>."), dispatched);
  });
});

Deno.test("includes: stage shows a { file } prompt filled from the pinned text, as dispatch sends it, and names its file (#4956)", async () => {
  await withRepo(async (repo) => {
    const definition = await starter();
    const plan = definition.stages[0];
    plan.work!.let = { ...(plan.work!.let as object ?? {}), who: "item.key" };
    plan.work!.systemPrompt = { file: "prompts/plan.md" };
    await writeFiles(repo, {
      "prompts/plan.md": "Plan for {{who}}.\nName each file.\n",
    });
    await repo.factory("team", definition);
    await repo.workItem("team-1", "start", { factory: "team" });
    const rendered = "Plan for team-1.\nName each file.\n";
    const short = await repo.workItem("team-1", "stage");
    assert(
      short.output.includes(
        `  prompt: ${rendered.length} chars, from prompts/plan.md, rendered as dispatch would send it; detail=full prints it`,
      ),
      short.output,
    );
    // An edit after the start is not what the work item was pinned with.
    await writeFiles(repo, { "prompts/plan.md": "Edited after start.\n" });
    const full = await repo.workItem("team-1", "stage", { detail: "full" });
    assert(
      full.output.includes(
        "  prompt, from prompts/plan.md, rendered as dispatch would send it:\n" +
          "    Plan for team-1.\n    Name each file.\n",
      ),
      full.output,
    );
    assert(!full.output.includes("Edited after start."), full.output);
    await dispatchText(repo, "team-1");
    const sent = (await repo.run("team-1")).dispatches[0].prompt;
    assertEquals(sent, rendered);
    const after = await repo.workItem("team-1", "stage");
    assert(
      after.output.includes(
        `  prompt: ${rendered.length} chars, from prompts/plan.md, as sent with dispatch 1;`,
      ),
      after.output,
    );
  });
});

Deno.test("includes: a file edited after a start reaches a new work item and a repin, never the running one", async () => {
  await withRepo(async (repo) => {
    const definition = await starter();
    definition.stages[0].work!.systemPrompt = { file: "prompts/plan.md" };
    await writeFiles(repo, { "prompts/plan.md": "First wording.\n" });
    await repo.factory("team", definition);
    await repo.workItem("team-1", "start", { factory: "team" });

    await writeFiles(repo, { "prompts/plan.md": "Second wording.\n" });
    await repo.workItem("team-2", "start", { factory: "team" });

    const running = await dispatchText(repo, "team-1");
    assert(running.includes("First wording."), running);
    assert(!running.includes("Second wording."), running);
    const fresh = await dispatchText(repo, "team-2");
    assert(fresh.includes("Second wording."), fresh);

    const status = await repo.workItem("team-1", "status");
    assert(
      status.output.includes(
        "included file prompts/plan.md has changed since this work item " +
          "pinned it",
      ),
      status.output,
    );
    const current = await repo.workItem("team-2", "status");
    assert(!current.output.includes("included file"), current.output);

    await repo.workItem("team-1", "reset", {
      confirm: "reset",
      repin: "true",
      ...await repo.expected("team-1"),
    });
    const repinned = await dispatchText(repo, "team-1");
    assert(repinned.includes("Second wording."), repinned);
  });
});

Deno.test("includes: on a v3 datastore a start reads the files and brings the snapshot level", async () => {
  const store = await Deno.makeTempDir({ prefix: "stagecraft-v3-" });
  try {
    await withRepo(async (repo) => {
      await repo.swamp([
        "datastore",
        "setup",
        "filesystem",
        "--path",
        store,
        "--format",
        "3",
        "--json",
      ]);
      const definition = await starter();
      definition.stages[0].work!.systemPrompt = { file: "prompts/plan.md" };
      await writeFiles(repo, { "prompts/plan.md": "On v3.\n" });
      await repo.factory("team", definition);
      await repo.workItem("team-1", "start", { factory: "team" });
      assert((await dispatchText(repo, "team-1")).includes("On v3."));
      const snapshot = await repo.data("team", "snapshot");
      assertEquals(
        snapshot.files as { path: string; text: string }[],
        [{
          path: "prompts/plan.md",
          sha256: (snapshot.files as { sha256: string }[])[0].sha256,
          text: "On v3.\n",
        }] as unknown,
      );
    });
  } finally {
    await Deno.remove(store, { recursive: true }).catch(() => {});
  }
});
