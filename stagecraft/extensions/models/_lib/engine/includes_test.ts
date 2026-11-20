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
import { digestOf } from "./canonical.ts";
import {
  DEFINITION_SCHEMA_VERSION,
  parseDefinition,
} from "./definition_schema.ts";
import { memoryRepo } from "./fake_swamp.ts";
import { type IncludeFiles, readIncludeTexts } from "./include_files.ts";
import {
  applyIncludes,
  decodeInclude,
  includeRefs,
  type IncludeText,
  namingFiles,
  stubIncludes,
  textInclude,
} from "./includes.ts";
import { MAX_REF_BYTES, repoPathProblem } from "./repo_paths.ts";

const PLAN = "Plan {{goal}} in steps.\n";
const CHECKS = "Run the tests.\n";

/** A definition whose plan stage's prompt and constraints are `prompt` and
 * `constraints`, inline text or includes. */
function definition(
  prompt: unknown,
  constraints: unknown = "Keep it short.",
  skills: unknown[] = ["planning"],
) {
  return {
    schemaVersion: DEFINITION_SCHEMA_VERSION,
    stages: [
      {
        id: "plan",
        initial: true,
        work: {
          mode: "dispatch",
          systemPrompt: prompt,
          constraints,
          skills,
          let: { goal: "item.title" },
        },
        transitions: [{ name: "done", to: "done" }],
      },
      { id: "done", terminal: true },
    ],
  };
}

const ok = (text: string): IncludeText => textInclude(text);

/** IncludeFiles over an in-memory repo. */
function memoryFiles(repo: ReturnType<typeof memoryRepo>): IncludeFiles {
  return {
    realPath: (path) => repo.files.realPath(path),
    async stat(path) {
      const kind = await repo.files.lstat(path);
      if (kind === null) return null;
      const text = kind.isFile ? await repo.files.readTextFile(path) : "";
      return {
        isFile: kind.isFile,
        size: new TextEncoder().encode(text).length,
      };
    },
    readFile: async (path) =>
      new TextEncoder().encode(await repo.files.readTextFile(path)),
  };
}

Deno.test("includes: a file's text pins exactly what the same text inline pins", async () => {
  const inline = parseDefinition(definition(PLAN, CHECKS));
  const raw = definition({ file: "prompts/plan.md" }, {
    file: "./prompts/checks.md",
  });
  const applied = applyIncludes(
    raw,
    new Map([["prompts/plan.md", ok(PLAN)], ["prompts/checks.md", ok(CHECKS)]]),
  );
  assertEquals(applied.problems, []);
  const included = parseDefinition(applied.definition);
  assert(inline.ok && included.ok);
  assertEquals(await digestOf(included.value), await digestOf(inline.value));
  assertEquals(applied.sources.map((s) => [s.at, s.stage, s.field, s.path]), [
    ["stages.0.work.systemPrompt", "plan", "systemPrompt", "prompts/plan.md"],
    ["stages.0.work.constraints", "plan", "constraints", "prompts/checks.md"],
  ]);
  const plan = textInclude(PLAN);
  assert(plan.ok);
  assertEquals(applied.sources[0].sha256, plan.sha256);
  // The input is left as written.
  assertEquals(raw.stages[0].work?.systemPrompt, { file: "prompts/plan.md" });
});

Deno.test("includes: a bare path string is a pointer, not an include", () => {
  const raw = definition("prompts/plan.md");
  assertEquals(includeRefs(raw), []);
  const applied = applyIncludes(raw, new Map());
  assertEquals(applied.problems, []);
  assertEquals(
    (applied.definition as typeof raw).stages[0].work?.systemPrompt,
    "prompts/plan.md",
  );
});

