import { assert, assertEquals } from "jsr:@std/assert@1.0.19";
import {
  readSwampifyCandidateSet,
  readSwampifyOffer,
  SWAMPIFY_JSON_SCHEMA_FILES,
} from "./swampify.ts";

// swampify.ts is a copy of swamp core's src/domain/agent_sessions/swampify.ts,
// changed only in its zod import specifier; core owns its unit and property
// tests. The copy is checked here against core's generated JSON Schemas,
// copied beside it from the same commit. A drift means the copy was edited by
// hand or core's contract moved on without a re-copy.

for (const [file, generate] of SWAMPIFY_JSON_SCHEMA_FILES) {
  Deno.test(`contract copy: ${file} matches core's checked-in JSON Schema`, async () => {
    const checkedIn = JSON.parse(
      await Deno.readTextFile(new URL(`./${file}`, import.meta.url)),
    );
    assertEquals(checkedIn, generate());
  });
}

Deno.test("contract copy: a v1 candidate set reads as older, so assess runs again", () => {
  const reading = readSwampifyCandidateSet({ schemaVersion: 1 });
  assert(reading.kind === "skipped");
  assertEquals(reading.reason, "older");
});

Deno.test("contract copy: an offer of a version above 1 reads as newer", () => {
  const reading = readSwampifyOffer({ schemaVersion: 2 });
  assert(reading.kind === "skipped");
  assertEquals(reading.reason, "newer");
});
