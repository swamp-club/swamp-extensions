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
import { attributionFrom, type By } from "./by.ts";
import { FactoryError } from "./errors.ts";

Deno.test("by: only a swamp service is verified", () => {
  const service = "service:lifecycle-trigger";
  assertEquals(attributionFrom({ initiatedBy: service }), {
    by: { kind: "swamp", id: service },
    verified: true,
    initiatedBy: service,
  });
  assertEquals(attributionFrom({ initiatedBy: "user:ana" }), {
    by: { kind: "person", id: "ana" },
    verified: false,
    initiatedBy: "user:ana",
  });
  assertEquals(attributionFrom({ initiatedBy: "ghost" }).by.id, "ghost");
  assertEquals(attributionFrom({}), {
    by: { kind: "person", id: "unknown" },
    verified: false,
  });
});

Deno.test("by: a claim is kept beside the principal and never verified", () => {
  const by: By = { kind: "agent", id: "reviewer", model: "m", version: "1" };
  assertEquals(attributionFrom({ initiatedBy: "service:webhook" }, by), {
    by,
    verified: false,
    initiatedBy: "service:webhook",
  });
});

Deno.test("by: a caller cannot claim to be swamp", () => {
  for (const claim of [{ kind: "swamp", id: "x" }, { kind: "agent", id: "" }]) {
    const error = assertThrows(
      () => attributionFrom({}, claim as By),
      FactoryError,
    );
    assertEquals(error.code, "by_invalid");
  }
});
