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

import { assertEquals } from "@std/assert";
import { copyFallback, copyLine, flashText } from "./state.ts";
import { withoutFontFaces } from "./theme_apply.ts";

// Copy in a swamp app's frame, which may not write the clipboard: the text
// opens in the copy box instead (copy_box.tsx).

function withClipboard(writeText: (text: string) => Promise<void>) {
  const nav = globalThis.navigator as unknown as Record<string, unknown>;
  const before = Object.getOwnPropertyDescriptor(nav, "clipboard");
  Object.defineProperty(nav, "clipboard", {
    value: { writeText },
    configurable: true,
  });
  return () => {
    if (before === undefined) delete nav.clipboard;
    else Object.defineProperty(nav, "clipboard", before);
  };
}

Deno.test("copy: a refused clipboard opens the copy box with the text", async () => {
  const restore = withClipboard(() => Promise.reject(new Error("denied")));
  try {
    await copyLine("work item eng-1");
    assertEquals(copyFallback.value, {
      text: "work item eng-1",
      what: "Reference",
    });
  } finally {
    copyFallback.value = null;
    restore();
  }
});

Deno.test("copy: a clipboard that takes the text says so, with no box", async () => {
  const written: string[] = [];
  const restore = withClipboard((text) => {
    written.push(text);
    return Promise.resolve();
  });
  try {
    await copyLine("work item eng-1");
    assertEquals(written, ["work item eng-1"]);
    assertEquals(copyFallback.value, null);
    assertEquals(flashText.value, "Copied: work item eng-1");
  } finally {
    flashText.value = null;
    restore();
  }
});

Deno.test("theme in the page: the stylesheet goes in without its font URLs", () => {
  const css = [
    "@font-face {",
    '  font-family: "theme Brand";',
    '  src: url("theme-fonts/0.woff2?v=x") format("woff2");',
    "}",
    ":root { --accent: red; }",
  ].join("\n");
  assertEquals(withoutFontFaces(css), ":root { --accent: red; }");
});
