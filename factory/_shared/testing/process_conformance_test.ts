// Copyright (C) 2026 Elder Swamp Club, Inc.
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

import { assertEquals, assertThrows } from "@std/assert";
import { FactoryError } from "../lib/errors.ts";
import {
  itemHousekeeping,
  ledgerHousekeeping,
  requireProcess,
} from "../lib/lifecycle.ts";
import {
  assertProcessConformance,
  type ProcessLifecycle,
} from "./process_conformance.ts";

const states = ["planning", "building", "done"];

function process(
  extra: ProcessLifecycle["transitions"] = {},
): ProcessLifecycle {
  return {
    states,
    transitions: {
      ...itemHousekeeping(states),
      demo_approve: {
        from: ["planning"],
        to: "building",
        requires: {
          when:
            '${{ self.data["note-findings-plan"].attributes.summary.blocking == 0 }}',
        },
      },
      demo_ship: { from: ["building"], to: "done" },
      ...extra,
    },
  };
}

Deno.test("process@1: a process with the housekeeping transitions passes", () => {
  assertProcessConformance(process(), "demo");
});

Deno.test("process@1: a missing, partial or conditional one fails", () => {
  const { note: _, ...without } = process().transitions;
  const cases: [ProcessLifecycle, string][] = [
    [{ states, transitions: without }, "is not declared"],
    [process({ note: { from: "*" } }), "leaves out the final states"],
    [process({ note: { from: ["planning", "building"] } }), "cannot run in"],
    [process({ note: { from: states, to: "done" } }), "must not move"],
    [process({ note: { from: states, limit: 0 } }), "must not move"],
    [
      process({ link: { from: states, requires: { when: "${{ true }}" } } }),
      "must not move the item or have a condition",
    ],
  ];
  for (const [lifecycle, message] of cases) {
    assertThrows(
      () => assertProcessConformance(lifecycle, "demo"),
      Error,
      message,
    );
  }
});

Deno.test("process@1: stage methods carry the prefix and gates name a kind", () => {
  assertThrows(
    () =>
      assertProcessConformance(
        process({ ship: { from: ["building"] } }),
        "demo",
      ),
    Error,
    'does not start with "demo_"',
  );
  assertThrows(
    () =>
      assertProcessConformance(
        process({
          demo_x: {
            from: ["building"],
            requires: {
              when: "${{ self.data['note-findings'].attributes.x == 0 }}",
            },
          },
        }),
        "demo",
      ),
    Error,
    'reads "note-findings"',
  );
});

Deno.test("requireProcess: refuses an item no lifecycle applies to", () => {
  const definition = { name: "wi-1" };
  assertEquals(
    requireProcess({ definition, lifecycle: { state: "planning" } }),
    "planning",
  );
  const error = assertThrows(
    () => requireProcess({ definition }),
    FactoryError,
  );
  assertEquals(error.code, "process_missing");
});

Deno.test("ledgerHousekeeping: names each method from every state", () => {
  assertEquals(ledgerHousekeeping(["open", "closed"], ["record", "summary"]), {
    record: { from: ["open", "closed"] },
    summary: { from: ["open", "closed"] },
  });
});

Deno.test("process@1: open may be the process's first transition", () => {
  const states = ["new", "planning", "done"];
  assertProcessConformance({
    states,
    transitions: {
      ...itemHousekeeping(states),
      open: { from: ["new"], to: "planning" },
      acme_finish: { from: ["planning"], to: "done" },
    },
  }, "acme");
});
