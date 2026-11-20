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
import { actorFrom, JournalEventSchema, personName } from "./journal.ts";

Deno.test("actorFrom: the platform's initiatedBy is the principal", () => {
  assertEquals(actorFrom({ tagOverrides: { initiatedBy: "user:alice" } }), {
    principal: "user:alice",
    source: "platform",
  });
});

Deno.test("actorFrom: no initiatedBy (webhook, remote worker, nested run) is recorded as none", () => {
  assertEquals(actorFrom({}), { principal: null, source: "none" });
  assertEquals(actorFrom({ tagOverrides: { initiatedBy: "" } }), {
    principal: null,
    source: "none",
  });
});

Deno.test("actorFrom: an asserted actor is kept beside the principal, not in place of it", () => {
  assertEquals(
    actorFrom({ tagOverrides: { initiatedBy: "user:bot" } }, "linear:jane"),
    { principal: "user:bot", source: "platform", asserted: "linear:jane" },
  );
});

Deno.test("actorFrom: an asserted person is trimmed and lowercased, and a blank one is none", () => {
  const ctx = { tagOverrides: { initiatedBy: "user:alice" } };
  assertEquals(actorFrom(ctx, " Sam ").asserted, "sam");
  assertEquals(actorFrom(ctx, "SAM").asserted, "sam");
  assertEquals(actorFrom(ctx, "   ").asserted, undefined);
  assertEquals(personName("Seth"), "seth");
});

Deno.test("retargeted: the event carries both ref maps and a reason", () => {
  const base = {
    at: "2026-09-30T00:00:00.000Z",
    era: "e",
    stage: "triage",
    cycle: 1,
    actor: { principal: null, source: "none" as const },
    type: "retargeted" as const,
    from: { "swamp-club": "12" },
    to: { "swamp-club": "7" },
  };
  assertEquals(
    JournalEventSchema.safeParse({ ...base, reason: "duplicate" }).success,
    true,
  );
  assertEquals(
    JournalEventSchema.safeParse({ ...base, reason: "" }).success,
    false,
  );
  assertEquals(JournalEventSchema.safeParse(base).success, false);
});

Deno.test("awaiting: a park at the dispatch cap carries the cap it hit", () => {
  const base = {
    at: "2026-09-30T00:00:00.000Z",
    era: "e",
    stage: "triage",
    cycle: 1,
    actor: { principal: null, source: "none" as const },
    type: "awaiting" as const,
    exits: [],
  };
  assertEquals(JournalEventSchema.safeParse(base).success, true);
  assertEquals(
    JournalEventSchema.safeParse({
      ...base,
      dispatchOverride: { count: 2, limit: 2, granted: 0 },
    }).success,
    true,
  );
  assertEquals(
    JournalEventSchema.safeParse({
      ...base,
      dispatchOverride: { count: 2, limit: 0, granted: 0 },
    }).success,
    false,
  );
  assertEquals(
    JournalEventSchema.safeParse({
      ...base,
      dispatchOverride: { count: 2, limit: 2, granted: 0, extra: 1 },
    }).success,
    false,
  );
});
