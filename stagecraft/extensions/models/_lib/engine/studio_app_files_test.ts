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
import { parse as parseYaml } from "@std/yaml";
import {
  AppFileError,
  checkAppPath,
  excludedReason,
  listAppFiles,
  matchesPattern,
  readAppFile,
  STUDIO_APP_FILES,
} from "./studio_app_files.ts";
import { memoryRepo } from "./fake_swamp.ts";

// studio serve answers the page's file requests as the dashboard would:
// these hold it to the rules of swamp's app file reads.

function repo() {
  const r = memoryRepo("/repo");
  r.write(
    "models/@swamp/stagecraft/factory/team.yaml",
    "id: abc\nname: team\n",
  );
  r.write("docs/plan.md", "# Plan\n");
  r.write("skills/review/SKILL.md", "# Review\n");
  r.write(".claude/skills/review/SKILL.md", "# Review, for Claude\n");
  r.write("theme/brand.css", ":root {}\n");
  r.writeBytes("theme/brand.woff2", new Uint8Array([0, 1, 2, 255]));
  r.write(".git/notes.md", "secret\n");
  r.write(".GIT/config.md", "secret\n");
  r.write(".swamp.md", "token\n");
  r.write("vaults/keys.md", "secret\n");
  r.write("docs/.env.md", "x\n");
  r.write("docs/notes.txt", "not a pattern the app reads\n");
  r.write("/outside/elsewhere.md", "outside the repo\n");
  r.symlink("docs/out.md", "/outside/elsewhere.md");
  r.symlink("docs/git.md", "/repo/.git/notes.md");
  r.symlink("docs/fine.md", "plan.md");
  r.symlink("theme/sneak.css", "/repo/docs/notes.txt");
  r.symlink("linked", "/outside");
  return r;
}

const code = async (p: Promise<unknown>) => {
  try {
    await p;
    return "read";
  } catch (e) {
    return e instanceof AppFileError ? e.code : `other: ${e}`;
  }
};

Deno.test("app files: the patterns are the app.yaml's", async () => {
  const app = parseYaml(
    await Deno.readTextFile(
      new URL("../../../apps/studio/app.yaml", import.meta.url),
    ),
  ) as { files: string[]; capabilities: string[] };
  assertEquals(app.files, [...STUDIO_APP_FILES]);
  assert(app.capabilities.includes("files:read"));
});

Deno.test("app files: * stays in a segment, ** spans any number", () => {
  assert(matchesPattern("a/b/c.md", "**/*.md"));
  assert(matchesPattern("c.md", "**/*.md"));
  assert(!matchesPattern("a/c.mdx", "**/*.md"));
  assert(matchesPattern(".claude/skills/x/SKILL.md", ".*/skills/*/SKILL.md"));
  assert(!matchesPattern("a/b/skills/x/SKILL.md", ".*/skills/*/SKILL.md"));
  assert(!matchesPattern("models/a/team.yaml", "models/*.yaml"));
});

Deno.test("app files: excluded names, in any case", () => {
  for (
    const p of [
      ".git/config",
      ".GIT/config",
      "a/.swamp.yaml",
      ".swamp/data",
      "vaults/x.md",
      "docs/.env",
      "docs/.env.local",
      "k/server.PEM",
      "home/id_rsa.pub",
      ".npmrc",
    ]
  ) assert(excludedReason(p) !== null, p);
  assertEquals(excludedReason("docs/vaults/x.md"), null);
});

Deno.test("app files: a path is refused unless it is in one spelling and a pattern matches", () => {
  for (
    const p of [
      "../x.md",
      "/etc/x.md",
      "a//b.md",
      "a/./b.md",
      "a\\b.md",
      "c:x.md",
      "GIT~1/x.md",
      "a.md.",
      "",
    ]
  ) {
    let refused = false;
    try {
      checkAppPath(p);
    } catch (e) {
      refused = e instanceof AppFileError;
    }
    assert(refused, p);
  }
  assertEquals(checkAppPath("docs/plan.md"), "docs/plan.md");
});

