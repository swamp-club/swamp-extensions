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
import { STUDIO_ASSETS, STUDIO_SOURCE_DIGEST } from "./studio_assets.ts";
import {
  ASSET_MODULES,
  ENGINE_INPUTS,
  engineImports,
  importSpecifiers,
  splitPoint,
  studioSourceDigest,
} from "../../../../studio/build.ts";

// The embedded page matches its source. Compared by a digest of the build's
// inputs rather than by rebuilding, since the bundle's bytes depend on the
// Deno version that bundles.
Deno.test("studio assets: the embedded page is built from the current source", async () => {
  assertEquals(
    STUDIO_SOURCE_DIGEST,
    await studioSourceDigest(),
    "studio_assets.ts is stale: run deno task build:studio in stagecraft/",
  );
});

Deno.test("studio assets: the page, its script, its styles, its icon and its fonts are all served", () => {
  for (const name of ["index.html", "app.js", "studio.css", "favicon.svg"]) {
    assert(Object.hasOwn(STUDIO_ASSETS, name), name);
  }
  assert(
    Object.keys(STUDIO_ASSETS).some((n) => n.startsWith("fonts/")),
    "no fonts",
  );
});

Deno.test("studio assets: the page declares its icon", () => {
  assertEquals(STUDIO_ASSETS["favicon.svg"].type, "image/svg+xml");
  assert(
    STUDIO_ASSETS["index.html"].text?.includes(
      '<link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">',
    ),
  );
});

Deno.test("studio assets: a chosen theme is put on the page before it paints", () => {
  assertEquals(
    STUDIO_ASSETS["theme.js"].type,
    "text/javascript; charset=utf-8",
  );
  const html = STUDIO_ASSETS["index.html"].text ?? "";
  const script = html.indexOf('<script src="/assets/theme.js"></script>');
  assert(script >= 0, "index.html loads theme.js");
  // A classic script before the stylesheet runs before the first paint.
  assert(script < html.indexOf('<link rel="stylesheet"'));
});

// The registry refuses an extension file over 976.6 KB, so the page is split
// by asset: the script, the fonts, and the rest each have a module.
Deno.test("studio assets: every generated module stays well under the registry's file limit", async () => {
  for (const url of ASSET_MODULES) {
    const { size } = await Deno.stat(url);
    assert(
      size < 800_000,
      `${url.pathname} is ${size} bytes, over the 800,000-byte budget below ` +
        "the registry's 976.6 KB file limit: split it across more asset " +
        "modules in studio/build.ts",
    );
  }
});

// The studio app ships its built files as they are (push never builds), so
// each must stay under the registry's file limit too.
Deno.test("studio assets: every file the studio app ships stays under the registry's file limit", async () => {
  const dist = new URL("../../../apps/studio/dist/", import.meta.url);
  const walk = async (dir: URL): Promise<URL[]> => {
    const found: URL[] = [];
    for await (const e of Deno.readDir(dir)) {
      const url = new URL(e.isDirectory ? `${e.name}/` : e.name, dir);
      found.push(...(e.isDirectory ? await walk(url) : [url]));
    }
    return found;
  };
  const files = await walk(dist);
  assert(files.some((f) => f.pathname.endsWith(".js")), "dist/ has the script");
  for (const url of files) {
    const { size } = await Deno.stat(url);
    assert(
      size < 900_000,
      `${url.pathname} is ${size} bytes, near the registry's 976.6 KB file ` +
        "limit: split the app's bundle (manualChunks in vite.config.ts)",
    );
  }
});

// The digest covers the engine modules the page bundles. A new engine import
// the list lacks would leave part of the bundle outside the digest, so a
// change there would not be caught as a stale page.
Deno.test("studio assets: the digest covers every engine module the page imports", async () => {
  assertEquals(
    await engineImports(),
    [...ENGINE_INPUTS].sort(),
    "update ENGINE_INPUTS in studio/build.ts, then run deno task build:studio",
  );
});

Deno.test("studio assets: the import walk reads statements, not comments or strings", () => {
  const text = [
    `// import the page's state`,
    `import { x } from "./state.ts";`,
    `import "./jitless.ts";`,
    `import type { Y } from "../engine/graph.ts";`,
    `export { z } from './model.ts';`,
    `export const NOTE = "comes from somewhere";`,
    `import {`,
    `  a,`,
    `  b,`,
    `} from "./multi.ts";`,
  ].join("\n");
  assertEquals(importSpecifiers(text), [
    "./state.ts",
    "./jitless.ts",
    "../engine/graph.ts",
    "./model.ts",
    "./multi.ts",
  ]);
});

// The script is split across two modules; a split inside a surrogate pair
// would leave each half with a lone surrogate.
Deno.test("studio assets: the script splits halfway, never inside a surrogate pair", () => {
  assertEquals(splitPoint("abcd"), 2);
  assertEquals(splitPoint(""), 0);
  // "a😀b" is a, high, low, b: halfway (2) is the low half, so step back.
  const text = "a\u{1F600}b";
  const at = splitPoint(text);
  assertEquals(at, 1);
  assertEquals(text.slice(0, at) + text.slice(at), text);
  assert(text.slice(at).isWellFormed() && text.slice(0, at).isWellFormed());
});
