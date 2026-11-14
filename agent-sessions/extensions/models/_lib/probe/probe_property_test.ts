/**
 * No string longer than the cut survives the probe whole (swamp-club#4752):
 * random strings, with spaces and without, deep paths, command lines and long
 * version strings, placed as values and as keys in
 * JSONL, JSON and SQLite history, never appear in the data item or the
 * Markdown.
 *
 * @module
 */

import { assert, assertFalse } from "jsr:@std/assert@1.0.19";
import fc from "npm:fast-check@3.23.2";
import { DatabaseSync } from "node:sqlite";
import { join } from "jsr:@std/path@1.1.4";
import { probeRoot } from "./probe.ts";
import { assertProbeSafe, capProbe } from "./render.ts";
import { PROBE_CUT } from "./shape.ts";
import { FIXTURE_IDENTITY } from "../testdata/probe_fixtures.ts";

const CHARS = [
  ..."abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
  ..."      ",
  ..."-_./:@,;!?'\"()",
];

/** A string over the cut with at least two letters, with or without spaces. */
const longString = fc.oneof(
  fc.array(fc.constantFrom(...CHARS), {
    minLength: PROBE_CUT + 1,
    maxLength: 240,
  })
    .map((cs) => cs.join("")),
  fc.array(fc.constantFrom(...CHARS.filter((c) => c !== " ")), {
    minLength: PROBE_CUT + 1,
    maxLength: 240,
  }).map((cs) => cs.join("")),
).filter((s) => s.trim().length > PROBE_CUT && /[A-Za-z].*[A-Za-z]/.test(s));

const segment = fc.array(fc.constantFrom(..."abcdefghijklmnopqrstuvwxyz-_"), {
  minLength: 2,
  maxLength: 12,
}).map((cs) => cs.join(""));

/** A deep path, and a command line that starts with one: both past the cut. */
const pathLike = fc.oneof(
  fc.array(segment, { minLength: 10, maxLength: 30 }).map((segs) =>
    `/home/fixtureuser/${segs.join("/")}.java`
  ),
  fc.tuple(fc.array(segment, { minLength: 4, maxLength: 12 }), longString).map(
    ([segs, rest]) => `/usr/bin/git -C /${segs.join("/")} diff -- ${rest}`,
  ),
  fc.array(segment, { minLength: 3, maxLength: 6 }).map((segs) =>
    `0.0.1760000000-${segs.join("-")}-dirty-build-of-this`
  ),
).filter((s) => s.length > PROBE_CUT);

async function writeHistory(
  dir: string,
  strings: readonly string[],
): Promise<void> {
  // JSONL: three sessions, the strings as values and as keys.
  for (const s of ["a", "b", "c"]) {
    const lines = strings.flatMap((str, i) => [
      JSON.stringify({ type: "message", role: "user", text: str, n: i }),
      JSON.stringify({ type: "message", meta: { [str]: i, note: str } }),
      JSON.stringify({ type: "session", clientVersion: str, cwd: str }),
    ]);
    await Deno.writeTextFile(join(dir, `${s}.jsonl`), lines.join("\n") + "\n");
  }
  // JSON: a document with an array of objects holding them.
  await Deno.writeTextFile(
    join(dir, "thread.json"),
    JSON.stringify({
      title: strings[0],
      messages: strings.map((str) => ({
        role: "user",
        content: str,
        [str]: 1,
      })),
    }),
  );
  // SQLite: rows holding them, as text and inside JSON text.
  const db = new DatabaseSync(join(dir, "history.db"));
  try {
    db.exec(
      "CREATE TABLE messages (session_id TEXT, role TEXT, content TEXT, meta TEXT)",
    );
    const add = db.prepare("INSERT INTO messages VALUES (?, ?, ?, ?)");
    strings.forEach((str, i) => {
      add.run(`s${i % 3}`, "user", str, JSON.stringify({ [str]: str }));
    });
  } finally {
    db.close();
  }
}

Deno.test("property: no input string longer than the cut appears whole in the item or the Markdown", async () => {
  await fc.assert(
    fc.asyncProperty(
      fc.array(fc.oneof(longString, pathLike), { minLength: 1, maxLength: 6 }),
      async (strings) => {
        const dir = await Deno.makeTempDir({
          prefix: "agent-sessions-probe-prop-",
        });
        try {
          await writeHistory(dir, strings);
          const report = await probeRoot(
            { agent: "x", label: "x", path: dir, display: "~/x", note: "n" },
            { identity: FIXTURE_IDENTITY, probeVersion: "t", now: new Date() },
          );
          const { probe, markdown } = capProbe(report);
          assertProbeSafe(probe);
          const all = JSON.stringify(probe) + "\n" + markdown;
          // The strings were read and sampled, not skipped.
          assert(probe.samples.length > 0 && probe.formats.length === 3);
          for (const s of strings) {
            assertFalse(
              all.includes(s),
              `survived whole: ${JSON.stringify(s)}`,
            );
            // Nor as JSON escapes it.
            assertFalse(all.includes(JSON.stringify(s).slice(1, -1)));
          }
        } finally {
          await Deno.remove(dir, { recursive: true });
        }
      },
    ),
    { numRuns: 40 },
  );
});
