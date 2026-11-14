import { assert, assertEquals, assertFalse } from "jsr:@std/assert@1.0.19";
import {
  cutText,
  isIdentifierKey,
  keyPlaceholder,
  pathShape,
  PROBE_CUT,
  sampleText,
  sampleValue,
  shapeOf,
} from "./shape.ts";
import { FIXTURE_IDENTITY } from "../testdata/probe_fixtures.ts";

const id = FIXTURE_IDENTITY;

Deno.test("shapeOf: names each kind of string", () => {
  const cases: [string, string][] = [
    ["", "empty"],
    ["2026-10-01T09:00:00.000Z", "timestamp"],
    ["2026-10-01", "date"],
    ["0000000a-aaaa-4bbb-8ccc-000000000001", "uuid"],
    ["deadbeefcafe", "hex"],
    ["1234", "number"],
    ["123456789012345678901234567890", "hex"],
    ["a@example.org", "email"],
    ["https://example.org/x", "url"],
    ["/home/x/y.ts", "path"],
    ["~/src/a", "path"],
    ["C:\\Users\\x", "path"],
    ["assistant", "token"],
    ["claude-sonnet-4-5", "token"],
    ["acct-1234567", "id"],
    ["Qf8VkeZr2Lm9Xp0TbN4wYs7H", "id"],
    ["hello there", "text"],
    ["<blob:9-32>", "blob"],
  ];
  for (const [s, want] of cases) assertEquals(shapeOf(s), want, s);
});

Deno.test("pathShape: home is ~, folders <dir>, the file keeps its extension, agent folders stay", () => {
  assertEquals(
    pathShape("/home/fixtureuser/src/acme-client/plan.md", id),
    "~/<dir>/<dir>/<file>.md",
  );
  assertEquals(
    pathShape("/home/fixtureuser/.pi/agent/sessions", id),
    "~/.pi/agent/sessions",
  );
  assertEquals(pathShape("/srv/client/README", id), "/<dir>/<dir>/<name>");
  assertEquals(
    pathShape("C:\\Users\\bob\\a.txt", id),
    "<drive>:/<dir>/<dir>/<file>.txt",
  );
});

Deno.test("cutText: text over the cut keeps its first characters and its length", () => {
  const long = "x".repeat(PROBE_CUT + 40);
  assertEquals(
    cutText(long, long.length),
    `${"x".repeat(PROBE_CUT)}… (100 chars)`,
  );
  assertEquals(cutText("short", 5), "short");
});

Deno.test("sampleText: redacts secrets, emails, paths and names before the cut", () => {
  const s = sampleText(
    "ping zelda.fixture@example.org at /home/fixtureuser/src/acme-client now",
    id,
  );
  assertFalse(s.includes("zelda"));
  assertFalse(s.includes("acme-client"));
  assertFalse(s.includes("fixtureuser"));
  assert(s.includes("‹email›"));
  const secret = sampleText(
    "token ghp_FAKEfixture0123456789abcdefghijklmnop",
    id,
  );
  assertFalse(secret.includes("ghp_FAKE"));
  assertEquals(
    sampleText("run on fixture-host please", id),
    "run on <user> please",
  );
});

Deno.test("sampleValue: ids and paths become shapes; timestamps stay whole", () => {
  assertEquals(
    sampleValue("0000000a-aaaa-4bbb-8ccc-000000000001", id),
    "<uuid>",
  );
  assertEquals(sampleValue("2026-10-01T09:00:00Z", id), "2026-10-01T09:00:00Z");
  assertEquals(sampleValue("rare-name", id), "<token:9-32>");
  assertEquals(
    sampleValue("https://intranet.corp/x?y", id),
    "https://<host>/…",
  );
});

Deno.test("keys: identifier-shaped keys may stay; others are their shape", () => {
  assert(isIdentifierKey("message"));
  assert(isIdentifierKey("event_type"));
  assertFalse(isIdentifierKey("0000000a-aaaa-4bbb-8ccc-000000000001"));
  assertFalse(isIdentifierKey("/home/x"));
  assertFalse(isIdentifierKey("a key with spaces"));
  assertEquals(keyPlaceholder("/home/x"), "<path>");
  assertEquals(keyPlaceholder("Fix the build"), "<text:9-32>");
});

Deno.test("sampleText: relative paths in text lose their folder names", () => {
  const s = sampleText(
    "cd /srv/x && head -20 packages/acme-billing/src/ledger.ts and a/design/plan.md",
    id,
  );
  for (const name of ["acme-billing", "ledger", "design", "plan", "srv"]) {
    assertFalse(s.includes(name), `${name} in ${s}`);
  }
  assert(s.includes("<3 dirs>/<file>.ts"), s);
});

Deno.test("pathShape: a deep path collapses its folders and stays under the cut", () => {
  const deep =
    "/home/fixtureuser/code/proj/mod/src/main/java/com/acme/product/feature/sub/x/Foo.java";
  assertEquals(pathShape(deep, id), "~/<12 dirs>/<file>.java");
  const kept = `/home/fixtureuser/${
    Array(20).fill(".pi/agent/sessions").join("/")
  }/x.jsonl`;
  assert(pathShape(kept, id).length <= PROBE_CUT + 20);
  // A command line that starts with a path is text, not one path.
  assertEquals(shapeOf("/usr/bin/git -C /a/b diff -- src/x/y/z.ts"), "text");
});

Deno.test("sampleValue: a long digit string becomes its length; a short number stays", () => {
  assertEquals(sampleValue("4111111111111111", id), "<number:9-32>");
  assertEquals(sampleValue("2026", id), "2026");
});
