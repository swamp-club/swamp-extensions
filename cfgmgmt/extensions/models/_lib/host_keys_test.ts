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
import type { z } from "zod";
import { hostKeyLineIssue, nodeHostKeys } from "./host_keys.ts";

const ED25519 =
  "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOMqqnkVzrm0SdG6UOoqKLsabgH5C9okWi0dh2l9GKJl";

Deno.test("host key lines are checked like @swamp/ssh hostKeys", () => {
  assertEquals(hostKeyLineIssue(ED25519), null);
  assertEquals(hostKeyLineIssue(`${ED25519} root@web-1`), null);
  assert(hostKeyLineIssue("ssh-ed25519") !== null);
  assert(hostKeyLineIssue("ssh-foo AAAA") !== null);
  assert(hostKeyLineIssue("ssh-ed25519 AAAAC3N") !== null, "unpadded");
  assert(hostKeyLineIssue(`${ED25519}\nssh-rsa AAAA`) !== null, "two lines");
});

Deno.test("nodeHostKeys refuses an empty list and bad lines", () => {
  assert(nodeHostKeys.safeParse(undefined).success);
  assert(nodeHostKeys.safeParse([ED25519]).success);
  assert(!nodeHostKeys.safeParse([]).success);
  assert(!nodeHostKeys.safeParse(["not a key"]).success);
});

// A model that connects over SSH without the field silently keeps trusting
// whatever key a host presents on first contact.
Deno.test("every model that connects over SSH takes pinned host keys", async () => {
  const dir = new URL("../", import.meta.url);
  let checked = 0;
  for await (const entry of Deno.readDir(dir)) {
    if (!entry.name.endsWith(".ts") || entry.name.endsWith("_test.ts")) {
      continue;
    }
    const source = await Deno.readTextFile(new URL(entry.name, dir));
    if (!source.includes("getConnection(")) continue;
    const { model } = await import(new URL(entry.name, dir).href);
    const field = entry.name === "node.ts" ? "sshHostKeys" : "nodeHostKeys";
    const globals = model.globalArguments.shape as Record<string, z.ZodType>;
    const inputs = model.inputsSchema.shape as Record<string, z.ZodType>;
    assert(field in globals, `${entry.name}: ${field} not in globalArguments`);
    assert(field in inputs, `${entry.name}: ${field} not in inputsSchema`);
    assert(
      /getConnection\(\{[^}]*hostKeys: g\.(node|ssh)HostKeys,/s.test(source),
      `${entry.name}: getConnection is not given the host keys`,
    );
    checked++;
  }
  // The walk found the SSH models at all (36 when this was written).
  assert(checked > 30, `only ${checked} SSH models found`);
});
