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

import { assertEquals, assertThrows } from "jsr:@std/assert@1.0.19";
import { redactUrls, swampBinary } from "./swamp_cli.ts";

Deno.test("swampBinary: the method's own swamp, a configured one, never deno", () => {
  assertEquals(
    swampBinary("", () => "/usr/local/bin/swamp"),
    "/usr/local/bin/swamp",
  );
  assertEquals(swampBinary("/opt/swamp", () => "/usr/bin/deno"), "/opt/swamp");
  assertThrows(
    () => swampBinary("", () => "/home/me/.deno/bin/deno"),
    Error,
    "run it with the installed swamp",
  );
  assertThrows(() => swampBinary("", () => "C:\\deno\\deno.exe"), Error);
});

Deno.test("redactUrls: every http(s) URL goes, the rest stays", () => {
  assertEquals(
    redactUrls(
      'failed: "https://storage.example/b/o?X-Goog-Signature=abc" and http://x.test/y.',
    ),
    'failed: "<url>" and <url>',
  );
});
