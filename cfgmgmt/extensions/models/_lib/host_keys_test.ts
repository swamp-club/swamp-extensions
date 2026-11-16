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
import {
  HOST_KEY_POLICY_ENV,
  hostKeyLineIssue,
  type HostKeyPolicy,
  hostKeyPolicyIssue,
  nodeHostKeys,
} from "./host_keys.ts";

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
// whatever key a host presents on first contact; one without the policy
// cannot be made to refuse that; one without key content cannot take a key
// from a vault, and one that does not mark it sensitive leaks it.
Deno.test("every model that connects over SSH takes pinned host keys, a host key policy and key content", async () => {
  const dir = new URL("../", import.meta.url);
  let checked = 0;
  for await (const entry of Deno.readDir(dir)) {
    if (!entry.name.endsWith(".ts") || entry.name.endsWith("_test.ts")) {
      continue;
    }
    const source = await Deno.readTextFile(new URL(entry.name, dir));
    if (!source.includes("getConnection(")) continue;
    const { model } = await import(new URL(entry.name, dir).href);
    const prefix = entry.name === "node.ts" ? "ssh" : "node";
    const globals = model.globalArguments.shape as Record<string, z.ZodType>;
    const inputs = model.inputsSchema.shape as Record<string, z.ZodType>;
    for (const name of ["HostKeys", "HostKeyPolicy", "IdentityContent"]) {
      const field = `${prefix}${name}`;
      assert(
        field in globals,
        `${entry.name}: ${field} not in globalArguments`,
      );
      assert(field in inputs, `${entry.name}: ${field} not in inputsSchema`);
    }
    const content = `${prefix}IdentityContent`;
    assertEquals(globals[content].meta()?.sensitive, true, entry.name);
    assertEquals(inputs[content].meta()?.sensitive, true, entry.name);
    for (
      const [option, field] of [
        ["hostKeys", "HostKeys"],
        ["hostKeyPolicy", "HostKeyPolicy"],
        ["privateKeyContent", "IdentityContent"],
      ]
    ) {
      assert(
        new RegExp(
          `getConnection\\(\\{[^}]*${option}: g\\.${prefix}${field},`,
          "s",
        )
          .test(source),
        `${entry.name}: getConnection is not given ${option}`,
      );
    }
    checked++;
  }
  // The walk found the SSH models at all (36 when this was written).
  assert(checked > 30, `only ${checked} SSH models found`);
});

Deno.test("host key policy: settings that refuse a connection, and those that do not", () => {
  const keys = [ED25519];
  const cases: [
    HostKeyPolicy | undefined,
    string[] | undefined,
    string | undefined,
    string | null,
  ][] = [
    // Nothing set: today's behaviour, keys or not.
    [undefined, undefined, undefined, null],
    [undefined, keys, undefined, null],
    // The definition asks for pinning.
    ["pinned", keys, undefined, null],
    ["pinned", undefined, undefined, "the definition's host key policy"],
    ["pinned", [], undefined, "the definition's host key policy"],
    // The definition asks for trust on first use.
    ["accept-new", undefined, undefined, null],
    ["accept-new", keys, undefined, "cannot be combined"],
    // The environment asks for pinning: a floor.
    [undefined, keys, "pinned", null],
    [undefined, undefined, "pinned", `${HOST_KEY_POLICY_ENV}=pinned`],
    ["pinned", keys, "pinned", null],
    ["accept-new", undefined, "pinned", "is refused"],
    // The environment asks for trust on first use: only a default.
    [undefined, undefined, "accept-new", null],
    [undefined, keys, "accept-new", null],
    ["pinned", undefined, "accept-new", "the definition's host key policy"],
    // Blank is unset; anything else unknown is an error, never ignored.
    [undefined, undefined, " ", null],
    [undefined, keys, "strict", "must be 'pinned' or 'accept-new'"],
    [undefined, keys, "PINNED", "must be 'pinned' or 'accept-new'"],
  ];
  for (const [policy, hostKeys, env, expected] of cases) {
    const issue = hostKeyPolicyIssue(policy, hostKeys, env);
    const label = JSON.stringify({ policy, hostKeys, env });
    if (expected === null) {
      assertEquals(issue, null, label);
    } else {
      assert(issue?.includes(expected), `${label}: ${issue}`);
    }
  }
});
