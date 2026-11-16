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

import { assert, assertEquals } from "@std/assert";
import {
  nodeIdentityContent,
  nodeIdentityContentInput,
  withTrailingNewline,
} from "./identity.ts";

Deno.test("a key without a final newline gets one, a key with one is unchanged", () => {
  assertEquals(withTrailingNewline("KEY"), "KEY\n");
  assertEquals(withTrailingNewline("KEY\n"), "KEY\n");
});

// swamp reads the sensitive marking from the field itself; zod passes
// metadata to clones but not into an .optional() wrapper, so the order of
// the calls decides whether the key is vaulted and redacted.
Deno.test("the key content field is sensitive in both schemas", () => {
  for (const field of [nodeIdentityContent, nodeIdentityContentInput]) {
    assertEquals(field.meta()?.sensitive, true);
    assert(field.safeParse(undefined).success);
    assert(!field.safeParse("").success);
  }
});
