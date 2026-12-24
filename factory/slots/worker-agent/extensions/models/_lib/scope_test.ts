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

import { assertEquals } from "@std/assert";
import { couldReach, InputSchema, inScope, PatternSchema } from "./scope.ts";

Deno.test("inScope: * stays in a folder, ** crosses them", () => {
  for (
    const [pattern, path, expected] of [
      ["src/**", "src/a/b.ts", true],
      ["src/**", "src/a.ts", true],
      ["src/**", "src", false],
      ["src/**", "srcs/a.ts", false],
      ["src/**", "SRC/a.ts", false],
      ["src/*", "src/a/b.ts", false],
      ["**/*.ts", "a.ts", true],
      ["**/*.ts", "a/b/c.ts", true],
      ["**/*.ts", "a/b/c.tsx", false],
      ["a/**/z", "a/z", true],
      ["a/**/z", "a/b/c/z", true],
      ["a.c", "abc", false],
      ["go.mod", "go.mod", true],
      ["go.mod", "x/go.mod", false],
      ["**", "any/thing", true],
    ] as const
  ) assertEquals(inScope([pattern], path), expected, `${pattern} ${path}`);
});

Deno.test("couldReach: refuses in doubt, and tells a file from a folder", () => {
  for (
    const [pattern, input, expected] of [
      ["src/**", "package.json", false],
      ["src/**", "src/gen.json", true],
      ["src/**", "src/", true],
      ["src/a.ts", "src/", true],
      ["**/*.ts", "package.json", false],
      ["**/*.ts", "scripts/", true],
      ["**/*.ts", "scripts/setup.ts", true],
      ["*.json", "Package.JSON", true],
      ["scripts", "scripts/setup.sh", true],
      ["**", "package.json", true],
      ["docs/*.md", "scripts/", false],
    ] as const
  ) assertEquals(couldReach(pattern, input), expected, `${pattern} ${input}`);
});

Deno.test("patterns and inputs: only plain ones inside the repository", () => {
  const ok = (schema: typeof PatternSchema, text: string) =>
    schema.safeParse(text).success;
  for (const text of ["src/**", "*.md", "a/b", ".github/x.yml"]) {
    assertEquals(ok(PatternSchema, text), true, text);
  }
  for (
    const text of ["", "/a", "a//b", "../a", "a/", ".git/x", "a/.GIT/b"].concat(
      ["a**", "!a", "[a]", "{a,b}", "a?", "a\\b", "a\n"],
    )
  ) assertEquals(ok(PatternSchema, text), false, JSON.stringify(text));
  for (const text of ["a", "a/", "a/b.json"]) {
    assertEquals(ok(InputSchema, text), true, text);
  }
  for (const text of ["", "/", "*", "a/*", "a//", "../a", ".git/"]) {
    assertEquals(ok(InputSchema, text), false, text);
  }
});