Deno.test("app files: reads text and bytes, with an unchanged answer for the same digest", async () => {
  const r = repo();
  const text = await readAppFile(r.appFs, r.dir, { path: "docs/plan.md" });
  assertEquals(text.content, "# Plan\n");
  assertEquals(text.encoding, "text");
  const again = await readAppFile(r.appFs, r.dir, {
    path: "docs/plan.md",
    ifDigest: text.digest,
  });
  assertEquals(again.unchanged, true);
  assertEquals(again.content, undefined);
  const font = await readAppFile(r.appFs, r.dir, {
    path: "theme/brand.woff2",
    encoding: "bytes",
  });
  assertEquals(font.content, btoa(String.fromCharCode(0, 1, 2, 255)));
});

Deno.test("app files: refuses excluded, unmatched, escaping and linked-into-excluded files", async () => {
  const r = repo();
  const read = (path: string) => code(readAppFile(r.appFs, r.dir, { path }));
  assertEquals(await read(".git/notes.md"), "file_refused");
  assertEquals(await read(".GIT/config.md"), "file_refused");
  assertEquals(await read(".swamp.md"), "file_refused");
  assertEquals(await read("vaults/keys.md"), "file_refused");
  assertEquals(await read("docs/.env.md"), "file_refused");
  assertEquals(await read("docs/notes.txt"), "file_refused");
  assertEquals(await read("../outside/elsewhere.md"), "invalid_request");
  assertEquals(await read("docs/out.md"), "file_refused");
  assertEquals(await read("docs/git.md"), "file_refused");
  assertEquals(await read("docs/missing.md"), "file_not_found");
  assertEquals(await read("docs/fine.md"), "read");
  // A link is followed only to a file the patterns allow too.
  assertEquals(await read("theme/sneak.css"), "file_refused");
});

Deno.test("app files: a folder, a file over the cap, and text that is not UTF-8 are refused", async () => {
  const r = repo();
  r.write("dir.md/inner.md", "x");
  r.writeBytes("docs/latin1.md", new Uint8Array([0x63, 0x61, 0x66, 0xe9]));
  r.write("docs/big.md", "x".repeat(65));
  assertEquals(
    await code(readAppFile(r.appFs, r.dir, { path: "dir.md" })),
    "file_not_found",
  );
  assertEquals(
    await code(
      readAppFile(r.appFs, r.dir, { path: "docs/big.md" }, undefined, 64),
    ),
    "file_too_large",
  );
  assertEquals(
    await code(readAppFile(r.appFs, r.dir, { path: "docs/latin1.md" })),
    "file_not_text",
  );
  const bytes = await readAppFile(r.appFs, r.dir, {
    path: "docs/latin1.md",
    encoding: "bytes",
  });
  assertEquals(bytes.size, 4);
});

Deno.test("app files: a listing keeps to the patterns, skips excluded and linked folders and links out", async () => {
  const r = repo();
  const all = await listAppFiles(r.appFs, r.dir, {});
  const paths = all.files.map((f) => f.path);
  assertEquals(paths, [
    ".claude/skills/review/SKILL.md",
    "docs/fine.md",
    "docs/plan.md",
    "models/@swamp/stagecraft/factory/team.yaml",
    "skills/review/SKILL.md",
    "theme/brand.css",
    "theme/brand.woff2",
  ]);
  assertEquals(all.truncated, false);
  const skills = await listAppFiles(r.appFs, r.dir, {
    patterns: ["skills/*/SKILL.md", ".*/skills/*/SKILL.md"],
  });
  assertEquals(skills.files.map((f) => f.path), [
    ".claude/skills/review/SKILL.md",
    "skills/review/SKILL.md",
  ]);
  await assertRejects(
    () => listAppFiles(r.appFs, r.dir, { patterns: ["**/*"] }),
    AppFileError,
  );
});
