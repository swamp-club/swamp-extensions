// Copyright (C) 2026 Elder Swamp Club, Inc.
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
import { fromFileUrl, join } from "@std/path";

const FACTORY = fromFileUrl(new URL("../../", import.meta.url));

const RULE = /\bblocking`?\s*==\s*0/;

/**
 * The lines with a rule on `blocking == 0` that would take a check that did
 * not report, or could not run, for a clean one. The rest of a rule is near it.
 */
function gaps(text: string): number[] {
  const lines = text.split("\n");
  return lines.flatMap((line, at) => {
    if (!RULE.test(line)) return [];
    const near = lines.slice(Math.max(0, at - 3), at + 8).join("\n");
    const isClean = /\bmissingVerifiers\b/.test(near) &&
      /\berrored\b/.test(near);
    const isNamed = /\bverifiers(\["[^"]+"\]|\.\w+)\s*==\s*"pass"/.test(near);
    return isClean || isNamed ? [] : [at + 1];
  });
}

/** What people copy: every README and manifest, and the example processes. */
async function* examples(dir: string): AsyncGenerator<string> {
  for await (const { name, isDirectory } of Deno.readDir(dir)) {
    const path = join(dir, name);
    if (isDirectory) {
      if (!["_shared", "_lib", "node_modules"].includes(name)) {
        yield* examples(path);
      }
    } else if (
      /\.(md|yaml)$/.test(name) ||
      path.includes("/integration/") && /(?<!_test)\.ts$/.test(name)
    ) yield path;
  }
}

Deno.test("docs: a rule on the findings asks for errored and missing checks too", async () => {
  const [found, rules]: [string[], string[]] = [[], []];
  for await (const path of examples(FACTORY)) {
    const text = await Deno.readTextFile(path);
    if (RULE.test(text)) rules.push(path);
    found.push(...gaps(text).map((line) => `${path}:${line}`));
  }
  assertEquals(found, []);
  for (const name of ["workspace-git", "worker-agent", "decider-rules"]) {
    assert(
      rules.some((path) => path.endsWith(`/${name}/README.md`)),
      `The README of ${name} has no rule that this test can see`,
    );
  }
});

Deno.test("docs: the rules that were wrong are found", () => {
  const [blocking, missing] = ["blocking", "missingVerifiers"].map((field) =>
    `notes.findings.${field} == 0`
  );
  for (const rule of [blocking, `${blocking} && ${missing}`]) {
    assertEquals(gaps(`pushWhen: ${rule}`), [1], rule);
  }
  for (
    const rest of [
      `${missing} && notes.findings.errored == 0`,
      'notes.findings.verifiers["tests"] == "pass"',
    ]
  ) assertEquals(gaps(`pushWhen: ${blocking} && ${rest}`), [], rest);
});
