import { assertEquals } from "jsr:@std/assert@1.0.19";
import { formatOf, layoutPatterns } from "./layout.ts";
import type { WalkedFile } from "./walk.ts";
import { FIXTURE_IDENTITY } from "../testdata/probe_fixtures.ts";

const file = (rel: string): WalkedFile => ({
  path: rel,
  rel,
  size: 1,
  mtimeMs: 1,
});

Deno.test("layoutPatterns: ids, dates and cwd folders are replaced; repeated structure stays", () => {
  const files = [
    "--home-fixtureuser-src-a--/2026-10-01T09-00-00-000Z_0000000a-aaaa-4bbb-8ccc-000000000001.jsonl",
    "--home-fixtureuser-src-b--/2026-10-02T09-00-00-000Z_0000000a-aaaa-4bbb-8ccc-000000000002.jsonl",
    "--home-fixtureuser-src-b--/2026-10-03T09-00-00-000Z_0000000a-aaaa-4bbb-8ccc-000000000003.jsonl",
    "0000000a-aaaa-4bbb-8ccc-000000000004/chats/2026-10-04.jsonl",
    "0000000a-aaaa-4bbb-8ccc-000000000005/chats/2026-10-05.jsonl",
    "0000000a-aaaa-4bbb-8ccc-000000000006/chats/2026-10-06.jsonl",
    "client-acme/notes.json",
  ].map(file);
  const p = layoutPatterns(files, FIXTURE_IDENTITY);
  assertEquals(p.get(files[0].rel), "<cwd>/<timestamp>_<uuid>.jsonl");
  assertEquals(p.get(files[3].rel), "<uuid>/chats/<date>.jsonl");
  // A one-off folder and file name are names, not structure.
  assertEquals(p.get(files[6].rel), "<name>/<name>.json");
});

Deno.test("layoutPatterns: a segment naming the user is never kept", () => {
  const files = [
    "fixtureuser/a.jsonl",
    "fixtureuser/b.jsonl",
    "fixtureuser/c.jsonl",
  ]
    .map(file);
  const p = layoutPatterns(files, FIXTURE_IDENTITY);
  assertEquals(p.get("fixtureuser/a.jsonl"), "<name>/<name>.jsonl");
});

Deno.test("formatOf: reads the format from content", () => {
  const enc = (s: string) => new TextEncoder().encode(s);
  assertEquals(formatOf(enc('{"a":1}\n{"a":2}\n'), "x.log"), "jsonl");
  assertEquals(formatOf(enc('{\n  "a": 1\n}\n'), "x"), "json");
  assertEquals(formatOf(enc("# Title\n\ntext\n"), "x.md"), "markdown");
  assertEquals(formatOf(enc("SQLite format 3\u0000rest"), "x.db"), "sqlite");
  assertEquals(formatOf(new Uint8Array([1, 0, 2, 3]), "x.pb"), "binary");
  assertEquals(formatOf(new Uint8Array([]), "x"), "empty");
});

Deno.test("layoutPatterns: a project folder under one parent is a name, even when it repeats", () => {
  const files = [
    "projects/acme-client/a.jsonl",
    "projects/acme-client/b.jsonl",
    "projects/acme-client/c.jsonl",
    "projects/billing-api/a.jsonl",
    "projects/billing-api/b.jsonl",
    "projects/billing-api/c.jsonl",
  ].map(file);
  const p = layoutPatterns(files, FIXTURE_IDENTITY);
  // `projects` is an agent's own folder name (Claude Code's); the project
  // folders under it are names.
  assertEquals(
    p.get("projects/acme-client/a.jsonl"),
    "projects/<name>/<name>.jsonl",
  );
});

Deno.test("layoutPatterns: a name glued to a placeholder loses the name, keeps the placeholder", () => {
  const files = [
    "acme-merger-2026-10-01.jsonl",
    "acme-merger-2026-10-02.jsonl",
    "acme-merger-2026-10-03.jsonl",
    "T-0000000a-aaaa-4bbb-8ccc-000000000001.json",
    "T-0000000a-aaaa-4bbb-8ccc-000000000002.json",
    "T-0000000a-aaaa-4bbb-8ccc-000000000003.json",
  ].map(file);
  const p = layoutPatterns(files, FIXTURE_IDENTITY);
  assertEquals(p.get(files[0].rel), "<name>-<date>.jsonl");
  assertEquals(p.get(files[3].rel), "T-<uuid>.json");
});