Deno.test("includes: a skill read from a file becomes its path and text; a named one stays a name", () => {
  const raw = definition(PLAN, CHECKS, ["planning", { file: "skills/s.md" }]);
  const applied = applyIncludes(
    raw,
    new Map([["skills/s.md", ok("Do it well.\n")]]),
  );
  assertEquals(applied.problems, []);
  const parsed = parseDefinition(applied.definition);
  assert(parsed.ok, JSON.stringify(parsed));
  assertEquals(parsed.value.stages[0].work?.skills, [
    "planning",
    { file: "skills/s.md", text: "Do it well.\n" },
  ]);
  assertEquals(applied.sources.map((s) => [s.field, s.skill]), [["skills", 1]]);
});

Deno.test("includes: each problem names the stage, the field and the path", () => {
  const raw = definition(
    { file: "prompts/missing.md" },
    { file: "../outside.md" },
    [{ file: "/etc/passwd" }, { file: ".git/config" }],
  );
  const applied = applyIncludes(
    raw,
    new Map([["prompts/missing.md", {
      ok: false,
      problem: "there is no file there in the repository",
    }]]),
  );
  assertEquals(applied.problems, [
    "stage 'plan' systemPrompt (stages.0.work.systemPrompt) includes " +
    "prompts/missing.md: there is no file there in the repository",
    "stage 'plan' constraints (stages.0.work.constraints) includes " +
    "../outside.md: the path may not have an empty, '.' or '..' segment, " +
    "so it stays inside the repository",
    "stage 'plan' skills[0] (stages.0.work.skills.0) includes /etc/passwd: " +
    "the path must be relative to the repository, not absolute",
    "stage 'plan' skills[1] (stages.0.work.skills.1) includes .git/config: " +
    "the path may not go through .git or .swamp",
  ]);
  assertEquals(applied.sources, []);
});

Deno.test("includes: a wrong-shaped include is refused, and text is never written", () => {
  const raw = definition(
    { file: "a.md", lines: 3 },
    { file: 7 },
    [{ file: "s.md", text: "pretend" }],
  );
  const applied = applyIncludes(raw, new Map());
  assertEquals(applied.problems, [
    "stage 'plan' (stages.0.work.systemPrompt): an include is " +
    "{ file: <path> } and nothing else (not lines)",
    "stage 'plan' (stages.0.work.constraints): file must be a path, " +
    "written { file: <path> }",
    "stage 'plan' (stages.0.work.skills.0): text is filled in from the file " +
    "when a work item starts; write { file: <path> } only",
  ]);
});

Deno.test("includes: placeholders in a file are checked as they are inline, and the error names the file", () => {
  const raw = definition({ file: "prompts/plan.md" });
  const applied = applyIncludes(
    raw,
    new Map([["prompts/plan.md", ok("Plan {{missing}}.\n")]]),
  );
  const parsed = parseDefinition(applied.definition);
  assert(!parsed.ok);
  const errors = namingFiles(parsed.errors, applied.sources);
  assert(
    errors.some((e) =>
      e.startsWith(
        "stages.0.work.systemPrompt: {{missing}} is not a " +
          "declared let value",
      ) && e.endsWith("(in prompts/plan.md)")
    ),
    errors.join("\n"),
  );
});

Deno.test("includes: ${{ in a file is refused as it is inline", () => {
  const applied = applyIncludes(
    definition({ file: "p.md" }),
    new Map([["p.md", ok("Use ${{ env.X }}.\n")]]),
  );
  const parsed = parseDefinition(applied.definition);
  assert(!parsed.ok);
  assert(
    namingFiles(parsed.errors, applied.sources).some((e) =>
      e.includes("stages.0.work.systemPrompt") && e.endsWith("(in p.md)")
    ),
  );
});

