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

import { assert, assertEquals, assertFalse, assertMatch } from "@std/assert";
import { checkTheme, model as studio, parseThemePath } from "./studio.ts";
import { STUDIO_TYPE } from "../_lib/engine/studio_server.ts";

Deno.test("studio: the type literal is STUDIO_TYPE", () => {
  assertEquals(studio.type, STUDIO_TYPE);
});

Deno.test("studio: serve's port defaults to 0 and takes CLI strings in range", () => {
  const port = studio.methods.serve.arguments;
  assertEquals(port.parse({}), { port: 0 });
  assertEquals(port.parse({ port: "8123" }), { port: 8123 });
  assertFalse(port.safeParse({ port: "-1" }).success);
  assertFalse(port.safeParse({ port: "65536" }).success);
  assertFalse(port.safeParse({ port: "1.5" }).success);
});

Deno.test("studio: the globalArguments schema survives swamp's .partial()", () => {
  assert(studio.globalArguments.partial().safeParse({}).success);
});

Deno.test("studio: serve's publicOrigin is optional and must be a bare origin", () => {
  const args = studio.methods.serve.arguments;
  assertEquals(args.parse({ publicOrigin: "https://studio.example.com" }), {
    port: 0,
    publicOrigin: "https://studio.example.com",
  });
  for (
    const publicOrigin of [
      "studio.example.com",
      "https://studio.example.com/",
      "https://studio.example.com/studio",
      "ftp://studio.example.com",
    ]
  ) {
    assertFalse(args.safeParse({ publicOrigin }).success, publicOrigin);
  }
  const idn = args.safeParse({ publicOrigin: "https://bücher.example" });
  assertFalse(idn.success);
  assertMatch(
    idn.error.issues[0].message,
    /did you mean 'https:\/\/xn--bcher-kva\.example'\?/,
  );
});

Deno.test("studio: serve's basePath is optional and must be a slash-led path", () => {
  const args = studio.methods.serve.arguments;
  assertEquals(args.parse({}), { port: 0 });
  assertEquals(args.parse({ basePath: "/_stagecraft" }), {
    port: 0,
    basePath: "/_stagecraft",
  });
  for (const basePath of ["", "/", "_stagecraft", "/a//b", "/a/../b"]) {
    assertFalse(args.safeParse({ basePath }).success, basePath);
  }
  const slash = args.safeParse({ basePath: "/_stagecraft/" });
  assertFalse(slash.success);
  assertMatch(slash.error.issues[0].message, /did you mean '\/_stagecraft'\?/);
});

Deno.test("studio: serve's server is optional and must be a swamp serve URL with no credentials", () => {
  const args = studio.methods.serve.arguments;
  for (
    const server of [
      "wss://swamp.example.com",
      "ws://127.0.0.1:9090",
      "https://swamp.example.com/base",
      "http://localhost:9090",
    ]
  ) {
    assertEquals(args.parse({ server }), { port: 0, server }, server);
  }
  for (
    const server of [
      "swamp.example.com",
      "ftp://swamp.example.com",
      "wss://user:secret@swamp.example.com",
      "",
    ]
  ) {
    assertFalse(args.safeParse({ server }).success, server);
  }
});

Deno.test("studio: serve refuses server together with publicOrigin", () => {
  const refused = studio.methods.serve.arguments.safeParse({
    server: "wss://swamp.example.com",
    publicOrigin: "https://studio.example.com",
  });
  assertFalse(refused.success);
  assertMatch(refused.error.issues[0].message, /cannot be combined/);
});

Deno.test("studio: theme is an optional repo-relative .css path (swamp-club #4939)", () => {
  const args = studio.globalArguments;
  assertEquals(args.parse({}), {});
  assertEquals(args.parse({ theme: "studio/theme.css" }), {
    theme: "studio/theme.css",
  });
  for (
    const theme of [
      "",
      "/etc/theme.css",
      "../theme.css",
      "studio/../../theme.css",
      "studio//theme.css",
      "C:/theme.css",
      "studio\\theme.css",
      "studio/theme.yaml",
    ]
  ) {
    assertFalse(args.safeParse({ theme }).success, theme);
  }
  assertEquals(parseThemePath("theme.css"), "theme.css");
});

Deno.test("studio: check_theme is a read, and reports the theme without serving (swamp-club #4939)", async () => {
  assertEquals(studio.methods.check_theme.kind, "read");
  const logged: Record<string, unknown>[] = [];
  const repoDir = new URL("../../../", import.meta.url).pathname;
  await checkTheme({
    repoDir,
    globalArgs: {
      theme: ".claude/skills/stagecraft/references/examples/studio-theme.css",
    },
    logger: { info: (_m, props) => logged.push(props ?? {}) },
  });
  const lines = logged.map((p) => String(p.line ?? p.summary));
  assertMatch(
    lines[0],
    /studio theme \.claude\/skills\/stagecraft\/references\/examples\/studio-theme\.css: \d+ token/,
  );
  assertEquals(lines.at(-1), "0 problem(s), 0 contrast warning(s)");

  logged.length = 0;
  await checkTheme({
    repoDir,
    globalArgs: {},
    logger: { info: (_m, p) => logged.push(p ?? {}) },
  });
  assertMatch(String(logged.at(-1)?.summary), /no theme/);
});

Deno.test("studio: its upgrades end at its version and change no arguments (swamp-club #4939)", () => {
  assertEquals(studio.upgrades.at(-1)?.toVersion, studio.version);
  for (const upgrade of studio.upgrades) {
    assertEquals(upgrade.upgradeAttributes({ theme: "a.css" }), {
      theme: "a.css",
    });
  }
});
