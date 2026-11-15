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

import { assert, assertEquals, assertNotEquals } from "jsr:@std/assert@1.0.19";
import { connectionFacts, proxyDigest, splitOption } from "./route.ts";
import { type EffectiveTransport, mergeTransport } from "./hosts.ts";
import { TransportSchema } from "./schemas.ts";

type SshEffective = Extract<EffectiveTransport, { kind: "ssh" }>;

const KEY_A = `ssh-ed25519 ${btoa("host-key-a-bytes")} root@a`;

function ssh(fields: Record<string, unknown>): SshEffective {
  const t = mergeTransport(TransportSchema.parse({ kind: "ssh", ...fields }));
  if (t.kind !== "ssh") throw new Error("expected ssh");
  return t;
}

Deno.test("splitOption: Key=Value, Key Value, whitespace and case", () => {
  assertEquals(splitOption("BindAddress=10.0.0.5"), {
    keyword: "bindaddress",
    value: "10.0.0.5",
  });
  assertEquals(splitOption("  bindaddress   10.0.0.5  "), {
    keyword: "bindaddress",
    value: "10.0.0.5",
  });
  assertEquals(splitOption("ProxyCommand = nc -X 5 %h %p"), {
    keyword: "proxycommand",
    value: "nc -X 5 %h %p",
  });
});

Deno.test("proxyDigest: absent with no proxy settings", async () => {
  assertEquals(await proxyDigest(ssh({})), undefined);
  assertEquals(
    await proxyDigest(ssh({ extraOptions: ["ServerAliveCountMax=3"] })),
    undefined,
  );
});

Deno.test("proxyDigest: equal for equal settings, a 64-char hex digest", async () => {
  const a = await proxyDigest(ssh({ proxyJump: "bastion.example.com" }));
  const b = await proxyDigest(ssh({ proxyJump: "bastion.example.com" }));
  assertEquals(a, b);
  assert(/^[0-9a-f]{64}$/.test(a ?? ""), `unexpected digest ${a}`);
});

Deno.test("proxyDigest: differs when any proxy setting differs", async () => {
  const digests = await Promise.all([
    proxyDigest(ssh({ proxyJump: "bastion-1" })),
    proxyDigest(ssh({ proxyJump: "bastion-2" })),
    proxyDigest(ssh({ proxyCommand: "nc bastion-1 22" })),
    proxyDigest(ssh({ extraOptions: ["ProxyJump=bastion-3"] })),
    proxyDigest(ssh({ proxyJump: "bastion-1", proxyCommand: "nc x 22" })),
  ]);
  assertEquals(new Set(digests).size, digests.length);
});

Deno.test("proxyDigest: the proxyJump field and a ProxyJump extra option are the same setting", async () => {
  // `-J host` and `-o ProxyJump=host` pass ssh the same thing.
  assertEquals(
    await proxyDigest(ssh({ proxyJump: "bastion-1" })),
    await proxyDigest(ssh({ extraOptions: ["ProxyJump=bastion-1"] })),
  );
});

Deno.test("proxyDigest: keyword case and option form do not matter, order does", async () => {
  assertEquals(
    await proxyDigest(ssh({ extraOptions: ["ProxyJump=bastion"] })),
    await proxyDigest(ssh({ extraOptions: ["proxyjump bastion"] })),
  );
  assertNotEquals(
    await proxyDigest(
      ssh({ extraOptions: ["ProxyJump=a", "ProxyCommand=nc b 22"] }),
    ),
    await proxyDigest(
      ssh({ extraOptions: ["ProxyCommand=nc b 22", "ProxyJump=a"] }),
    ),
  );
});

Deno.test("connectionFacts: tailscale hosts have none", async () => {
  const t = mergeTransport(TransportSchema.parse({ kind: "tailscale" }));
  assertEquals(await connectionFacts(t), undefined);
});

Deno.test("connectionFacts: defaults report only ControlMaster", async () => {
  assertEquals(await connectionFacts(ssh({})), { controlMaster: true });
  assertEquals(
    await connectionFacts(ssh({ controlMaster: { enabled: false } })),
    { controlMaster: false },
  );
});

Deno.test("connectionFacts: first BindAddress, control options verbatim", async () => {
  const facts = await connectionFacts(ssh({
    extraOptions: [
      "ServerAliveCountMax=3",
      "BindAddress 192.0.2.10",
      "ControlPersist=60",
      "BindAddress=192.0.2.99",
      "controlpath=/tmp/cm-%C",
    ],
  }));
  assertEquals(facts?.bindAddress, "192.0.2.10");
  assertEquals(facts?.controlOptions, [
    "ControlPersist=60",
    "controlpath=/tmp/cm-%C",
  ]);
  assertEquals(facts?.proxyDigest, undefined);
});

Deno.test("connectionFacts: host-key policy is pinned with hostKeys only, absent with neither", async () => {
  assertEquals(
    (await connectionFacts(ssh({ hostKeys: [KEY_A] })))?.hostKeyPolicy,
    "pinned",
  );
  assertEquals(
    (await connectionFacts(ssh({ hostKeyPolicy: "insecure" })))?.hostKeyPolicy,
    "insecure",
  );
  assertEquals(
    (await connectionFacts(ssh({ strictHostKeyChecking: "no" })))
      ?.hostKeyPolicy,
    undefined,
  );
});

Deno.test("connectionFacts: never carries proxy values", async () => {
  const facts = await connectionFacts(ssh({
    proxyCommand: "ssh -W %h:%p user:s3cret@bastion",
    extraOptions: ["ProxyJump=jump-secret-host"],
  }));
  const serialized = JSON.stringify(facts);
  assert(!serialized.includes("s3cret"));
  assert(!serialized.includes("jump-secret-host"));
  assert(facts?.proxyDigest !== undefined);
});