Deno.test("includes: stubbing stands each include in for empty text, so the shape checks with no file read", () => {
  const raw = definition({ file: "p.md" }, CHECKS, [{ file: "s.md" }]);
  const stubbed = stubIncludes(raw) as ReturnType<typeof definition>;
  assertEquals(stubbed.stages[0].work?.systemPrompt, "");
  assertEquals(stubbed.stages[0].work?.skills, [{ file: "s.md", text: "" }]);
  assert(parseDefinition(stubbed).ok);
  // Nothing to stub: the same value back.
  const plain = definition(PLAN);
  assertEquals(stubIncludes(plain), plain);
});

Deno.test("includes: a file's bytes must be UTF-8 text, not empty and not too large; a BOM is dropped", () => {
  const bytes = (text: string) => new TextEncoder().encode(text);
  const bom = decodeInclude(
    new Uint8Array([0xef, 0xbb, 0xbf, ...bytes("Hi\n")]),
  );
  assert(bom.ok);
  assertEquals(bom.text, "Hi\n");
  assertEquals(decodeInclude(new Uint8Array([0xff, 0xfe, 0x41])), {
    ok: false,
    problem: "it is not UTF-8 text",
  });
  assertEquals(decodeInclude(bytes("  \n\t\n")), {
    ok: false,
    problem: "it is empty",
  });
  assertEquals(decodeInclude(bytes("a\u0000b")), {
    ok: false,
    problem: "it is not a text file",
  });
  assertEquals(decodeInclude(new Uint8Array(MAX_REF_BYTES + 1).fill(65)), {
    ok: false,
    problem: "it is larger than 256 KB",
  });
  // Text is kept byte for byte otherwise: trailing spaces and newlines too.
  const kept = decodeInclude(bytes("Plan.  \n\n"));
  assert(kept.ok);
  assertEquals(kept.text, "Plan.  \n\n");
});

Deno.test("includes: a path is relative, inside the repository and outside .git and .swamp", () => {
  assertEquals(repoPathProblem("prompts/plan.md"), null);
  assertEquals(repoPathProblem("./prompts/plan.md"), null);
  assertEquals(repoPathProblem("plan"), null);
  assert(repoPathProblem("") !== null);
  assert(repoPathProblem("a/../b.md") !== null);
  assert(repoPathProblem("a//b.md") !== null);
  assert(repoPathProblem("C:/x.md") !== null);
  assert(repoPathProblem("a\\b.md") !== null);
  assert(repoPathProblem(".swamp/data/x") !== null);
});

Deno.test("includes: reading from the repository follows symlinks, and refuses one that leaves it", async () => {
  const repo = memoryRepo("/repo");
  repo.write("prompts/plan.md", PLAN);
  repo.write("/elsewhere/secret.md", "secret\n");
  repo.symlink("prompts/linked.md", "plan.md");
  repo.symlink("prompts/escape.md", "/elsewhere/secret.md");
  repo.symlink("prompts/hidden.md", "/repo/.swamp/x.md");
  repo.write(".swamp/x.md", "x\n");
  repo.write("prompts/empty.md", "\n");
  const refs = includeRefs(
    definition({ file: "prompts/linked.md" }, { file: "prompts/escape.md" }, [
      { file: "prompts/hidden.md" },
      { file: "prompts/none.md" },
      { file: "prompts/empty.md" },
      { file: "prompts" },
    ]),
  );
  const texts = await readIncludeTexts(refs, "/repo", memoryFiles(repo));
  assertEquals(texts.get("prompts/linked.md"), textInclude(PLAN));
  assertEquals(texts.get("prompts/escape.md"), {
    ok: false,
    problem: "it resolves outside the repository (through a symlink)",
  });
  assertEquals(texts.get("prompts/hidden.md"), {
    ok: false,
    problem: "it resolves into .git or .swamp",
  });
  assertEquals(texts.get("prompts/none.md"), {
    ok: false,
    problem: "there is no file there in the repository",
  });
  assertEquals(texts.get("prompts/empty.md"), {
    ok: false,
    problem: "it is empty",
  });
  assertEquals(texts.get("prompts"), {
    ok: false,
    problem: "it is not a file",
  });
});
