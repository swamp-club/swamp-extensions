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

import { expect, test } from "bun:test";
import { jsrSpecifier, npmBare, packageOf, posixPath } from "./deno_resolve.ts";

test("npm: specifiers become the bare package the app's node_modules holds", () => {
  expect(npmBare("npm:zod@4.6.7")).toBe("zod");
  expect(npmBare("npm:@marcbachmann/cel-js@7.6.1")).toBe(
    "@marcbachmann/cel-js",
  );
  expect(npmBare("npm:@preact/signals-react@3.12.0/runtime")).toBe(
    "@preact/signals-react/runtime",
  );
  expect(npmBare("zod")).toBe(null);
  expect(npmBare("jsr:@std/yaml@1.0.10")).toBe(null);
});

test("the package a bare specifier names", () => {
  expect(packageOf("@preact/signals-react/runtime")).toBe(
    "@preact/signals-react",
  );
  expect(packageOf("react-dom/client")).toBe("react-dom");
});

test("standard-library imports find the one locked version", () => {
  const redirects = {
    "jsr:@std/yaml@1.0.10": "https://jsr.io/@std/yaml/1.0.10/mod.ts",
    "jsr:@std/path@1.1.4": "https://jsr.io/@std/path/1.1.4/mod.ts",
    "jsr:@std/path@1.1.4/posix": "https://jsr.io/@std/path/1.1.4/posix/mod.ts",
  };
  expect(jsrSpecifier("@std/yaml", redirects)).toBe("jsr:@std/yaml@1.0.10");
  expect(jsrSpecifier("@std/path", redirects)).toBe("jsr:@std/path@1.1.4");
  expect(jsrSpecifier("@std/path/posix", redirects)).toBe(
    "jsr:@std/path@1.1.4/posix",
  );
  expect(jsrSpecifier("jsr:@std/yaml@1.0.10", redirects)).toBe(
    "jsr:@std/yaml@1.0.10",
  );
  expect(jsrSpecifier("@std/fs", redirects)).toBe(null);
});

test("@std/path's root module is its posix module in the page", () => {
  expect(posixPath("https://jsr.io/@std/path/1.1.4/mod.ts")).toBe(
    "https://jsr.io/@std/path/1.1.4/posix/mod.ts",
  );
  expect(posixPath("https://jsr.io/@std/path/1.1.4/posix/join.ts")).toBe(
    "https://jsr.io/@std/path/1.1.4/posix/join.ts",
  );
  expect(posixPath("https://jsr.io/@std/yaml/1.0.10/mod.ts")).toBe(
    "https://jsr.io/@std/yaml/1.0.10/mod.ts",
  );
});
