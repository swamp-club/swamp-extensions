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
import {
  actorFrom,
  actorLabel,
  JournalEventSchema,
  namedPerson,
  personName,
  WITHHELD_PERSON,
} from "./journal.ts";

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

Deno.test("actorLabel: the person the caller acted for, with the principal as via", () => {
  const nobody = "nobody";
  assertEquals(
    actorLabel({
      principal: "user:poller",
      source: "platform",
      asserted: "sam",
    }, nobody),
    "sam (via user:poller)",
  );
  assertEquals(
    actorLabel({ principal: null, source: "none", asserted: "sam" }, nobody),
    "sam",
  );
  assertEquals(
    actorLabel({ principal: "user:alice", source: "platform" }, nobody),
    "user:alice",
  );
  assertEquals(actorLabel({ principal: null, source: "none" }, nobody), nobody);
  assertEquals(
    actorLabel(
      { principal: null, source: "none", asserted: "sam" },
      nobody,
      (name) => `[${name}]`,
    ),
    "[sam]",
  );
  // Entries written before names were kept lowercased read the same way.
  assertEquals(
    actorLabel({ principal: null, source: "none", asserted: " Sam " }, nobody),
    "sam",
  );
});

Deno.test("namedPerson: a name that could break a notice or status line is withheld", () => {
  const as = (asserted: string) =>
    namedPerson({ principal: null, source: "none", asserted });
  assertEquals(as("sam@example.com"), { shown: true, name: "sam@example.com" });
  assertEquals(as("sam smith"), { shown: true, name: "sam smith" });
  // Not refused as unassigned, whatever the runtime's Unicode version.
  assertEquals(as("sam \u{1FAE9}"), { shown: true, name: "sam \u{1FAE9}" });
  assertEquals(as("a".repeat(64)), { shown: true, name: "a".repeat(64) });
  for (
    const name of [
      "a".repeat(65),
      "sam`x",
      'say "$HOME"',
      "sam\nnext line",
      "sam\u202Eevil",
      "sam\u200Bzero",
      "sam\u2028next",
      "sam\u2029next",
      "sam\u00A0smith",
      "sam\u2003admin",
      "sam\u3164",
    ]
  ) {
    assertEquals(as(name), { shown: false }, JSON.stringify(name));
  }
  assertEquals(
    namedPerson({ principal: "user:alice", source: "platform" }),
    null,
  );
  assertEquals(
    actorLabel(
      { principal: "user:poller", source: "platform", asserted: "sam`x" },
      "nobody",
    ),
    `${WITHHELD_PERSON} (via user:poller)`,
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
