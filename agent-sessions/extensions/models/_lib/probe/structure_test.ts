import { assert, assertEquals, assertFalse } from "jsr:@std/assert@1.0.19";
import {
  isVersionPath,
  type Json,
  type ProbeRecord,
  Structure,
} from "./structure.ts";
import { FIXTURE_IDENTITY } from "../testdata/probe_fixtures.ts";

const rec = (
  session: string,
  value: Json,
  extra: Partial<ProbeRecord> = {},
): ProbeRecord => ({
  session,
  order: 0,
  base: "",
  value,
  ...extra,
});

Deno.test("Structure: a token stays when its categorical path repeats it in 3 sessions", () => {
  const records = ["a", "b", "c"].map((s) =>
    rec(s, { role: "user", who: `name-${s}` })
  );
  records.push(rec("a", { role: "assistant", who: "solo" }));
  const st = new Structure(records, FIXTURE_IDENTITY);
  assert(st.tokenKept("role", "user"));
  // In one session only.
  assertFalse(st.tokenKept("role", "assistant"));
  assertFalse(st.tokenKept("who", "name-a"));
});

Deno.test("Structure: a path with many distinct values keeps none of them", () => {
  const records: ProbeRecord[] = [];
  for (let i = 0; i < 30; i++) {
    for (const s of ["a", "b", "c"]) records.push(rec(s, { ref: `item${i}x` }));
  }
  const st = new Structure(records, FIXTURE_IDENTITY);
  assertFalse(st.tokenKept("ref", "item0x"));
});

Deno.test("Structure: where a session is only a row, a token needs 5 rows", () => {
  const rows = (n: number) =>
    Array.from(
      { length: n },
      (_, i) => rec(`r${i}`, { kind: "note" }, { rowSession: true, base: "t" }),
    );
  assertFalse(
    new Structure(rows(4), FIXTURE_IDENTITY).tokenKept("t.kind", "note"),
  );
  assert(new Structure(rows(5), FIXTURE_IDENTITY).tokenKept("t.kind", "note"));
});

Deno.test("Structure: a token that is also a folder in a path, or names the user, is not kept", () => {
  const records = ["a", "b", "c"].map((s) =>
    rec(s, {
      project: "acme-client",
      cwd: "/home/fixtureuser/src/acme-client",
      host: "fixture-host",
    })
  );
  const st = new Structure(records, FIXTURE_IDENTITY);
  assertFalse(st.tokenKept("project", "acme-client"));
  assertFalse(st.tokenKept("host", "fixture-host"));
});

Deno.test("Structure: a map's keys become *; a rare key becomes its shape", () => {
  const records = ["a", "b", "c"].map((s) =>
    rec(s, {
      files: {
        "/home/fixtureuser/src/x.ts": 1,
        "/home/fixtureuser/src/y.ts": 2,
        "/home/fixtureuser/src/z.ts": 3,
        "README text here": 4,
      },
      ...(s === "a" ? { Zebulon: 1 } : {}),
    })
  );
  const st = new Structure(records, FIXTURE_IDENTITY);
  const paths = st.stats().map((p) => p.path);
  assert(paths.includes("files.*"), paths.join(","));
  assertFalse(paths.some((p) => p.includes("Zebulon")));
  assert(paths.includes("<key:1-8>"));
});

Deno.test("Structure: a version stays at a version key, even once", () => {
  const st = new Structure(
    [rec("a", { clientVersion: "1.48.2" })],
    FIXTURE_IDENTITY,
  );
  assertEquals(st.stats().find((p) => p.path === "clientVersion")?.tokens, [
    { value: "1.48.2", sessions: 1 },
  ]);
});

Deno.test("Structure: record types join kept type fields; samples cut free text", () => {
  const long =
    "a sentence that runs on well past the sixty character cut for sure";
  const records = ["a", "b", "c"].map((s) =>
    rec(s, { type: "message", message: { role: "user", text: long } })
  );
  const st = new Structure(records, FIXTURE_IDENTITY);
  assertEquals(st.recordType(records[0]), "message/user");
  const sample = st.sample(records[0]) as { message: { text: string } };
  assert(sample.message.text.endsWith(`(${long.length} chars)`));
});

Deno.test("Structure: a long or name-bearing version is not kept; a URL path or root name is a path word", () => {
  const records = ["a", "b", "c"].map((s) =>
    rec(s, {
      clientVersion: s === "a"
        ? "0.0.1760000000-g01d6fa2b3c4d-dirty"
        : "1.0.0-fixtureuser",
      project: "acme-client",
      workspace: "file:///home/u/src/acme-client",
      folder: "billing-api",
    })
  );
  const st = new Structure(records, FIXTURE_IDENTITY, ["billing-api"]);
  const version = st.stats().find((p) => p.path === "clientVersion");
  assertEquals(version?.tokens, undefined);
  assertFalse(st.tokenKept("project", "acme-client"));
  assertFalse(st.tokenKept("folder", "billing-api"));
});

Deno.test("Structure: a key named __proto__ or constructor is a plain field in a sample", () => {
  const records = ["a", "b", "c"].map((s) =>
    rec(s, JSON.parse('{"__proto__": "x", "constructor": "y"}'))
  );
  const sample = new Structure(records, FIXTURE_IDENTITY).sample(records[0]);
  assertEquals(Object.keys(sample as object).sort(), [
    "__proto__",
    "constructor",
  ]);
});

Deno.test("Structure: only a key that names a version is exempt from the repeat rule", () => {
  const st = new Structure(
    [rec("a", { clientVersion: "1.2.3", acmeClientBillingVersion: "1.2.3" })],
    FIXTURE_IDENTITY,
  );
  const paths = st.stats().map((p) => p.path);
  assert(paths.includes("clientVersion"));
  assertFalse(paths.includes("acmeClientBillingVersion"));
});

Deno.test("Structure: conversation_id is not a version path", () => {
  assertFalse(isVersionPath("messages.conversation_id"));
  assertFalse(isVersionPath("conversationId"));
  assert(isVersionPath("env.initial.platform.clientVersion"));
  assert(isVersionPath("version"));
});

Deno.test("Structure: a key that is also a folder name is shown by its shape", () => {
  const records = ["a", "b", "c"].map((s) =>
    rec(s, {
      workspaces: { acme_billing: { open: true }, docs: { open: false } },
      cwd: "/home/u/src/acme_billing",
    })
  );
  const paths = new Structure(records, FIXTURE_IDENTITY).stats().map((p) =>
    p.path
  );
  assertFalse(paths.some((p) => p.includes("acme_billing")), paths.join(","));
  assert(paths.includes("workspaces.docs"));
});
