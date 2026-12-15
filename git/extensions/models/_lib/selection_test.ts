import { assertEquals, assertThrows } from "jsr:@std/assert@1.0.19";
import {
  canonicalScopeDigest,
  inScope,
  isZeroOid,
  normaliseScopePath,
  parseLsFilesStage,
  parsePorcelainV2,
  parseRawDiff,
  zeroOid,
} from "./selection.ts";

const A = "a".repeat(40);
const B = "b".repeat(40);

Deno.test("normaliseScopePath folds separators, dots and trailing slashes", () => {
  assertEquals(normaliseScopePath("./dir//sub/"), "dir/sub");
  assertEquals(normaliseScopePath("dir\\sub"), "dir/sub");
  assertEquals(normaliseScopePath("."), "");
});

Deno.test("inScope matches the path itself and everything under a directory", () => {
  assertEquals(inScope("dir/x.txt", ["dir"]), true);
  assertEquals(inScope("dir/x.txt", ["dir/"]), true);
  assertEquals(inScope("dir", ["dir"]), true);
  assertEquals(inScope("dirt/x.txt", ["dir"]), false);
  assertEquals(inScope("other.txt", ["dir", "c.txt"]), false);
  assertEquals(inScope("anything/at/all", ["."]), true);
});

Deno.test("parseLsFilesStage keeps paths with spaces and tabs whole", () => {
  const raw = `100644 ${A} 0\twith space.txt\x00100755 ${B} 2\ttab\there\0`;
  assertEquals(parseLsFilesStage(raw), [
    { mode: "100644", oid: A, stage: 0, path: "with space.txt" },
    { mode: "100755", oid: B, stage: 2, path: "tab\there" },
  ]);
  assertThrows(() => parseLsFilesStage("garbage\0"), Error, "unexpected");
});

Deno.test("parseRawDiff reads additions, deletions, edits and type changes", () => {
  const z = "0".repeat(40);
  const raw = [
    `:000000 100644 ${z} ${A} A`,
    "new file.txt",
    `:100644 000000 ${A} ${z} D`,
    "gone.txt",
    `:100644 100644 ${A} ${B} M`,
    "edited.txt",
    `:100644 120000 ${A} ${B} T`,
    "now-a-link",
    "",
  ].join("\0");
  assertEquals(
    parseRawDiff(raw).map((c) => `${c.status} ${c.path}`),
    ["A new file.txt", "D gone.txt", "M edited.txt", "T now-a-link"],
  );
  assertThrows(
    () => parseRawDiff(`:100644 100644 ${A} ${B} R100\0a\0b\0`),
    Error,
    "unexpected",
  );
});

Deno.test("parsePorcelainV2 reads every record kind, renames included", () => {
  const raw = [
    `1 .M N... 100644 100644 100644 ${A} ${A} edited file.txt`,
    `1 M. N... 100644 100644 100644 ${A} ${B} staged.txt`,
    `2 R. N... 100644 100644 100644 ${A} ${A} R100 new name.txt`,
    "old name.txt",
    `u UU N... 100644 100644 100644 100644 ${A} ${B} ${A} conflict.txt`,
    "? untracked dir/file.txt",
    "",
  ].join("\0");
  const records = parsePorcelainV2(raw);
  assertEquals(records.map((r) => [r.path, r.worktreeDirty]), [
    ["edited file.txt", true],
    ["staged.txt", false],
    ["new name.txt", false],
    ["conflict.txt", true],
    ["untracked dir/file.txt", true],
  ]);
  assertEquals(records[2].line.endsWith("\0old name.txt"), true);
  assertThrows(() => parsePorcelainV2("# branch.oid x\0"), Error);
});

Deno.test("canonicalScopeDigest ignores entry order and sees every field", async () => {
  const one = { mode: "100644", oid: A, path: "a" };
  const two = { mode: "100644", oid: B, path: "b" };
  assertEquals(
    await canonicalScopeDigest([one, two]),
    await canonicalScopeDigest([two, one]),
  );
  assertEquals(
    (await canonicalScopeDigest([one])) ===
      (await canonicalScopeDigest([{ ...one, mode: "100755" }])),
    false,
  );
  assertEquals(
    (await canonicalScopeDigest([])) === (await canonicalScopeDigest([one])),
    false,
  );
});

Deno.test("zeroOid matches the object format", () => {
  assertEquals(zeroOid("sha1").length, 40);
  assertEquals(zeroOid("sha256").length, 64);
  assertEquals(isZeroOid(zeroOid("sha256")), true);
  assertEquals(isZeroOid(A), false);
});
