import { assertEquals } from "jsr:@std/assert@1.0.19";
import { join } from "jsr:@std/path@1.1.4";
import { linesOf, OVERSIZE_LINE, transcriptLines } from "./lines.ts";

async function withFile(
  bytes: string | Uint8Array,
  fn: (path: string) => void | Promise<void>,
): Promise<void> {
  const dir = await Deno.makeTempDir();
  try {
    const path = join(dir, "t.jsonl");
    if (typeof bytes === "string") await Deno.writeTextFile(path, bytes);
    else await Deno.writeFile(path, bytes);
    await fn(path);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}

const CASES: Record<string, string> = {
  "empty file": "",
  "no trailing newline": '{"a":1}\n{"b":2}',
  "trailing newline": '{"a":1}\n{"b":2}\n',
  "blank lines": '\n\n{"a":1}\n\n\n{"b":2}\n\n',
  "CRLF": '{"a":1}\r\n{"b":2}\r\n',
  "multi-byte characters": '{"t":"héllo wörld ✓ 日本語 🦆"}\n{"u":"🦆🦆🦆"}\n',
  "only newlines": "\n\n\n",
  "byte-order marks": '\uFEFF{"a":1}\n\uFEFF{"b":2}\n',
};

for (const [name, text] of Object.entries(CASES)) {
  Deno.test(`transcriptLines: matches split on newlines (${name})`, async () => {
    await withFile(text, async (path) => {
      // What the importer read before: the file's text, split.
      const expected = (await Deno.readTextFile(path)).split("\n");
      assertEquals([...transcriptLines(path)], expected);
      // Every chunk size, so a newline or a multi-byte character falls on
      // each possible chunk boundary.
      for (let chunkBytes = 1; chunkBytes <= 9; chunkBytes++) {
        assertEquals([...transcriptLines(path, { chunkBytes })], expected);
      }
    });
  });
}

Deno.test("transcriptLines: a line over the cap stands as one placeholder line", async () => {
  const long = "x".repeat(40);
  const text = `{"a":1}\n${long}\n{"b":2}\n${long}`;
  await withFile(text, (path) => {
    for (const chunkBytes of [3, 16, 1024]) {
      assertEquals(
        [...transcriptLines(path, { chunkBytes, maxLineBytes: 32 })],
        ['{"a":1}', OVERSIZE_LINE, '{"b":2}', OVERSIZE_LINE],
      );
    }
  });
});

Deno.test("transcriptLines: a line exactly at the cap is kept", async () => {
  const exact = "y".repeat(32);
  await withFile(`${exact}\n`, (path) => {
    assertEquals(
      [...transcriptLines(path, { chunkBytes: 5, maxLineBytes: 32 })],
      [exact, ""],
    );
  });
});

Deno.test("transcriptLines: invalid UTF-8 decodes as readTextFile does", async () => {
  const bytes = new Uint8Array([0x7b, 0xff, 0x7d, 0x0a, 0x61]);
  await withFile(bytes, async (path) => {
    const expected = (await Deno.readTextFile(path)).split("\n");
    assertEquals([...transcriptLines(path, { chunkBytes: 2 })], expected);
  });
});

Deno.test("transcriptLines: closes the file when the reader stops early", async () => {
  // The test's resource sanitizer fails if the handle is left open.
  await withFile("a\nb\nc\n", (path) => {
    for (const line of transcriptLines(path)) {
      if (line === "a") break;
    }
  });
});

Deno.test("linesOf: splits a string, passes lines through", () => {
  assertEquals([...linesOf("a\nb")], ["a", "b"]);
  const lines = ["x", "y"];
  assertEquals(linesOf(lines), lines);
});
