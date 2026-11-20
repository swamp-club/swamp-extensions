// Copyright (C) 2026 Adam Jacob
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

import {
  assert,
  assertEquals,
  assertRejects,
  assertStringIncludes,
  assertThrows,
} from "@std/assert";
import { model, networkContains, parseNetwork } from "./firewall.ts";
import {
  fakeContext,
  type FakeRule,
  type LogLine,
  withFakeSsh,
} from "./_lib/fake_ssh.ts";

const base = {
  nodeHost: "fw-1",
  port: 80,
  protocol: "tcp",
  action: "allow",
};

function args(overrides: Record<string, unknown> = {}) {
  return model.globalArguments.parse({ ...base, ...overrides });
}

function ufw(status: string): FakeRule[] {
  return [
    { match: "head -1", stdout: "Status: active\n" },
    {
      match: "ufw status",
      stdout:
        "Status: active\n\nTo                         Action      From\n" +
        "--                         ------      ----\n" + status,
    },
  ];
}

// A running firewalld whose permanent config holds none of the wanted rules:
// the fake answers unmatched commands with exit 0, which a --query would read
// as "already saved".
const FIREWALLD: FakeRule[] = [
  { match: "firewall-cmd --state", stdout: "running\n" },
  { match: "firewall-cmd --permanent --query-", exitCode: 1 },
  {
    match: "firewall-cmd --help",
    stdout:
      "Usage: firewall-cmd [OPTIONS...]\n  --check-config  Check permanent configuration\n",
  },
];

function iptables(rules: string): FakeRule[] {
  return [{
    match: "iptables -S",
    stdout: "-P INPUT ACCEPT\n-P OUTPUT ACCEPT\n" + rules,
  }];
}

async function checkStatus(rules: FakeRule[], overrides = {}) {
  let status: unknown;
  await withFakeSsh(rules, async () => {
    const ctx = fakeContext(args(overrides));
    await model.methods.check.execute({}, ctx);
    status = ctx.writes[0].data.status;
  });
  return status;
}

Deno.test("firewall check: iptables dpt:8080 does not satisfy port 80", async () => {
  assertEquals(
    await checkStatus(
      iptables("-A INPUT -p tcp -m tcp --dport 8080 -j ACCEPT\n"),
    ),
    "non_compliant",
  );
  assertEquals(
    await checkStatus(
      iptables("-A INPUT -p tcp -m tcp --dport 80 -j ACCEPT\n"),
    ),
    "compliant",
  );
});

Deno.test("firewall check: iptables action and source are matched", async () => {
  const drop = iptables("-A INPUT -p tcp -m tcp --dport 80 -j DROP\n");
  assertEquals(await checkStatus(drop), "non_compliant");
  assertEquals(await checkStatus(drop, { action: "deny" }), "compliant");
  const sourced = iptables(
    "-A INPUT -s 10.0.0.5/32 -p tcp -m tcp --dport 80 -j ACCEPT\n",
  );
  assertEquals(await checkStatus(sourced), "non_compliant");
  assertEquals(
    await checkStatus(sourced, { source: "10.0.0.5" }),
    "compliant",
  );
});

Deno.test("firewall check: ufw 8080/tcp does not satisfy 80/tcp", async () => {
  assertEquals(
    await checkStatus(ufw("8080/tcp                   ALLOW       Anywhere\n")),
    "non_compliant",
  );
  assertEquals(
    await checkStatus(ufw("80/tcp                     ALLOW       Anywhere\n")),
    "compliant",
  );
});

Deno.test("firewall check: ufw action and direction are matched", async () => {
  const deny = ufw("80/tcp                     DENY        Anywhere\n");
  assertEquals(await checkStatus(deny), "non_compliant");
  assertEquals(await checkStatus(deny, { action: "deny" }), "compliant");
  const out = ufw("80/tcp                     ALLOW OUT   Anywhere\n");
  assertEquals(await checkStatus(out), "non_compliant");
  assertEquals(await checkStatus(out, { direction: "out" }), "compliant");
  const sourced = ufw("80/tcp                     ALLOW       10.0.0.0/8\n");
  assertEquals(await checkStatus(sourced), "non_compliant");
  assertEquals(
    await checkStatus(sourced, { source: "10.0.0.0/8" }),
    "compliant",
  );
});

Deno.test("firewall check: firewalld rich rule action and port are matched", async () => {
  const rule = (port: string, action: string) => [...FIREWALLD, {
    match: "--list-rich-rules",
    stdout:
      `rule family="ipv4" source address="10.0.0.0/8" port port="${port}" protocol="tcp" ${action}\n`,
  }];
  const src = { source: "10.0.0.0/8" };
  assertEquals(await checkStatus(rule("80", "accept"), src), "compliant");
  assertEquals(await checkStatus(rule("80", "drop"), src), "non_compliant");
  assertEquals(await checkStatus(rule("8080", "accept"), src), "non_compliant");
});

Deno.test("firewall check: firewalld outbound rules fail clearly", async () => {
  await withFakeSsh([...FIREWALLD], async () => {
    const ctx = fakeContext(args({ direction: "out" }));
    await assertRejects(() => model.methods.check.execute({}, ctx));
    assertEquals(ctx.writes[0].data.status, "failed");
  });
});

Deno.test("firewall: no backend fails check and apply", async () => {
  await withFakeSsh([
    { match: "command -v iptables", exitCode: 1 },
  ], async (fake) => {
    for (const method of [model.methods.check, model.methods.apply]) {
      const ctx = fakeContext(args());
      await assertRejects(() => method.execute({}, ctx), Error, "No firewall");
      assertEquals(ctx.writes.length, 1);
      assertEquals(ctx.writes[0].data.status, "failed");
      assertEquals(ctx.writes[0].data.changes, []);
    }
    for (const cmd of await fake.commands()) {
      assertEquals(/iptables -A|ufw allow|--permanent/.test(cmd), false, cmd);
    }
  });
});

Deno.test("firewall apply: firewalld rich rule is quoted once", async () => {
  await withFakeSsh([...FIREWALLD], async (fake) => {
    const ctx = fakeContext(args({ source: "10.0.0.0/8" }));
    await model.methods.apply.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "applied");
    const cmds = await fake.commands();
    assertEquals(
      cmds.includes(
        `firewall-cmd --permanent --add-rich-rule='rule family="ipv4" source address="10.0.0.0/8" port port="80" protocol="tcp" accept'`,
      ),
      true,
      cmds.join("\n"),
    );
    assertEquals(cmds.includes("firewall-cmd --reload"), true);
  });
});

Deno.test("firewall apply: ufw outbound rule uses out", async () => {
  await withFakeSsh(ufw(""), async (fake) => {
    const ctx = fakeContext(args({ direction: "out", action: "deny" }));
    await model.methods.apply.execute({}, ctx);
    assertEquals(
      (await fake.commands()).includes("ufw deny out 80/tcp"),
      true,
    );
  });
});

Deno.test("firewall apply: a failing iptables command records failed", async () => {
  await withFakeSsh([
    ...iptables(""),
    { match: "iptables -A", exitCode: 1, stdout: "permission denied" },
  ], async () => {
    const ctx = fakeContext(args());
    await assertRejects(
      () => model.methods.apply.execute({}, ctx),
      Error,
      "exit code 1",
    );
    assertEquals(ctx.writes.length, 1);
    assertEquals(ctx.writes[0].data.status, "failed");
  });
});

Deno.test("firewall apply: a failing firewalld reload records failed", async () => {
  await withFakeSsh([
    ...FIREWALLD,
    { match: "firewall-cmd --reload", exitCode: 1 },
  ], async () => {
    const ctx = fakeContext(args({ source: "10.0.0.0/8" }));
    await assertRejects(() => model.methods.apply.execute({}, ctx));
    assertEquals(ctx.writes[0].data.status, "failed");
  });
});

const SECRET = "s3cret-become-pw";
const BECOME = { become: true, becomePassword: SECRET };

/** No log line carries the become password or an interpolated host. */
function assertCleanLogs(logs: LogLine[], host: string) {
  for (const line of logs) {
    const text = line.message + JSON.stringify(line.props ?? {});
    assertEquals(text.includes(SECRET), false, `log leaks secret: ${text}`);
    assertEquals(line.message.includes(host), false, line.message);
  }
}

Deno.test("firewall check: logs entry and completion without secrets", async () => {
  await withFakeSsh(iptables(""), async () => {
    const ctx = fakeContext(args(BECOME));
    await model.methods.check.execute({}, ctx);
    const info = ctx.logs.filter((l) => l.level === "info");
    assert(info.some((l) => l.message.startsWith("Checking ")));
    assert(info.some((l) =>
      l.message.endsWith("is {status}") &&
      l.props?.status === ctx.writes[0].data.status
    ));
    assertCleanLogs(ctx.logs, "fw-1");
  });
});

Deno.test("firewall apply: a failure logs an error without secrets", async () => {
  await withFakeSsh(
    [...iptables(""), { match: "iptables -A", exitCode: 1 }],
    async () => {
      const ctx = fakeContext(args(BECOME));
      await assertRejects(() => model.methods.apply.execute({}, ctx));
      assertEquals(ctx.writes[ctx.writes.length - 1].data.status, "failed");
      assert(ctx.logs.some((l) => l.message.startsWith("Applying ")));
      const errors = ctx.logs.filter((l) => l.level === "error");
      assertEquals(errors.length, 1);
      assertStringIncludes(String(errors[0].props?.error), "iptables failed");
      assertCleanLogs(ctx.logs, "fw-1");
    },
  );
});

Deno.test("firewall: a port outside 1-65535 or not an integer is rejected", () => {
  assertThrows(() => args({ port: 0 }));
  assertThrows(() => args({ port: 65536 }));
  assertThrows(() => args({ port: 80.5 }));
});

// Status lines below are copied from real ufw 0.36.2, `iptables -S` and
// firewalld 2.1.1 (offline) output.
const UFW_TWO_DESTINATIONS =
  "10.0.0.5 8080/tcp          ALLOW       10.0.0.0/24                # app-42-lan\n" +
  "10.0.0.6 8080/tcp          ALLOW       10.0.0.0/24                # app-43-lan\n";
const APP_42 = {
  port: 8080,
  source: "10.0.0.0/24",
  destination: "10.0.0.5",
  comment: "app-42-lan",
};

async function applyCommands(rules: FakeRule[], overrides = {}) {
  let commands: string[] = [];
  await withFakeSsh(rules, async (fake) => {
    await model.methods.apply.execute({}, fakeContext(args(overrides)));
    commands = await fake.commands();
  });
  return commands;
}

Deno.test("firewall check: ufw tells rules apart by destination and comment", async () => {
  const rules = ufw(UFW_TWO_DESTINATIONS);
  assertEquals(await checkStatus(rules, APP_42), "compliant");
  assertEquals(
    await checkStatus(rules, { ...APP_42, comment: "app-43-lan" }),
    "non_compliant",
  );
  assertEquals(
    await checkStatus(rules, { ...APP_42, destination: "10.0.0.7" }),
    "non_compliant",
  );
  const { comment: _comment, ...noComment } = APP_42;
  assertEquals(await checkStatus(rules, noComment), "compliant");
  const { destination: _destination, ...noDestination } = APP_42;
  assertEquals(await checkStatus(rules, noDestination), "non_compliant");
});

Deno.test("firewall check: ufw reads v6 and outbound lines", async () => {
  assertEquals(
    await checkStatus(
      ufw("80/tcp (v6)                ALLOW       Anywhere (v6)\n"),
    ),
    "compliant",
  );
  assertEquals(
    await checkStatus(
      ufw(
        "2001:db8::1 85/tcp         ALLOW       Anywhere (v6)              # six\n",
      ),
      { port: 85, destination: "2001:db8::1", comment: "six" },
    ),
    "compliant",
  );
  assertEquals(
    await checkStatus(
      ufw(
        "10.0.0.8 83/tcp            ALLOW OUT   Anywhere                   # outbound\n",
      ),
      { port: 83, destination: "10.0.0.8", direction: "out" },
    ),
    "compliant",
  );
});

Deno.test("firewall check: an existing config never matches a ufw rule with a destination", async () => {
  const rules = ufw("10.0.0.5 80/tcp            ALLOW       Anywhere\n");
  assertEquals(await checkStatus(rules), "non_compliant");
});

Deno.test("firewall check: ufw prints single-host addresses without a prefix", async () => {
  const rule = ufw("10.0.0.10 84/tcp           ALLOW       10.0.0.9\n");
  assertEquals(
    await checkStatus(rule, {
      port: 84,
      source: "10.0.0.9/32",
      destination: "10.0.0.10/32",
    }),
    "compliant",
  );
  const v6 = ufw("85/tcp (v6)                ALLOW       2001:db8::1\n");
  assertEquals(
    await checkStatus(v6, { port: 85, source: "2001:db8::1/128" }),
    "compliant",
  );
});

Deno.test("firewall check: a /32 IPv6 network keeps its prefix on ufw", async () => {
  const rule = ufw("85/tcp (v6)                ALLOW       2001:db8::/32\n");
  assertEquals(
    await checkStatus(rule, { port: 85, source: "2001:db8::/32" }),
    "compliant",
  );
  assertEquals(
    await checkStatus(rule, { port: 85, source: "2001:db8::" }),
    "non_compliant",
  );
});

Deno.test("firewall apply: ufw adds with the comment and deletes without it", async () => {
  const added = await applyCommands(ufw(""), APP_42);
  assertEquals(
    added.includes(
      "ufw allow from '10.0.0.0/24' to '10.0.0.5' port 8080 proto tcp comment 'app-42-lan'",
    ),
    true,
    added.join("\n"),
  );
  const deleted = await applyCommands(ufw(UFW_TWO_DESTINATIONS), {
    ...APP_42,
    ensure: "absent",
  });
  assertEquals(
    deleted.includes(
      "ufw delete allow from '10.0.0.0/24' to '10.0.0.5' port 8080 proto tcp",
    ),
    true,
    deleted.join("\n"),
  );
  assertEquals(deleted.some((c) => c.includes("app-43-lan")), false);
});

Deno.test("firewall apply: ufw with a differing comment updates the rule", async () => {
  const commands = await applyCommands(ufw(UFW_TWO_DESTINATIONS), {
    ...APP_42,
    comment: "renamed",
  });
  assertEquals(
    commands.some((c) => c.startsWith("ufw allow") && c.includes("'renamed'")),
    true,
    commands.join("\n"),
  );
});

Deno.test("firewall apply: ufw destination without a source uses from any", async () => {
  const commands = await applyCommands(ufw(""), {
    destination: "10.0.0.7",
    direction: "out",
  });
  assertEquals(
    commands.includes(
      "ufw allow out from any to '10.0.0.7' port 80 proto tcp",
    ),
    true,
    commands.join("\n"),
  );
});

Deno.test("firewall apply: commands for existing configs are unchanged", async () => {
  assertEquals(
    (await applyCommands(ufw(""))).includes("ufw allow 80/tcp"),
    true,
  );
  assertEquals(
    (await applyCommands(ufw(""), { source: "10.0.0.0/8" })).includes(
      "ufw allow from '10.0.0.0/8' to any port 80 proto tcp",
    ),
    true,
  );
  assertEquals(
    (await applyCommands(iptables(""))).includes(
      "iptables -A INPUT -p tcp --dport 80 -j ACCEPT",
    ),
    true,
  );
  assertEquals(
    (await applyCommands([...FIREWALLD])).includes(
      "firewall-cmd --permanent --add-port=80/tcp",
    ),
    true,
  );
});

function firewalldRich(rules: string): FakeRule[] {
  return [...FIREWALLD, { match: "--list-rich-rules", stdout: rules }];
}

Deno.test("firewall apply: firewalld destination sets family and uses a rich rule", async () => {
  const commands = await applyCommands([...FIREWALLD], {
    destination: "10.0.0.5",
  });
  assertEquals(
    commands.includes(
      `firewall-cmd --permanent --add-rich-rule='rule family="ipv4" destination address="10.0.0.5" port port="80" protocol="tcp" accept'`,
    ),
    true,
    commands.join("\n"),
  );
  const both = await applyCommands([...FIREWALLD], {
    source: "2001:db8::/64",
    destination: "2001:db8::1",
    action: "deny",
  });
  assertEquals(
    both.includes(
      `firewall-cmd --permanent --add-rich-rule='rule family="ipv6" source address="2001:db8::/64" destination address="2001:db8::1" port port="80" protocol="tcp" drop'`,
    ),
    true,
    both.join("\n"),
  );
});

Deno.test("firewall check: firewalld matches the destination exactly", async () => {
  const rules = firewalldRich(
    `rule family="ipv4" source address="10.0.0.0/24" destination address="10.0.0.6/32" port port="80" protocol="tcp" accept\n`,
  );
  const src = { source: "10.0.0.0/24" };
  assertEquals(
    await checkStatus(rules, { ...src, destination: "10.0.0.6/32" }),
    "compliant",
  );
  assertEquals(
    await checkStatus(rules, { ...src, destination: "10.0.0.7" }),
    "non_compliant",
  );
});

Deno.test("firewall: firewalld rejects a comment on check and apply", async () => {
  await withFakeSsh(firewalldRich(""), async (fake) => {
    for (const method of [model.methods.check, model.methods.apply]) {
      const ctx = fakeContext(args({ source: "10.0.0.0/8", comment: "x" }));
      await assertRejects(() => method.execute({}, ctx), Error, "comment");
      assertEquals(ctx.writes[0].data.status, "failed");
    }
    assertEquals(
      (await fake.commands()).some((c) => c.includes("--permanent")),
      false,
    );
  });
});

Deno.test("firewall check: iptables tells rules apart by destination and comment", async () => {
  const rules = iptables(
    `-A INPUT -d 10.0.0.5/32 -p tcp -m tcp --dport 80 -m comment --comment "app one" -j ACCEPT\n` +
      "-A INPUT -d 10.0.0.6/32 -p tcp -m tcp --dport 80 -m comment --comment app2 -j ACCEPT\n",
  );
  assertEquals(
    await checkStatus(rules, { destination: "10.0.0.5", comment: "app one" }),
    "compliant",
  );
  assertEquals(
    await checkStatus(rules, { destination: "10.0.0.6", comment: "app2" }),
    "compliant",
  );
  assertEquals(
    await checkStatus(rules, { destination: "10.0.0.5", comment: "app2" }),
    "non_compliant",
  );
  assertEquals(
    await checkStatus(rules, { destination: "10.0.0.5" }),
    "compliant",
  );
});

Deno.test("firewall check: an iptables comment is not read as options", async () => {
  const rules = iptables(
    `-A INPUT -p tcp -m tcp --dport 80 -m comment --comment "a -j DROP -d 10.0.0.9" -j ACCEPT\n`,
  );
  assertEquals(await checkStatus(rules), "compliant");
  assertEquals(await checkStatus(rules, { action: "deny" }), "non_compliant");
  assertEquals(
    await checkStatus(
      iptables(
        `-A INPUT -p tcp -m tcp --dport 80 -m comment --comment "say \\"-j DROP\\" now" -j ACCEPT\n`,
      ),
      { action: "deny" },
    ),
    "non_compliant",
  );
});

Deno.test("firewall apply: iptables carries destination and comment on add and delete", async () => {
  const wanted = { destination: "10.0.0.5", comment: "app one" };
  const added = await applyCommands(iptables(""), wanted);
  assertEquals(
    added.includes(
      "iptables -A INPUT -p tcp --dport 80 -d '10.0.0.5' -m comment --comment 'app one' -j ACCEPT",
    ),
    true,
    added.join("\n"),
  );
  const deleted = await applyCommands(
    iptables(
      `-A INPUT -d 10.0.0.5/32 -p tcp -m tcp --dport 80 -m comment --comment "app one" -j ACCEPT\n`,
    ),
    { ...wanted, ensure: "absent" },
  );
  assertEquals(
    deleted.includes(
      "iptables -D INPUT -p tcp --dport 80 -d '10.0.0.5' -m comment --comment 'app one' -j ACCEPT",
    ),
    true,
    deleted.join("\n"),
  );
});

Deno.test("firewall apply: iptables delete reuses a comment the config does not set", async () => {
  const deleted = await applyCommands(
    iptables(
      `-A INPUT -p tcp -m tcp --dport 80 -m comment --comment "say \\"hi\\"" -j ACCEPT\n`,
    ),
    { ensure: "absent" },
  );
  assertEquals(
    deleted.includes(
      `iptables -D INPUT -p tcp --dport 80 -m comment --comment 'say "hi"' -j ACCEPT`,
    ),
    true,
    deleted.join("\n"),
  );
});

const NARROWER_IPTABLES =
  "-A INPUT -d 10.0.0.5/32 -p tcp -m tcp --dport 80 -j DROP\n";
const NARROWER_RICH =
  `rule family="ipv4" destination address="10.0.0.5" port port="80" protocol="tcp" drop\n`;

for (
  const [name, rules, exact] of [
    [
      "iptables",
      iptables(NARROWER_IPTABLES),
      iptables(
        NARROWER_IPTABLES + "-A INPUT -p tcp -m tcp --dport 80 -j DROP\n",
      ),
    ],
    [
      "firewalld",
      firewalldRich(NARROWER_RICH),
      firewalldRich(
        NARROWER_RICH + `rule port port="80" protocol="tcp" drop\n`,
      ),
    ],
  ] as const
) {
  const mutating = /iptables -[AD] |--permanent/;

  Deno.test(`firewall check: ${name} reports a narrower rule instead of compliant`, async () => {
    await withFakeSsh([...rules], async () => {
      const ctx = fakeContext(args({ action: "deny" }));
      await model.methods.check.execute({}, ctx);
      const data = ctx.writes[0].data;
      assertEquals(data.status, "non_compliant");
      const current = data.current as Record<string, unknown>;
      assertEquals(current.ruleExists, false);
      assertStringIncludes(String(current.narrowerRule), "10.0.0.5");
      assertStringIncludes(String(data.changes), "10.0.0.5");
    });
  });

  Deno.test(`firewall apply: ${name} refuses to add a rule broader than a narrower one`, async () => {
    await withFakeSsh([...rules], async (fake) => {
      const ctx = fakeContext(args({ action: "deny" }));
      await assertRejects(
        () => model.methods.apply.execute({}, ctx),
        Error,
        "destination",
      );
      assertEquals(ctx.writes[0].data.status, "failed");
      for (const cmd of await fake.commands()) {
        assertEquals(mutating.test(cmd), false, cmd);
      }
    });
  });

  Deno.test(`firewall apply: ${name} ensure absent leaves a narrower rule alone`, async () => {
    await withFakeSsh([...rules], async (fake) => {
      const ctx = fakeContext(args({ action: "deny", ensure: "absent" }));
      await model.methods.apply.execute({}, ctx);
      assertEquals(ctx.writes[0].data.status, "compliant");
      for (const cmd of await fake.commands()) {
        assertEquals(mutating.test(cmd), false, cmd);
      }
    });
  });

  Deno.test(`firewall check: ${name} finds an exact rule listed after a narrower one`, async () => {
    await withFakeSsh([...exact], async () => {
      const ctx = fakeContext(args({ action: "deny" }));
      await model.methods.check.execute({}, ctx);
      const data = ctx.writes[0].data;
      assertEquals(data.status, "compliant");
      const current = data.current as Record<string, unknown>;
      assertEquals(current.narrowerRule, null);
    });
  });
}

Deno.test("firewall check: firewalld plain-port configs do not read rich rules", async () => {
  const rules = [
    ...FIREWALLD,
    {
      match: "--list-rich-rules",
      stdout:
        `rule family="ipv4" destination address="10.0.0.5" port port="80" protocol="tcp" accept\n`,
    },
    { match: "--list-ports", stdout: "\n" },
  ];
  const commands = await applyCommands(rules);
  assertEquals(
    commands.includes("firewall-cmd --permanent --add-port=80/tcp"),
    true,
    commands.join("\n"),
  );
});

Deno.test("firewall: ufw keeps adding the broader rule, as it always has", async () => {
  const commands = await applyCommands(
    ufw("10.0.0.5 80/tcp            ALLOW       Anywhere\n"),
  );
  assertEquals(
    commands.includes("ufw allow 80/tcp"),
    true,
    commands.join("\n"),
  );
});

Deno.test("firewall: an unsafe comment or destination is rejected", () => {
  for (
    const comment of [
      "",
      "it's",
      'a"b',
      "a#b",
      "a\\b",
      "a\nb",
      "$(id)",
      " leading",
      "trailing ",
      "two  spaces",
      "x".repeat(256),
    ]
  ) {
    assertThrows(() => args({ comment }), Error, undefined, comment);
  }
  assertEquals(args({ comment: "app-42 lan_1.x" }).comment, "app-42 lan_1.x");
  assertThrows(() => args({ destination: "10.0.0.5; id" }));
});

Deno.test("firewall apply: iptables with a comment still refuses to widen a narrower rule", async () => {
  await withFakeSsh(iptables(NARROWER_IPTABLES), async (fake) => {
    const ctx = fakeContext(args({ action: "deny", comment: "web" }));
    await assertRejects(
      () => model.methods.apply.execute({}, ctx),
      Error,
      "destination",
    );
    for (const cmd of await fake.commands()) {
      assertEquals(/iptables -[AD] /.test(cmd), false, cmd);
    }
  });
});

Deno.test("firewall check: a negated iptables destination matches nothing", async () => {
  const rules = iptables(
    "-A INPUT ! -d 10.0.0.5/32 -p tcp -m tcp --dport 80 -j ACCEPT\n",
  );
  assertEquals(
    await checkStatus(rules, { destination: "10.0.0.5" }),
    "non_compliant",
  );
  await withFakeSsh([...rules], async () => {
    const ctx = fakeContext(args());
    await model.methods.check.execute({}, ctx);
    const current = ctx.writes[0].data.current as Record<string, unknown>;
    assertEquals(current.ruleExists, false);
    assertEquals(current.narrowerRule, null);
  });
});

Deno.test("firewall check: a negated firewalld destination matches nothing", async () => {
  const rules = firewalldRich(
    `rule family="ipv4" destination NOT address="10.0.0.5" port port="80" protocol="tcp" drop\n`,
  );
  assertEquals(await checkStatus(rules, { action: "deny" }), "non_compliant");
  assertEquals(
    await checkStatus(rules, { action: "deny", destination: "10.0.0.5" }),
    "non_compliant",
  );
});

Deno.test("firewall check: a firewalld log prefix is not read as a destination", async () => {
  const rules = firewalldRich(
    `rule family="ipv4" source address="10.0.0.0/8" port port="80" protocol="tcp" log prefix="destination blocked" accept\n`,
  );
  assertEquals(
    await checkStatus(rules, { source: "10.0.0.0/8" }),
    "compliant",
  );
});

Deno.test("firewall apply: iptables delete keeps an empty existing comment", async () => {
  const deleted = await applyCommands(
    iptables(
      `-A INPUT -p tcp -m tcp --dport 80 -m comment --comment "" -j ACCEPT\n`,
    ),
    { ensure: "absent" },
  );
  assertEquals(
    deleted.includes(
      "iptables -D INPUT -p tcp --dport 80 -m comment --comment '' -j ACCEPT",
    ),
    true,
    deleted.join("\n"),
  );
});

// ---- swamp-club #4776: address check and backend pre-check before the change

Deno.test("firewall: parseNetwork accepts the address forms the backends take", () => {
  for (
    const ok of [
      "10.0.0.1",
      "10.0.0.0/8",
      "0.0.0.0/0",
      "10.0.0.0/255.0.0.0",
      "2001:db8::1",
      "2001:db8::/32",
      "::",
      "::/0",
      "::ffff:10.0.0.1",
      "fe80:0:0:0:0:0:0:1/128",
    ]
  ) {
    assert(parseNetwork(ok) !== null, ok);
  }
  for (
    const bad of [
      "1.2.3/99",
      "1.2.3",
      "256.0.0.1",
      "10.0.0.0/33",
      "10.0.0.0/255.0.255.0",
      "2001:db8::/129",
      "2001::db8::1",
      "1:2:3:4:5:6:7:8:9",
      "::g",
      "10.0.0.0/8/8",
      "/",
      ":::",
      "1.2.3.4::",
      "1.2.3.4::1",
      "010.0.0.1",
      "10.0.0.0/08",
    ]
  ) {
    assertEquals(parseNetwork(bad), null, bad);
  }
});

Deno.test("firewall: networkContains compares prefixes and maps IPv4 in IPv6", () => {
  assert(networkContains("10.0.0.0/8", "10.20.30.40"));
  assert(!networkContains("10.0.0.0/8", "11.0.0.1"));
  assert(networkContains("192.0.2.7", "192.0.2.7"));
  assert(networkContains("192.0.2.0/255.255.255.0", "192.0.2.99"));
  assert(networkContains("0.0.0.0/0", "203.0.113.5"));
  assert(networkContains("2001:db8::/32", "2001:db8:1::5"));
  assert(!networkContains("2001:db8::/32", "2001:db9::5"));
  assert(networkContains("10.0.0.0/8", "::ffff:10.1.2.3"));
  assert(!networkContains("10.0.0.0/8", "2001:db8::1"));
  // An IPv4-mapped network compares as IPv4 too.
  assert(networkContains("::ffff:0:0/96", "10.1.2.3"));
  assert(networkContains("::ffff:a00:0/104", "10.1.2.3"));
  assert(!networkContains("::ffff:a00:0/104", "11.0.0.1"));
});

Deno.test("firewall: a malformed source or destination fails before connecting", async () => {
  await withFakeSsh(iptables(""), async (fake) => {
    for (const method of [model.methods.check, model.methods.apply]) {
      for (
        const bad of [{ source: "1.2.3/99" }, { destination: "300.1.1.1" }]
      ) {
        const ctx = fakeContext(args(bad));
        await assertRejects(
          () => method.execute({}, ctx),
          Error,
          "is not an IPv4 or IPv6 address or network",
        );
        assertEquals(ctx.writes[0].data.status, "failed");
      }
    }
    assertEquals(await fake.commands(), []);
  });
});

Deno.test("firewall apply: ufw runs --dry-run of the same command first", async () => {
  await withFakeSsh(ufw(""), async (fake) => {
    const ctx = fakeContext(args({ source: "10.0.0.0/8", comment: "web" }));
    await model.methods.apply.execute({}, ctx);
    const cmds = await fake.commands();
    const live =
      "ufw allow from '10.0.0.0/8' to any port 80 proto tcp comment 'web'";
    const dry = cmds.indexOf(live.replace("ufw ", "ufw --dry-run "));
    assert(dry >= 0, cmds.join("\n"));
    assert(dry < cmds.indexOf(live), cmds.join("\n"));
    assertEquals(ctx.writes[0].data.preCheck, "ufw --dry-run");
  });
});

Deno.test("firewall apply: a failing ufw --dry-run refuses before the live change", async () => {
  await withFakeSsh([
    ...ufw(""),
    {
      match: "ufw --dry-run",
      exitCode: 1,
      stdout: "ERROR: Bad source address",
    },
  ], async (fake) => {
    const ctx = fakeContext(args({ source: "10.0.0.0/8" }));
    await assertRejects(
      () => model.methods.apply.execute({}, ctx),
      Error,
      "ufw --dry-run rejected the rule, so nothing was changed: ERROR: Bad source address",
    );
    assertEquals(ctx.writes[0].data.status, "failed");
    const cmds = await fake.commands();
    assertEquals(cmds.some((c) => c.startsWith("ufw allow")), false);
  });
});

Deno.test("firewall apply: iptables tests an add with iptables-restore --test first", async () => {
  await withFakeSsh(iptables(""), async (fake) => {
    const ctx = fakeContext(
      args({ source: "10.0.0.0/8", comment: "app one", ...BECOME }),
    );
    await model.methods.apply.execute({}, ctx);
    const cmds = await fake.commands();
    const test = cmds.findIndex((c) =>
      c.includes("iptables-restore --test --noflush")
    );
    assert(test >= 0, cmds.join("\n"));
    // The rule travels inside the command (sudo -S owns stdin), in the form
    // iptables-restore reads: a double-quoted comment.
    assertStringIncludes(cmds[test], "*filter");
    assertStringIncludes(
      cmds[test],
      `-A INPUT -p tcp --dport 80 -s 10.0.0.0/8 -m comment --comment "app one" -j ACCEPT`,
    );
    assertStringIncludes(cmds[test], "COMMIT");
    const live = cmds.findIndex((c) => c.includes("iptables -A INPUT"));
    assert(test < live, cmds.join("\n"));
    assertEquals(ctx.writes[0].data.preCheck, "iptables-restore --test");
  });
});

Deno.test("firewall apply: an iptables rule the test rejects is never applied", async () => {
  await withFakeSsh([
    ...iptables(""),
    {
      match: "iptables-restore --test",
      exitCode: 2,
      stdout: "iptables-restore: line 2 failed",
    },
  ], async (fake) => {
    const ctx = fakeContext(args());
    await assertRejects(
      () => model.methods.apply.execute({}, ctx),
      Error,
      "iptables-restore --test rejected the rule, so nothing was changed",
    );
    assertEquals(
      (await fake.commands()).some((c) => c.includes("iptables -A")),
      false,
    );
  });
});

Deno.test("firewall apply: without iptables-restore the add goes ahead and says so", async () => {
  await withFakeSsh([
    ...iptables(""),
    { match: "iptables-restore --test", exitCode: 127 },
  ], async (fake) => {
    const ctx = fakeContext(args());
    await model.methods.apply.execute({}, ctx);
    assert((await fake.commands()).some((c) => c.includes("iptables -A")));
    assertStringIncludes(
      String(ctx.writes[0].data.preCheck),
      "iptables-restore was not found",
    );
  });
});

Deno.test("firewall apply: iptables checks a delete with iptables -C first", async () => {
  const existing = iptables("-A INPUT -p tcp -m tcp --dport 80 -j ACCEPT\n");
  await withFakeSsh(existing, async (fake) => {
    const ctx = fakeContext(args({ ensure: "absent" }));
    await model.methods.apply.execute({}, ctx);
    const cmds = await fake.commands();
    const check = cmds.indexOf("iptables -C INPUT -p tcp --dport 80 -j ACCEPT");
    const del = cmds.indexOf("iptables -D INPUT -p tcp --dport 80 -j ACCEPT");
    assert(check >= 0 && check < del, cmds.join("\n"));
    assertEquals(ctx.writes[0].data.preCheck, "iptables -C");
  });
  await withFakeSsh([
    ...existing,
    { match: "iptables -C", exitCode: 1 },
  ], async (fake) => {
    const ctx = fakeContext(args({ ensure: "absent" }));
    await assertRejects(
      () => model.methods.apply.execute({}, ctx),
      Error,
      "the rule to remove was not found as written",
    );
    assertEquals(
      (await fake.commands()).some((c) => c.includes("iptables -D")),
      false,
    );
  });
});

Deno.test("firewall apply: firewalld checks the permanent config before reloading", async () => {
  await withFakeSsh([...FIREWALLD], async (fake) => {
    const ctx = fakeContext(args({ source: "10.0.0.0/8" }));
    await model.methods.apply.execute({}, ctx);
    const cmds = await fake.commands();
    const check = cmds.indexOf("firewall-cmd --check-config");
    assert(check >= 0 && check < cmds.indexOf("firewall-cmd --reload"));
    assertEquals(
      ctx.writes[0].data.preCheck,
      "firewall-cmd --permanent, then --check-config",
    );
  });
});

Deno.test("firewall apply: a failing firewalld --check-config undoes the write and never reloads", async () => {
  await withFakeSsh([
    ...FIREWALLD,
    {
      match: "firewall-cmd --check-config",
      exitCode: 1,
      stdout: "Error: INVALID_RULE",
    },
  ], async (fake) => {
    const ctx = fakeContext(args({ source: "10.0.0.0/8" }));
    await assertRejects(
      () => model.methods.apply.execute({}, ctx),
      Error,
      "the permanent change was undone and nothing was reloaded",
    );
    const cmds = await fake.commands();
    assert(cmds.some((c) => c.includes("--permanent --remove-rich-rule")));
    assertEquals(cmds.includes("firewall-cmd --reload"), false);
  });
});

Deno.test("firewall apply: a rejected firewalld permanent write changes nothing", async () => {
  await withFakeSsh([
    ...FIREWALLD,
    {
      match: "--permanent --add-rich-rule",
      exitCode: 1,
      stdout: "INVALID_ADDR",
    },
  ], async (fake) => {
    const ctx = fakeContext(args({ source: "10.0.0.0/8" }));
    await assertRejects(
      () => model.methods.apply.execute({}, ctx),
      Error,
      "firewall-cmd --permanent rejected the rule, so nothing was changed",
    );
    const cmds = await fake.commands();
    assertEquals(cmds.includes("firewall-cmd --reload"), false);
    assertEquals(cmds.includes("firewall-cmd --check-config"), false);
  });
});

// ---- swamp-club #4774: never remove the rule that admits this run's session

const SESSION: FakeRule = {
  match: "SSH_CONNECTION",
  stdout: "198.51.100.7 52344 203.0.113.10 22",
};
const SSH_ALLOW = { port: 22, source: "198.51.100.7/32", ensure: "absent" };

/** The `iptables -S` line of the rule `overrides` describes. */
function iptablesLine(overrides: Record<string, unknown>): string {
  const g = args(overrides);
  const target = { allow: "ACCEPT", deny: "DROP", reject: "REJECT" }[g.action];
  return `-A INPUT${g.source ? ` -s ${g.source}` : ""}${
    g.destination ? ` -d ${g.destination}/32` : ""
  } -p ${g.protocol} -m ${g.protocol} --dport ${g.port} -j ${target}\n`;
}

Deno.test("firewall apply: removing the allow that admits this session is refused", async () => {
  for (
    const overrides of [
      SSH_ALLOW,
      { ...SSH_ALLOW, source: "198.51.100.0/24" },
      { ...SSH_ALLOW, source: undefined },
      { ...SSH_ALLOW, destination: "203.0.113.10" },
    ]
  ) {
    const rules = [
      SESSION,
      ...iptables(
        iptablesLine(overrides) + "-A INPUT -p tcp -m tcp --dport 22 -j DROP\n",
      ),
    ];
    await withFakeSsh(rules, async (fake) => {
      const ctx = fakeContext(args(overrides));
      await assertRejects(
        () => model.methods.apply.execute({}, ctx),
        Error,
        "admits this run's SSH session from 198.51.100.7 to 203.0.113.10 port 22",
      );
      assertEquals(ctx.writes[0].data.status, "failed");
      const cmds = await fake.commands();
      assertEquals(cmds.some((c) => c.includes("iptables -D")), false);
    });
  }
});

Deno.test("firewall apply: rules that do not admit this session are removed", async () => {
  const cases = [
    { ...SSH_ALLOW, source: "192.0.2.0/24" },
    { ...SSH_ALLOW, destination: "203.0.113.99" },
    { ...SSH_ALLOW, port: 2222 },
    { ...SSH_ALLOW, protocol: "udp" },
    { ...SSH_ALLOW, action: "deny" },
    { ...SSH_ALLOW, allowRemovingOwnAccess: true },
  ];
  for (const overrides of cases) {
    const cmds = await applyCommands(
      [SESSION, ...iptables(iptablesLine(overrides))],
      overrides,
    );
    assert(
      cmds.some((c) => c.includes("iptables -D")),
      JSON.stringify(overrides),
    );
  }
});

Deno.test("firewall apply: an IPv6 or IPv4-mapped session is matched", async () => {
  for (
    const [session, source, listing] of [
      [
        "2001:db8::7 52344 2001:db8::10 22",
        "2001:db8::/64",
        ufw("22/tcp (v6)                ALLOW       2001:db8::/64\n"),
      ],
      [
        "::ffff:198.51.100.7 52344 ::ffff:203.0.113.10 22",
        "198.51.100.0/24",
        iptables(
          "-A INPUT -s 198.51.100.0/24 -p tcp -m tcp --dport 22 -j ACCEPT\n",
        ),
      ],
    ] as const
  ) {
    await withFakeSsh([
      { match: "SSH_CONNECTION", stdout: session },
      ...listing,
    ], async () => {
      await assertRejects(
        () =>
          model.methods.apply.execute(
            {},
            fakeContext(args({ ...SSH_ALLOW, source })),
          ),
        Error,
        "admits this run's SSH session",
      );
    });
  }
});

Deno.test("firewall apply: an unreadable session refuses a rule on the SSH port", async () => {
  const rule = "-A INPUT -p tcp -m tcp --dport 22 -j ACCEPT\n";
  await withFakeSsh(iptables(rule), async () => {
    await assertRejects(
      () =>
        model.methods.apply.execute(
          {},
          fakeContext(args({ port: 22, ensure: "absent" })),
        ),
      Error,
      "this run's own session could not be read",
    );
  });
  const other = "-A INPUT -p tcp -m tcp --dport 2222 -j ACCEPT\n";
  const cmds = await applyCommands(iptables(other), {
    port: 2222,
    ensure: "absent",
  });
  assert(cmds.some((c) => c.includes("iptables -D")));
});

Deno.test("firewall apply: the session is read without sudo", async () => {
  const rule = "-A INPUT -p tcp -m tcp --dport 2222 -j ACCEPT\n";
  const cmds = await applyCommands([SESSION, ...iptables(rule)], {
    port: 2222,
    ensure: "absent",
    ...BECOME,
  });
  const read = cmds.find((c) => c.includes("SSH_CONNECTION"));
  assert(read !== undefined && !read.includes("sudo"), read);
});

Deno.test("firewall apply: a link-local session with a zone is matched", async () => {
  const source = "fe80::/64";
  await withFakeSsh([
    { match: "SSH_CONNECTION", stdout: "fe80::7%eth0 52344 fe80::10%eth0 22" },
    ...ufw(`22/tcp (v6)                ALLOW       ${source}\n`),
  ], async () => {
    await assertRejects(
      () =>
        model.methods.apply.execute(
          {},
          fakeContext(args({ ...SSH_ALLOW, source })),
        ),
      Error,
      "admits this run's SSH session from fe80::7 to fe80::10 port 22",
    );
  });
});

Deno.test("firewall apply: an unreadable session also refuses port 22 behind port forwarding", async () => {
  const rule = "-A INPUT -p tcp -m tcp --dport 22 -j ACCEPT\n";
  for (const stdout of ["", "garbage 1 also-garbage 22"]) {
    await withFakeSsh([
      { match: "SSH_CONNECTION", stdout },
      ...iptables(rule),
    ], async (fake) => {
      await assertRejects(
        () =>
          model.methods.apply.execute(
            {},
            fakeContext(args({ port: 22, ensure: "absent", nodePort: 2222 })),
          ),
        Error,
        "SSH on port 22, and this run's own session could not be read",
      );
      assertEquals(
        (await fake.commands()).some((c) => c.includes("iptables -D")),
        false,
      );
    });
  }
});

// ---- swamp-club #4779: follow-ups to the #4776 pre-checks

Deno.test("firewall apply: iptables does not guard an IPv6 session it cannot affect", async () => {
  const rule = "-A INPUT -p tcp -m tcp --dport 22 -j ACCEPT\n";
  const cmds = await applyCommands([
    { match: "SSH_CONNECTION", stdout: "2001:db8::7 52344 2001:db8::10 22" },
    ...iptables(rule),
  ], { port: 22, ensure: "absent" });
  assert(cmds.some((c) => c.includes("iptables -D")), cmds.join("\n"));
  // ufw rules without an address cover IPv6 too, so ufw still refuses.
  await withFakeSsh([
    { match: "SSH_CONNECTION", stdout: "2001:db8::7 52344 2001:db8::10 22" },
    ...ufw("22/tcp (v6)                ALLOW       Anywhere (v6)\n"),
  ], async () => {
    await assertRejects(
      () =>
        model.methods.apply.execute(
          {},
          fakeContext(args({ port: 22, ensure: "absent" })),
        ),
      Error,
      "admits this run's SSH session",
    );
  });
});

Deno.test("firewall apply: firewalld queries the permanent config before writing", async () => {
  await withFakeSsh([...FIREWALLD], async (fake) => {
    const ctx = fakeContext(args());
    await model.methods.apply.execute({}, ctx);
    const cmds = await fake.commands();
    const query = cmds.indexOf("firewall-cmd --permanent --query-port=80/tcp");
    const write = cmds.indexOf("firewall-cmd --permanent --add-port=80/tcp");
    assert(query >= 0 && query < write, cmds.join("\n"));
  });
});

Deno.test("firewall apply: a rule already saved in firewalld is reloaded, not written", async () => {
  await withFakeSsh([
    { match: "--query-port", exitCode: 0, stdout: "yes" },
    ...FIREWALLD,
  ], async (fake) => {
    const ctx = fakeContext(args());
    await model.methods.apply.execute({}, ctx);
    const cmds = await fake.commands();
    assertEquals(cmds.some((c) => c.includes("--add-port")), false);
    assert(cmds.includes("firewall-cmd --reload"));
    assertStringIncludes(
      String(ctx.writes[0].data.preCheck),
      "the permanent config already matched",
    );
  });
});

Deno.test("firewall apply: a failed check never undoes a rule that was saved before", async () => {
  for (const ensure of ["present", "absent"]) {
    // present: the rule is already saved; absent: it is already gone.
    const saved = ensure === "present" ? 0 : 1;
    const running = ensure === "absent" ? "80/tcp" : "";
    await withFakeSsh([
      { match: "--query-port", exitCode: saved },
      {
        match: "firewall-cmd --check-config",
        exitCode: 1,
        stdout: "Error: bad zone",
      },
      { match: "--list-ports", stdout: running },
      ...FIREWALLD,
    ], async (fake) => {
      const ctx = fakeContext(args({ ensure }));
      await assertRejects(
        () => model.methods.apply.execute({}, ctx),
        Error,
        "the permanent config was not changed and nothing was reloaded",
      );
      const cmds = await fake.commands();
      assertEquals(
        cmds.some((c) => /--(add|remove)-port/.test(c)),
        false,
        cmds.join("\n"),
      );
      assertEquals(cmds.includes("firewall-cmd --reload"), false);
    });
  }
});

Deno.test("firewall apply: a failed firewalld query refuses before any change", async () => {
  await withFakeSsh([
    { match: "--query-port", exitCode: 2, stdout: "Error: INVALID_ZONE" },
    ...FIREWALLD,
  ], async (fake) => {
    await assertRejects(
      () => model.methods.apply.execute({}, fakeContext(args())),
      Error,
      "firewall-cmd --permanent --query rejected the rule, so nothing was changed: Error: INVALID_ZONE",
    );
    const cmds = await fake.commands();
    assertEquals(cmds.some((c) => /--add-port|--reload/.test(c)), false);
  });
});

Deno.test("firewall apply: --check-config support is read from --help, not from error text", async () => {
  // A firewalld without --check-config: the write is the only check.
  await withFakeSsh([
    {
      match: "firewall-cmd --help",
      stdout: "Usage: firewall-cmd [OPTIONS...]\n  --reload  Reload firewall\n",
    },
    ...FIREWALLD,
  ], async (fake) => {
    const ctx = fakeContext(args());
    await model.methods.apply.execute({}, ctx);
    const cmds = await fake.commands();
    assertEquals(cmds.includes("firewall-cmd --check-config"), false);
    assert(cmds.includes("firewall-cmd --reload"));
    assertStringIncludes(
      String(ctx.writes[0].data.preCheck),
      "this firewalld has no --check-config",
    );
  });
  // One that has it: a config error mentioning an unknown option is still a
  // failed check, so the write is undone and nothing is reloaded.
  await withFakeSsh([
    {
      match: "firewall-cmd --check-config",
      exitCode: 1,
      stdout: "Error: INVALID_ZONE: unknown option 'foo' in public.xml",
    },
    ...FIREWALLD,
  ], async (fake) => {
    await assertRejects(
      () => model.methods.apply.execute({}, fakeContext(args())),
      Error,
      "the permanent change was undone and nothing was reloaded",
    );
    const cmds = await fake.commands();
    assert(cmds.includes("firewall-cmd --permanent --remove-port=80/tcp"));
    assertEquals(cmds.includes("firewall-cmd --reload"), false);
  });
});

Deno.test("firewall apply: an iptables add never takes a comment from another rule", async () => {
  // A different rule on the host carries a comment with quotes; the add's
  // restore line is built from the config alone.
  await withFakeSsh(
    iptables(
      `-A INPUT -p tcp -m tcp --dport 81 -m comment --comment "it's \\"odd\\"" -j ACCEPT\n`,
    ),
    async (fake) => {
      const ctx = fakeContext(args({ comment: "web" }));
      await model.methods.apply.execute({}, ctx);
      const test = (await fake.commands()).find((c) =>
        c.includes("iptables-restore --test")
      );
      assertStringIncludes(
        String(test),
        `-A INPUT -p tcp --dport 80 -m comment --comment "web" -j ACCEPT`,
      );
      assertEquals(String(test).includes("odd"), false);
    },
  );
});

Deno.test("firewall apply: a firewalld --help that fails or prints nothing refuses before any change", async () => {
  for (const help of [{ exitCode: 127 }, { exitCode: 0, stdout: "" }]) {
    await withFakeSsh([
      { match: "firewall-cmd --help", ...help },
      ...FIREWALLD,
    ], async (fake) => {
      await assertRejects(
        () => model.methods.apply.execute({}, fakeContext(args())),
        Error,
        "whether this firewalld has --check-config is unknown; nothing was changed",
      );
      const cmds = await fake.commands();
      assertEquals(
        cmds.some((c) => /--add-port|--reload|--check-config$/.test(c)),
        false,
        cmds.join("\n"),
      );
    });
  }
});

// swamp-club #4775: the lockdown case. SSH open to one admin address, then
// closed to everyone else.
const LOCKDOWN =
  "-A INPUT -s 203.0.113.7/32 -p tcp -m tcp --dport 22 -j ACCEPT\n" +
  "-A INPUT -p tcp -m tcp --dport 22 -j DROP\n";

/** Runs apply, expecting a refusal that names `deny` before any rule is written. */
async function refusedWidening(
  rules: FakeRule[],
  overrides: Record<string, unknown>,
  deny: string,
) {
  await withFakeSsh(rules, async (fake) => {
    const ctx = fakeContext(args(overrides));
    const err = await assertRejects(
      () => model.methods.apply.execute({}, ctx),
      Error,
      "Set allowWidening",
    );
    assertStringIncludes(err.message, deny);
    for (const cmd of await fake.commands()) {
      assert(!/iptables -[AID] |ufw (allow|deny|reject)|--add-/.test(cmd), cmd);
    }
  });
}

Deno.test("firewall: an allow from every address over a deny is refused (iptables)", async () => {
  for (const source of [undefined, "0.0.0.0/0", "::/0", "198.51.100.9/0"]) {
    await refusedWidening(
      iptables(LOCKDOWN),
      { port: 22, source },
      "-A INPUT -p tcp -m tcp --dport 22 -j DROP",
    );
  }
});

Deno.test("firewall: an allow from every address over a deny is refused (ufw)", async () => {
  await refusedWidening(
    ufw(
      "22/tcp                     ALLOW       203.0.113.7\n" +
        "22/tcp                     DENY        Anywhere\n",
    ),
    { port: 22 },
    "22/tcp                     DENY        Anywhere",
  );
});

Deno.test("firewall: an allow from every address over a deny is refused (firewalld)", async () => {
  await refusedWidening(
    [...FIREWALLD, {
      match: "firewall-cmd --list-rich-rules",
      stdout: 'rule port port="22" protocol="tcp" reject\n',
    }],
    { port: 22, source: "0.0.0.0/0" },
    'rule port port="22" protocol="tcp" reject',
  );
});

Deno.test("firewall: check reports the widening it would refuse", async () => {
  await withFakeSsh(iptables(LOCKDOWN), async () => {
    const ctx = fakeContext(args({ port: 22, source: "0.0.0.0/0" }));
    await model.methods.check.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "non_compliant");
    assertStringIncludes(
      String((ctx.writes[0].data.changes as string[])[0]),
      "refused: an allow from every address would override",
    );
  });
});

Deno.test("firewall: a narrow allow beside a deny, or a wide one on a port with none, is not refused", async () => {
  for (
    const [rules, overrides] of [
      [LOCKDOWN, { port: 22, source: "10.0.0.0/8" }],
      [LOCKDOWN, { port: 80 }],
      ["", { port: 22, source: "0.0.0.0/0" }],
    ] as const
  ) {
    await withFakeSsh(iptables(rules), async (fake) => {
      await model.methods.apply.execute({}, fakeContext(args(overrides)));
      assert(
        (await fake.commands()).some((c) => c.includes("iptables -A INPUT")),
        JSON.stringify(overrides),
      );
    });
  }
});

Deno.test("firewall: allowWidening adds the rule, and a deny before it is reported as shadowing it", async () => {
  await withFakeSsh(iptables(LOCKDOWN), async (fake) => {
    const ctx = fakeContext(args({ port: 22, allowWidening: true }));
    await model.methods.apply.execute({}, ctx);
    assert(
      (await fake.commands()).some((c) => c.includes("iptables -A INPUT")),
    );
  });
  // The rule is now in place after the deny: iptables never reaches it.
  await withFakeSsh(
    iptables(LOCKDOWN + "-A INPUT -p tcp -m tcp --dport 22 -j ACCEPT\n"),
    async () => {
      const ctx = fakeContext(args({ port: 22, allowWidening: true }));
      await model.methods.apply.execute({}, ctx);
      const data = ctx.writes[0].data;
      assertEquals(data.status, "compliant");
      const current = data.current as Record<string, unknown>;
      assertEquals(
        current.shadowedBy,
        "-A INPUT -p tcp -m tcp --dport 22 -j DROP",
      );
      assert(
        ctx.logs.some((l) =>
          l.level === "warn" && l.message.includes("no effect")
        ),
      );
    },
  );
});

Deno.test("firewall: an allow before the deny, or one the deny only partly covers, is not shadowed", async () => {
  const cases: [string, Record<string, unknown>][] = [
    // The admin allow precedes the deny.
    [LOCKDOWN, { port: 22, source: "203.0.113.7/32" }],
    // A deny for one address does not cover an allow for everyone.
    [
      "-A INPUT -s 192.0.2.1/32 -p tcp -m tcp --dport 22 -j DROP\n" +
      "-A INPUT -p tcp -m tcp --dport 22 -j ACCEPT\n",
      { port: 22, allowWidening: true },
    ],
  ];
  for (const [rules, overrides] of cases) {
    await withFakeSsh(iptables(rules), async () => {
      const ctx = fakeContext(args(overrides));
      await model.methods.check.execute({}, ctx);
      const current = ctx.writes[0].data.current as Record<string, unknown>;
      assertEquals(current.ruleExists, true);
      assertEquals(current.shadowedBy, null, JSON.stringify(overrides));
    });
  }
});

Deno.test("firewall: outbound wideness is judged on the destination", async () => {
  const deny = iptables("-A OUTPUT -p tcp -m tcp --dport 25 -j REJECT\n");
  // No destination: open to every address, even with a source set.
  await refusedWidening(
    deny,
    { port: 25, direction: "out", source: "10.0.0.5" },
    "-A OUTPUT -p tcp -m tcp --dport 25 -j REJECT",
  );
  await withFakeSsh(deny, async (fake) => {
    await model.methods.apply.execute(
      {},
      fakeContext(
        args({ port: 25, direction: "out", destination: "192.0.2.25" }),
      ),
    );
    assert(
      (await fake.commands()).some((c) => c.includes("iptables -A OUTPUT")),
    );
  });
});

Deno.test("firewall: a /0 rule is found again as iptables and ufw list it, not re-added", async () => {
  // iptables -A ... -s 0.0.0.0/0 is listed without -s.
  await withFakeSsh(
    iptables("-A INPUT -p tcp -m tcp --dport 2222 -j ACCEPT\n"),
    async () => {
      const ctx = fakeContext(args({ port: 2222, source: "0.0.0.0/0" }));
      await model.methods.check.execute({}, ctx);
      assertEquals(ctx.writes[0].data.status, "compliant");
    },
  );
  // ufw allow from 0.0.0.0/0 is listed as Anywhere.
  await withFakeSsh(
    ufw("2222/tcp                   ALLOW       Anywhere\n"),
    async () => {
      const ctx = fakeContext(args({ port: 2222, source: "0.0.0.0/0" }));
      await model.methods.check.execute({}, ctx);
      assertEquals(ctx.writes[0].data.status, "compliant");
    },
  );
  // A /32 source is still told apart from no source.
  await withFakeSsh(
    iptables("-A INPUT -p tcp -m tcp --dport 2222 -j ACCEPT\n"),
    async () => {
      const ctx = fakeContext(args({ port: 2222, source: "203.0.113.7" }));
      await model.methods.check.execute({}, ctx);
      assertEquals(ctx.writes[0].data.status, "non_compliant");
    },
  );
});

Deno.test("firewall: a deny with extra conditions, or an IPv4 /0 deny before an IPv6 allow, is not reported as shadowing", async () => {
  for (
    const [rules, source] of [
      // Negated source: the deny never matches 192.0.2.0/24.
      [
        "-A INPUT ! -s 192.0.2.0/24 -p tcp -m tcp --dport 22 -j DROP\n" +
        "-A INPUT -p tcp -m tcp --dport 22 -j ACCEPT\n",
        undefined,
      ],
      // Interface-bound deny.
      [
        "-A INPUT -i eth1 -p tcp -m tcp --dport 22 -j DROP\n" +
        "-A INPUT -p tcp -m tcp --dport 22 -j ACCEPT\n",
        undefined,
      ],
      // Conntrack-bound deny.
      [
        "-A INPUT -p tcp -m tcp --dport 22 -m conntrack --ctstate NEW -j DROP\n" +
        "-A INPUT -p tcp -m tcp --dport 22 -j ACCEPT\n",
        undefined,
      ],
    ] as const
  ) {
    await withFakeSsh(iptables(rules), async () => {
      const ctx = fakeContext(
        args({ port: 22, source, allowWidening: true }),
      );
      await model.methods.check.execute({}, ctx);
      const current = ctx.writes[0].data.current as Record<string, unknown>;
      assertEquals(current.ruleExists, true, rules);
      assertEquals(current.shadowedBy, null, rules);
      // Still listed, and still refused without allowWidening.
      assertEquals((current.denyRules as string[]).length, 1);
    });
  }
  await withFakeSsh([...FIREWALLD, {
    match: "firewall-cmd --list-rich-rules",
    stdout:
      'rule family="ipv4" source address="0.0.0.0/0" port port="22" protocol="tcp" drop\n' +
      'rule family="ipv6" source address="2001:db8::/32" port port="22" protocol="tcp" accept\n',
  }], async () => {
    const ctx = fakeContext(
      args({ port: 22, source: "2001:db8::/32", allowWidening: true }),
    );
    await model.methods.check.execute({}, ctx);
    const current = ctx.writes[0].data.current as Record<string, unknown>;
    assertEquals(current.ruleExists, true);
    assertEquals(current.shadowedBy, null);
  });
});

Deno.test("firewall: a /0 matches only the rule of its own family", async () => {
  const both = ufw(
    "22/tcp                     ALLOW       Anywhere\n" +
      "22/tcp (v6)                ALLOW       Anywhere (v6)\n",
  );
  const v4only = ufw("22/tcp                     ALLOW       Anywhere\n");
  for (
    const [rules, source, exists] of [
      [both, "0.0.0.0/0", true],
      [both, "::/0", true],
      [v4only, "0.0.0.0/0", true],
      // The v4 line is not the IPv6 rule: it is still to be added.
      [v4only, "::/0", false],
    ] as const
  ) {
    await withFakeSsh(rules, async () => {
      const ctx = fakeContext(args({ port: 22, source }));
      await model.methods.check.execute({}, ctx);
      const current = ctx.writes[0].data.current as Record<string, unknown>;
      assertEquals(current.ruleExists, exists, `${source}`);
    });
  }
  // iptables lists IPv4 only: ::/0 is never its "no address" rule.
  await withFakeSsh(
    iptables("-A INPUT -p tcp -m tcp --dport 22 -j ACCEPT\n"),
    async () => {
      const ctx = fakeContext(args({ port: 22, source: "::/0" }));
      await model.methods.check.execute({}, ctx);
      const current = ctx.writes[0].data.current as Record<string, unknown>;
      assertEquals(current.ruleExists, false);
    },
  );
});

Deno.test("firewall: an iptables REJECT before the allow is reported as shadowing it", async () => {
  await withFakeSsh(
    iptables(
      "-A INPUT -p tcp -m tcp --dport 22 -j REJECT --reject-with icmp-port-unreachable\n" +
        "-A INPUT -p tcp -m tcp --dport 22 -j ACCEPT\n",
    ),
    async () => {
      const ctx = fakeContext(args({ port: 22, allowWidening: true }));
      await model.methods.check.execute({}, ctx);
      const current = ctx.writes[0].data.current as Record<string, unknown>;
      assertStringIncludes(String(current.shadowedBy), "-j REJECT");
    },
  );
});

// ---- Rule placement (ufw): before, after and first ----

// `ufw status numbered` as ufw 0.36.2 prints it: every IPv4 rule, then every
// IPv6 one, where only rules for every address carry (v6).
const NUMBERED_HEADER = "Status: active\n\n" +
  "     To                         Action      From\n" +
  "     --                         ------      ----\n";

function numbered(rows: string[]): string {
  return NUMBERED_HEADER +
    rows.map((r, i) => `[${String(i + 1).padStart(2)}] ${r}\n`).join("");
}

const SSH4 =
  "22/tcp                     ALLOW IN    Anywhere                   # ssh";
const LAN4 =
  "80/tcp                     ALLOW IN    10.0.0.0/8                 # lan";
const WEB4 =
  "443/tcp                    ALLOW IN    Anywhere                   # web";
const SSH6 =
  "22/tcp (v6)                ALLOW IN    Anywhere (v6)              # ssh";
const LAN6 =
  "80/tcp                     ALLOW IN    2001:db8::/32              # lan6";
const WEB6 =
  "443/tcp (v6)               ALLOW IN    Anywhere (v6)              # web";
const BAD4 =
  "443/tcp                    DENY IN     10.0.0.5                   # bad";

/**
 * A ufw whose `ufw status numbered` answers each listing in turn (the last
 * one from then on), so a test can follow the rules as apply changes them.
 */
function ufwNumbered(...listings: string[]): FakeRule[] {
  return [
    { match: "head -1", stdout: "Status: active\n" },
    ...listings.slice(0, -1).map((stdout) => ({
      match: "ufw status numbered",
      stdout,
      once: true,
    })),
    { match: "ufw status numbered", stdout: listings.at(-1)! },
  ];
}

const DENY_BAD = {
  port: 443,
  action: "deny",
  source: "10.0.0.5",
  comment: "bad",
  before: "web",
};

async function checkState(rules: FakeRule[], overrides = {}) {
  let state: Record<string, unknown> = {};
  let commands: string[] = [];
  await withFakeSsh(rules, async (fake) => {
    const ctx = fakeContext(args(overrides));
    await model.methods.check.execute({}, ctx);
    state = ctx.writes[0].data as Record<string, unknown>;
    commands = await fake.commands();
  });
  return { state, commands };
}

async function applyFails(rules: FakeRule[], overrides = {}) {
  let error = "";
  let commands: string[] = [];
  await withFakeSsh(rules, async (fake) => {
    const err = await assertRejects(() =>
      model.methods.apply.execute({}, fakeContext(args(overrides)))
    );
    error = (err as Error).message;
    commands = await fake.commands();
  });
  return { error, commands };
}

/** ufw commands that change rules, live or dry-run. */
function ufwChanges(commands: string[]) {
  return commands.filter((c) =>
    /ufw (--dry-run |--force )*(insert|delete|allow|deny|reject)/.test(c)
  );
}

Deno.test("firewall: placement inputs are validated before connecting", async () => {
  for (
    const [overrides, message] of [
      [{ before: "web", after: "ssh" }, "only one of before, after and first"],
      [{ before: "web", first: true }, "only one of before, after and first"],
      [{ after: "web", ensure: "absent" }, "cannot be set with ensure absent"],
      [{ before: "web", comment: "web" }, "the rule's own comment"],
    ] as const
  ) {
    await withFakeSsh(ufwNumbered(numbered([WEB4])), async (fake) => {
      const err = await assertRejects(() =>
        model.methods.check.execute({}, fakeContext(args(overrides)))
      );
      assertStringIncludes((err as Error).message, message);
      assertEquals(await fake.commands(), []);
    });
  }
});

Deno.test("firewall: firewalld refuses placement", async () => {
  await withFakeSsh([...FIREWALLD], async () => {
    const err = await assertRejects(() =>
      model.methods.check.execute({}, fakeContext(args({ before: "web" })))
    );
    assertStringIncludes(
      (err as Error).message,
      "ufw and iptables backends only, not firewalld",
    );
  });
});

Deno.test("firewall check: a rule anywhere above its before anchor is compliant", async () => {
  const OTHER =
    "443/tcp                    DENY IN     10.0.0.6                   # other";
  const { state } = await checkState(
    ufwNumbered(numbered([BAD4, OTHER, SSH4, WEB4, SSH6, WEB6])),
    DENY_BAD,
  );
  assertEquals(state.status, "compliant");
  // A second rule placed before the same anchor is satisfied too: no fight.
  const second = await checkState(
    ufwNumbered(numbered([BAD4, OTHER, SSH4, WEB4, SSH6, WEB6])),
    { ...DENY_BAD, source: "10.0.0.6", comment: "other" },
  );
  assertEquals(second.state.status, "compliant");
});

Deno.test("firewall check: a rule below its before anchor is misplaced", async () => {
  const { state, commands } = await checkState(
    ufwNumbered(numbered([SSH4, WEB4, BAD4, SSH6, WEB6])),
    DENY_BAD,
  );
  assertEquals(state.status, "non_compliant");
  const current = state.current as Record<string, unknown>;
  assertStringIncludes(String(current.misplaced), "IPv4: [3]");
  assertStringIncludes(String(current.misplaced), "is not before [2]");
  assertStringIncludes((state.changes as string[])[0], "move rule for 443/tcp");
  assertEquals(ufwChanges(commands), []);
});

Deno.test("firewall check: after and first are judged per family", async () => {
  const after = await checkState(
    ufwNumbered(numbered([SSH4, WEB4, SSH6, WEB6])),
    { port: 22, comment: "ssh", after: "web" },
  );
  assertStringIncludes(
    String((after.state.current as Record<string, unknown>).misplaced),
    "IPv4: [1]",
  );
  assertStringIncludes(
    String((after.state.current as Record<string, unknown>).misplaced),
    "IPv6: [3]",
  );
  // first: a deny on 80 only needs to be above the allows on 80, not above
  // rules on other ports.
  const DENY80 = "80/tcp                     DENY IN     10.0.0.5";
  const first = await checkState(
    ufwNumbered(numbered([SSH4, DENY80, LAN4, SSH6, LAN6])),
    { action: "deny", source: "10.0.0.5", first: true },
  );
  assertEquals(first.state.status, "compliant");
  const below = await checkState(
    ufwNumbered(numbered([SSH4, LAN4, DENY80, SSH6, LAN6])),
    { action: "deny", source: "10.0.0.5", first: true },
  );
  assertEquals(below.state.status, "non_compliant");
});

Deno.test("firewall check: deny rules and shadowing read the numbered listing", async () => {
  const ALLOW_BAD =
    "443/tcp                    ALLOW IN    10.0.0.5                   # ok";
  const DENY_ALL = "443/tcp                    DENY IN     Anywhere";
  const { state } = await checkState(
    ufwNumbered(numbered([DENY_ALL, ALLOW_BAD, WEB4, SSH6])),
    { port: 443, source: "10.0.0.5", comment: "ok", before: "web" },
  );
  const current = state.current as Record<string, unknown>;
  assertEquals(current.denyRules, [DENY_ALL]);
  assertEquals(current.shadowedBy, DENY_ALL);
});

Deno.test("firewall check: without placement, ufw status is read and misplaced is not reported", async () => {
  const { state, commands } = await checkState(ufw("80/tcp ALLOW Anywhere\n"));
  assertEquals(commands.some((c) => c.includes("ufw status numbered")), false);
  assertEquals("misplaced" in (state.current as object), false);
});

Deno.test("firewall check: a missing or repeated anchor fails before any change", async () => {
  const missing = await applyFails(
    ufwNumbered(numbered([SSH4, SSH6])),
    DENY_BAD,
  );
  assertStringIncludes(
    missing.error,
    "before web: no IPv4 rule has that comment",
  );
  assertEquals(ufwChanges(missing.commands), []);
  const WEB4B =
    "8443/tcp                   ALLOW IN    Anywhere                   # web";
  const repeated = await applyFails(
    ufwNumbered(numbered([WEB4, WEB4B, SSH6])),
    DENY_BAD,
  );
  assertStringIncludes(repeated.error, "names 2 IPv4 rules ([1], [2])");
  assertEquals(ufwChanges(repeated.commands), []);
});

Deno.test("firewall apply: a new rule is inserted at its before anchor after a dry run", async () => {
  const commands = await applyCommands(
    ufwNumbered(numbered([SSH4, WEB4, SSH6, WEB6])),
    DENY_BAD,
  );
  assertEquals(
    ufwChanges(commands),
    [
      "ufw --dry-run insert 2 deny from '10.0.0.5' to any port 443 proto tcp comment 'bad'",
      "ufw insert 2 deny from '10.0.0.5' to any port 443 proto tcp comment 'bad'",
    ].map((c) => commands.find((x) => x.includes(c)) ?? c),
  );
});

Deno.test("firewall apply: a rule for every address is placed in each family on its own", async () => {
  const BLK4 =
    "8080/tcp                   DENY IN     Anywhere                   # blk";
  const BLK6 =
    "8080/tcp (v6)              DENY IN     Anywhere (v6)              # blk";
  const start = numbered([SSH4, WEB4, SSH6, WEB6]);
  const afterV4 = numbered([SSH4, BLK4, WEB4, SSH6, WEB6]);
  const done = numbered([SSH4, BLK4, WEB4, SSH6, BLK6, WEB6]);
  const commands = await applyCommands(
    ufwNumbered(start, start, afterV4, done),
    { port: 8080, action: "deny", comment: "blk", before: "web" },
  );
  const live = ufwChanges(commands).filter((c) => !c.includes("--dry-run"));
  assertEquals(live.length, 2, commands.join("\n"));
  assertStringIncludes(
    live[0],
    "ufw insert 2 deny from '0.0.0.0/0' to any port 8080 proto tcp comment 'blk'",
  );
  assertStringIncludes(
    live[1],
    "ufw insert 5 deny from '::/0' to any port 8080 proto tcp comment 'blk'",
  );
});

Deno.test("firewall apply: after the last rule of a family appends", async () => {
  const commands = await applyCommands(
    ufwNumbered(numbered([SSH4, WEB4, SSH6])),
    { port: 8443, source: "10.0.0.0/8", after: "web" },
  );
  const live = ufwChanges(commands).filter((c) => !c.includes("--dry-run"));
  assertEquals(live.length, 1, commands.join("\n"));
  assertStringIncludes(
    live[0],
    "ufw allow from '10.0.0.0/8' to any port 8443 proto tcp",
  );
  assertEquals(live[0].includes("insert"), false);
});

Deno.test("firewall apply: first inserts above the first conflicting rule", async () => {
  const commands = await applyCommands(
    ufwNumbered(numbered([SSH4, LAN4, WEB4, SSH6, LAN6])),
    { action: "deny", source: "10.0.0.5", first: true },
  );
  const live = ufwChanges(commands).filter((c) => !c.includes("--dry-run"));
  assertStringIncludes(
    live[0],
    "ufw insert 2 deny from '10.0.0.5' to any port 80 proto tcp",
  );
});

Deno.test("firewall apply: a misplaced rule is deleted and inserted again, keeping its comment", async () => {
  const misplaced = numbered([SSH4, WEB4, BAD4, SSH6, WEB6]);
  const deleted = numbered([SSH4, WEB4, SSH6, WEB6]);
  const done = numbered([SSH4, BAD4, WEB4, SSH6, WEB6]);
  const { comment: _c, ...noComment } = DENY_BAD;
  const commands = await applyCommands(
    ufwNumbered(misplaced, misplaced, deleted, done),
    noComment,
  );
  const changes = ufwChanges(commands);
  assertEquals(changes.length, 4, commands.join("\n"));
  assertStringIncludes(changes[0], "ufw --dry-run --force delete 3");
  assertStringIncludes(changes[1], "ufw --force delete 3");
  assertStringIncludes(
    changes[2],
    "ufw --dry-run insert 2 deny from '10.0.0.5' to any port 443 proto tcp comment 'bad'",
  );
  assertStringIncludes(
    changes[3],
    "ufw insert 2 deny from '10.0.0.5' to any port 443 proto tcp comment 'bad'",
  );
});

Deno.test("firewall apply: a failed insert after the delete puts the rule back", async () => {
  const misplaced = numbered([SSH4, WEB4, BAD4, SSH6, WEB6]);
  const deleted = numbered([SSH4, WEB4, SSH6, WEB6]);
  const restored = await applyFails(
    [
      ...ufwNumbered(misplaced, misplaced, deleted),
      { match: "ufw insert 2", exitCode: 1, stdout: "ERROR: boom\n" },
    ],
    DENY_BAD,
  );
  assertStringIncludes(restored.error, "failed after it was deleted");
  assertStringIncludes(restored.error, "the rule was put back where it was");
  const live = ufwChanges(restored.commands).filter((c) =>
    !c.includes("--dry-run")
  );
  // It was the last IPv4 rule, so it goes back by appending.
  assertEquals(
    live.at(-1)!.includes(
      "ufw deny from '10.0.0.5' to any port 443 proto tcp comment 'bad'",
    ),
    true,
    live.join("\n"),
  );

  const lost = await applyFails(
    [
      ...ufwNumbered(misplaced, misplaced, deleted),
      { match: "ufw insert", exitCode: 1 },
      { match: "ufw deny from", exitCode: 1 },
    ],
    DENY_BAD,
  );
  assertStringIncludes(lost.error, "putting it back also failed");
  assertStringIncludes(lost.error, "the IPv4 rule is missing");
});

Deno.test("firewall apply: moving an allow that admits the SSH session is refused", async () => {
  const misplaced = numbered([WEB4, SSH4, WEB6, SSH6]);
  const moveSsh = { port: 22, comment: "ssh", before: "web" };
  const v4session = await applyFails(
    [
      { match: "SSH_CONNECTION", stdout: "10.0.0.9 50000 10.0.0.1 22" },
      ...ufwNumbered(misplaced),
    ],
    moveSsh,
  );
  assertStringIncludes(v4session.error, "refusing to move [2]");
  assertEquals(ufwChanges(v4session.commands), []);

  // An IPv6 session is not cut off by moving the IPv4 rule, but moving the
  // IPv6 rule is refused, and the refusal comes before either family is
  // changed: the IPv4 rule is not moved on its own.
  const v6session = await applyFails(
    [
      { match: "SSH_CONNECTION", stdout: "2001:db8::9 50000 2001:db8::1 22" },
      ...ufwNumbered(misplaced),
    ],
    moveSsh,
  );
  assertStringIncludes(v6session.error, "refusing to move [4]");
  assertEquals(ufwChanges(v6session.commands), []);

  const allowed = await applyCommands(
    [
      { match: "SSH_CONNECTION", stdout: "10.0.0.9 50000 10.0.0.1 22" },
      // gather, start, after the IPv4 delete, IPv6's read, after the IPv6
      // delete, then the gather after both moves.
      ...ufwNumbered(
        misplaced,
        misplaced,
        numbered([WEB4, WEB6, SSH6]),
        numbered([SSH4, WEB4, WEB6, SSH6]),
        numbered([SSH4, WEB4, WEB6]),
        numbered([SSH4, WEB4, SSH6, WEB6]),
      ),
    ],
    { ...moveSsh, allowRemovingOwnAccess: true },
  );
  assert(allowed.some((c) => c.includes("ufw --force delete 2")));
});

Deno.test("firewall apply: a placed rule with another comment is updated in place", async () => {
  const OLD =
    "443/tcp                    DENY IN     10.0.0.5                   # old";
  const commands = await applyCommands(
    ufwNumbered(numbered([SSH4, OLD, WEB4, SSH6, WEB6])),
    DENY_BAD,
  );
  const live = ufwChanges(commands).filter((c) => !c.includes("--dry-run"));
  assertEquals(live.length, 1, commands.join("\n"));
  assertStringIncludes(
    live[0],
    "ufw deny from '10.0.0.5' to any port 443 proto tcp comment 'bad'",
  );
  assertEquals(live[0].includes("insert"), false);
});

Deno.test("firewall check: an IPv6 address in a comment does not start the IPv6 rules", async () => {
  const NOTE4 =
    "8443/tcp                   ALLOW IN    Anywhere                   # was 2001:db8::1";
  const { state } = await checkState(
    ufwNumbered(numbered([NOTE4, SSH4, WEB4, BAD4, SSH6, WEB6])),
    DENY_BAD,
  );
  assertStringIncludes(
    String((state.current as Record<string, unknown>).misplaced),
    "IPv4: [4]",
  );
});

Deno.test("firewall: with IPV6=no a rule with no address is placed as IPv4 only", async () => {
  const BLK4 =
    "8080/tcp                   DENY IN     Anywhere                   # blk";
  const blk = { port: 8080, action: "deny", comment: "blk", before: "web" };
  const ipv6Off = { match: "/etc/default/ufw", stdout: "IPV6=no\n" };
  const { state } = await checkState(
    [ipv6Off, ...ufwNumbered(numbered([SSH4, BLK4, WEB4]))],
    blk,
  );
  assertEquals(state.status, "compliant");
  const commands = await applyCommands(
    [ipv6Off, ...ufwNumbered(numbered([SSH4, WEB4]))],
    blk,
  );
  const changes = ufwChanges(commands);
  assertEquals(changes.some((c) => c.includes("::/0")), false);
  assert(changes.some((c) => c.includes("ufw insert 2 deny from '0.0.0.0/0'")));
});

Deno.test("firewall: a rule that is its own anchor is refused", async () => {
  const OWN =
    "443/tcp                    DENY IN     10.0.0.5                   # web";
  const { comment: _c, ...noComment } = DENY_BAD;
  const { error, commands } = await applyFails(
    ufwNumbered(numbered([SSH4, OWN, SSH6])),
    noComment,
  );
  assertStringIncludes(error, "is the anchor itself");
  assertEquals(ufwChanges(commands), []);
});

Deno.test("firewall check: first counts a rule with no protocol as a conflict", async () => {
  const BARE =
    "80                         ALLOW IN    Anywhere                   # noproto";
  const DENY80 = "80/tcp                     DENY IN     10.0.0.5";
  const { state } = await checkState(
    ufwNumbered(numbered([BARE, DENY80, SSH6])),
    { action: "deny", source: "10.0.0.5", first: true },
  );
  assertEquals(state.status, "non_compliant");
});

Deno.test("firewall apply: a ufw dry run that prints ERROR refuses even with exit 0", async () => {
  const { error, commands } = await applyFails(
    [
      {
        match: "ufw --dry-run insert",
        stdout: "ERROR: Invalid position '2'\n",
      },
      ...ufwNumbered(numbered([SSH4, WEB4, SSH6, WEB6])),
    ],
    DENY_BAD,
  );
  assertStringIncludes(error, "ufw --dry-run rejected the rule");
  assertEquals(
    ufwChanges(commands).filter((c) => !c.includes("--dry-run")),
    [],
  );
});

// ---- swamp-club #4840: rule placement on iptables

const SSH_A =
  "-A INPUT -p tcp -m tcp --dport 22 -m comment --comment ssh -j ACCEPT";
const WEB_A =
  "-A INPUT -p tcp -m tcp --dport 443 -m comment --comment web -j ACCEPT";
const BAD_D =
  "-A INPUT -s 10.0.0.5/32 -p tcp -m tcp --dport 443 -m comment --comment bad -j DROP";
const CONNTRACK =
  "-A INPUT -m conntrack --ctstate RELATED,ESTABLISHED -j ACCEPT";

/**
 * An iptables whose `iptables -S` answers each listing in turn (the last one
 * from then on), so a test can follow the chain as apply changes it.
 */
function iptablesSeq(...listings: string[][]): FakeRule[] {
  const stdout = (rules: string[]) =>
    "-P INPUT ACCEPT\n" + rules.map((r) => `${r}\n`).join("");
  return [
    ...listings.slice(0, -1).map((rules) => ({
      match: "iptables -S",
      stdout: stdout(rules),
      once: true,
    })),
    { match: "iptables -S", stdout: stdout(listings.at(-1)!) },
  ];
}

/** iptables commands that change rules, checked or live. */
function iptablesChanges(commands: string[]) {
  return commands.filter((c) =>
    /iptables (-I|-A|-D) |iptables-restore/.test(c)
  );
}

Deno.test("firewall check: iptables judges before and after by chain order", async () => {
  const above = await checkState(iptablesSeq([BAD_D, SSH_A, WEB_A]), DENY_BAD);
  assertEquals(above.state.status, "compliant");
  const below = await checkState(iptablesSeq([SSH_A, WEB_A, BAD_D]), DENY_BAD);
  assertEquals(below.state.status, "non_compliant");
  const current = below.state.current as Record<string, unknown>;
  // The -P policy line is not a rule: the deny is rule 3, the anchor rule 2.
  assertStringIncludes(String(current.misplaced), `[3] ${BAD_D}`);
  assertStringIncludes(String(current.misplaced), `is not before [2] ${WEB_A}`);
  assertStringIncludes(
    (below.state.changes as string[])[0],
    "move rule for 443/tcp",
  );
  assertEquals(iptablesChanges(below.commands), []);
  const after = await checkState(
    iptablesSeq([SSH_A, WEB_A]),
    { port: 22, comment: "ssh", after: "web" },
  );
  assertStringIncludes(
    String((after.state.current as Record<string, unknown>).misplaced),
    "is not after [2]",
  );
});

Deno.test("firewall check: iptables first conflicts on any other target, single-port rules only", async () => {
  const REJECT_443 =
    "-A INPUT -p tcp -m tcp --dport 443 -j REJECT --reject-with icmp-port-unreachable";
  const MULTI =
    "-A INPUT -p tcp -m multiport --dports 443,8443 -m comment --comment multi -j ACCEPT";
  const DENY_FIRST = {
    port: 443,
    action: "deny",
    source: "10.0.0.5",
    first: true,
  };
  // A portless conntrack accept and a multiport accept are not looked at.
  const ignored = await checkState(
    iptablesSeq([CONNTRACK, MULTI, BAD_D, WEB_A]),
    DENY_FIRST,
  );
  assertEquals(ignored.state.status, "compliant");
  // DROP and REJECT are different actions, as deny and reject are on ufw.
  const reject = await checkState(
    iptablesSeq([REJECT_443, BAD_D, WEB_A]),
    DENY_FIRST,
  );
  assertEquals(reject.state.status, "non_compliant");
  assertStringIncludes(
    String((reject.state.current as Record<string, unknown>).misplaced),
    `is below [1] ${REJECT_443}`,
  );
});

Deno.test("firewall: iptables refuses a missing, repeated or self anchor, and a duplicated rule", async () => {
  const missing = await applyFails(iptablesSeq([SSH_A]), DENY_BAD);
  assertStringIncludes(
    missing.error,
    "before web: no rule in INPUT has that comment",
  );
  const WEB_B =
    "-A INPUT -p tcp -m tcp --dport 8443 -m comment --comment web -j ACCEPT";
  const repeated = await applyFails(
    iptablesSeq([WEB_A, WEB_B]),
    DENY_BAD,
  );
  assertStringIncludes(repeated.error, "names 2 rules in INPUT ([1], [2])");
  const self = await applyFails(
    iptablesSeq([SSH_A, WEB_A]),
    { port: 443, before: "web" },
  );
  assertStringIncludes(self.error, "is the anchor itself");
  const duplicated = await applyFails(
    iptablesSeq([BAD_D, SSH_A, WEB_A, BAD_D]),
    DENY_BAD,
  );
  assertStringIncludes(
    duplicated.error,
    "the rule is listed 2 times in INPUT ([1], [4])",
  );
  for (const r of [missing, repeated, self, duplicated]) {
    assertEquals(iptablesChanges(r.commands), []);
  }
});

Deno.test("firewall apply: iptables inserts a new rule at its place after testing the same line", async () => {
  const commands = await applyCommands(
    iptablesSeq([SSH_A, WEB_A]),
    DENY_BAD,
  );
  const changes = iptablesChanges(commands);
  assertEquals(changes.length, 2, commands.join("\n"));
  assertStringIncludes(changes[0], "iptables-restore --test --noflush");
  assertStringIncludes(changes[0], "-I INPUT 2 -p tcp --dport 443 -s 10.0.0.5");
  assertStringIncludes(
    changes[1],
    "iptables -I INPUT 2 -p tcp --dport 443 -s '10.0.0.5' -m comment --comment 'bad' -j DROP",
  );
});

Deno.test("firewall apply: iptables after the last rule appends", async () => {
  const commands = await applyCommands(
    iptablesSeq([SSH_A, WEB_A]),
    { port: 8443, source: "10.0.0.0/8", after: "web" },
  );
  const live = iptablesChanges(commands).filter((c) =>
    !c.includes("iptables-restore")
  );
  assertEquals(live.length, 1, commands.join("\n"));
  assertStringIncludes(live[0], "iptables -A INPUT -p tcp --dport 8443");
});

Deno.test("firewall apply: iptables moves a misplaced rule in one restore transaction", async () => {
  const BAD_SPACED =
    '-A INPUT -s 10.0.0.5/32 -p tcp -m tcp --dport 443 -m comment --comment "bad host" -j DROP';
  const start = [SSH_A, WEB_A, BAD_SPACED];
  const commands = await applyCommands(
    // gather, apply's fresh read, then the gather after the change.
    iptablesSeq(start, start, [SSH_A, BAD_SPACED, WEB_A]),
    { ...DENY_BAD, comment: "bad host" },
  );
  const changes = iptablesChanges(commands);
  assertEquals(changes.length, 2, commands.join("\n"));
  assertStringIncludes(changes[0], "iptables-restore --test --noflush");
  assert(!changes[1].includes("--test"), changes[1]);
  for (const c of changes) {
    // Deleted as listed, quotes included, then inserted at the anchor's
    // place in the chain without it.
    assertStringIncludes(
      c,
      `'-D INPUT -s 10.0.0.5/32 -p tcp -m tcp --dport 443 -m comment --comment "bad host" -j DROP'`,
    );
    assertStringIncludes(
      c,
      `'-I INPUT 2 -s 10.0.0.5/32 -p tcp -m tcp --dport 443 -m comment --comment "bad host" -j DROP'`,
    );
  }
  // Never a separate delete and insert: the chain is never without the rule.
  assertEquals(
    commands.some((c) => /iptables (-D|-I) /.test(c)),
    false,
  );
  // The chain is read again right before the move.
  assertEquals(commands.filter((c) => c.includes("iptables -S")).length, 3);
});

Deno.test("firewall apply: iptables keeps a moved rule's comment when the config sets none", async () => {
  const start = [SSH_A, WEB_A, BAD_D];
  const commands = await applyCommands(
    iptablesSeq(start, start, [SSH_A, BAD_D, WEB_A]),
    { port: 443, action: "deny", source: "10.0.0.5", before: "web" },
  );
  const move = iptablesChanges(commands).at(-1)!;
  assertStringIncludes(move, `'-I INPUT 2 ${BAD_D.slice("-A INPUT ".length)}'`);
});

Deno.test("firewall apply: iptables does not move a rule without iptables-restore", async () => {
  const start = [SSH_A, WEB_A, BAD_D];
  const { error, commands } = await applyFails(
    [{ match: "iptables-restore", exitCode: 127 }, ...iptablesSeq(start)],
    DENY_BAD,
  );
  assertStringIncludes(error, "needs iptables-restore");
  assertStringIncludes(error, "nothing was changed");
  assertEquals(commands.some((c) => /iptables (-D|-I|-A) /.test(c)), false);
  // A new rule still goes in, unchecked, as an add without placement does.
  const add = await applyCommands(
    [
      { match: "iptables-restore", exitCode: 127 },
      ...iptablesSeq([SSH_A, WEB_A]),
    ],
    DENY_BAD,
  );
  assert(add.some((c) => c.includes("iptables -I INPUT 2 ")), add.join("\n"));
});

Deno.test("firewall apply: a failed iptables move says the chain was not changed", async () => {
  const start = [SSH_A, WEB_A, BAD_D];
  const { error } = await applyFails(
    [
      { match: "iptables-restore --test", exitCode: 0 },
      { match: "iptables-restore", exitCode: 1 },
      ...iptablesSeq(start),
    ],
    DENY_BAD,
  );
  assertStringIncludes(error, "moving [3]");
  assertStringIncludes(error, "the chain was not changed");
});

// ---- swamp-club #4923: placing a deny never cuts off the run's own session

const SESSION_V4: FakeRule = {
  match: "SSH_CONNECTION",
  stdout: "10.0.0.9 50000 10.0.0.1 22",
};
const DENY_SSH = { port: 22, action: "deny", source: "10.0.0.0/24" };

Deno.test("firewall apply: iptables refuses a deny placed above every rule admitting the session", async () => {
  // first puts the deny above the only accept on 22; the conntrack accept
  // keeps the current connection but not the next, so it does not count.
  const { error, commands } = await applyFails(
    [SESSION_V4, ...iptablesSeq([CONNTRACK, SSH_A, WEB_A])],
    { ...DENY_SSH, first: true },
  );
  assertStringIncludes(
    error,
    "covers this run's SSH session from 10.0.0.9 to 10.0.0.1 port 22",
  );
  assertStringIncludes(error, "Set allowRemovingOwnAccess");
  assertEquals(iptablesChanges(commands), []);
});

Deno.test("firewall apply: iptables places a deny that leaves the session admitted", async () => {
  // Below the accept that admits the session: harmless.
  const below = await applyCommands(
    [SESSION_V4, ...iptablesSeq([SSH_A, WEB_A])],
    { ...DENY_SSH, before: "web" },
  );
  assert(
    below.some((c) => c.includes("iptables -I INPUT 2 ")),
    below.join("\n"),
  );
  // Not covering the session's client at all.
  const elsewhere = await applyCommands(
    [SESSION_V4, ...iptablesSeq([SSH_A, WEB_A])],
    { ...DENY_SSH, source: "192.168.0.0/16", first: true },
  );
  assert(elsewhere.some((c) => c.includes("iptables -I INPUT 1 ")));
  // An IPv6 session is not affected by iptables, which is IPv4 only.
  const v6 = await applyCommands(
    [
      { match: "SSH_CONNECTION", stdout: "2001:db8::9 50000 2001:db8::1 22" },
      ...iptablesSeq([SSH_A, WEB_A]),
    ],
    { port: 22, action: "deny", first: true },
  );
  assert(v6.some((c) => c.includes("iptables -I INPUT 1 ")));
  // The opt-out.
  const forced = await applyCommands(
    [SESSION_V4, ...iptablesSeq([SSH_A, WEB_A])],
    { ...DENY_SSH, first: true, allowRemovingOwnAccess: true },
  );
  assert(forced.some((c) => c.includes("iptables -I INPUT 1 ")));
});

Deno.test("firewall apply: an unreadable session refuses placing a deny on 22", async () => {
  const { error, commands } = await applyFails(
    [{ match: "SSH_CONNECTION", stdout: "" }, ...iptablesSeq([SSH_A, WEB_A])],
    { ...DENY_SSH, first: true },
  );
  assertStringIncludes(error, "this run's own session could not be read");
  assertEquals(iptablesChanges(commands), []);
});

Deno.test("firewall apply: ufw refuses a first deny above every rule admitting the session", async () => {
  const { error, commands } = await applyFails(
    [SESSION_V4, ...ufwNumbered(numbered([SSH4, WEB4, SSH6, WEB6]))],
    { ...DENY_SSH, first: true },
  );
  assertStringIncludes(error, "covers this run's SSH session");
  assertEquals(ufwChanges(commands), []);
  // Moving an existing deny above the allow is refused the same way, before
  // it is deleted.
  const DENY22 =
    "22/tcp                     DENY IN     10.0.0.0/24                # blk";
  const move = await applyFails(
    [SESSION_V4, ...ufwNumbered(numbered([SSH4, DENY22, WEB4, SSH6, WEB6]))],
    { ...DENY_SSH, comment: "blk", first: true },
  );
  assertStringIncludes(move.error, "covers this run's SSH session");
  assertEquals(ufwChanges(move.commands), []);
});

Deno.test("firewall apply: ufw counts a limit rule as admitting the session", async () => {
  const LIMIT4 =
    "22/tcp                     LIMIT IN    Anywhere                   # ssh";
  const commands = await applyCommands(
    [SESSION_V4, ...ufwNumbered(numbered([LIMIT4, WEB4, SSH6, WEB6]))],
    { ...DENY_SSH, after: "ssh" },
  );
  const live = ufwChanges(commands).filter((c) => !c.includes("--dry-run"));
  assertEquals(live.length, 1, commands.join("\n"));
  assertStringIncludes(live[0], "ufw insert 2 deny from '10.0.0.0/24'");
});

// ---- review follow-ups on #4840 / #4923

Deno.test("firewall apply: iptables refuses moving an allow that admits the session", async () => {
  const BLK =
    "-A INPUT -s 10.0.0.0/24 -p tcp -m tcp --dport 22 -m comment --comment blk -j DROP";
  // allowWidening: an accept open to every address over a deny on its port
  // is otherwise refused before the move is looked at.
  const moveSsh = {
    port: 22,
    comment: "ssh",
    after: "blk",
    allowWidening: true,
  };
  // Moving the accept below a deny covering the session would lock it out.
  const { error, commands } = await applyFails(
    [SESSION_V4, ...iptablesSeq([SSH_A, BLK])],
    moveSsh,
  );
  assertStringIncludes(error, "refusing to move [1]");
  assertStringIncludes(error, "admits this run's SSH session");
  assertEquals(iptablesChanges(commands), []);
  // The opt-out moves it, in one transaction.
  const forced = await applyCommands(
    [SESSION_V4, ...iptablesSeq([SSH_A, BLK], [SSH_A, BLK], [BLK, SSH_A])],
    { ...moveSsh, allowRemovingOwnAccess: true },
  );
  assert(
    forced.some((c) => c.includes("iptables-restore --noflush")),
    forced.join("\n"),
  );
});

Deno.test("firewall apply: ufw refuses before changing either family", async () => {
  // A rule with no address is placed per family. With an IPv6 session the
  // IPv4 half is harmless, but the IPv6 half is refused: nothing may change.
  const { error, commands } = await applyFails(
    [
      { match: "SSH_CONNECTION", stdout: "2001:db8::9 50000 2001:db8::1 22" },
      ...ufwNumbered(numbered([SSH4, WEB4, SSH6, WEB6])),
    ],
    { port: 22, action: "deny", first: true },
  );
  assertStringIncludes(error, "covers this run's SSH session");
  assertEquals(ufwChanges(commands), []);
});

Deno.test("firewall apply: iptables moves a rule whose kept comment has quotes or backslashes", async () => {
  // A comment another tool wrote, listed with iptables' own escaping.
  const ODD =
    '-A INPUT -s 10.0.0.5/32 -p tcp -m tcp --dport 443 -m comment --comment "a\\"b\\\\c" -j DROP';
  const start = [SSH_A, WEB_A, ODD];
  const commands = await applyCommands(
    iptablesSeq(start, start, [SSH_A, ODD, WEB_A]),
    { port: 443, action: "deny", source: "10.0.0.5", before: "web" },
  );
  const move = iptablesChanges(commands).at(-1)!;
  // The re-inserted line, not only the delete of the listed one.
  assertStringIncludes(
    move,
    `'-I INPUT 2 -s 10.0.0.5/32 -p tcp -m tcp --dport 443 -m comment --comment "a\\"b\\\\c" -j DROP'`,
  );
});

Deno.test("firewall apply: an iptables move puts the rule back exactly as listed", async () => {
  // Conditions the matcher does not compare (an interface, the reject type)
  // must survive the move: dropping -i would open the port on every interface.
  const WG =
    "-A INPUT -i wg0 -s 10.0.0.5/32 -p tcp -m tcp --dport 443 -m comment --comment bad -j REJECT --reject-with tcp-reset";
  const start = [SSH_A, WEB_A, WG];
  const commands = await applyCommands(
    iptablesSeq(start, start, [SSH_A, WG, WEB_A]),
    {
      port: 443,
      action: "reject",
      source: "10.0.0.5",
      comment: "bad",
      before: "web",
    },
  );
  const move = iptablesChanges(commands).at(-1)!;
  assertStringIncludes(move, `'-D INPUT ${WG.slice("-A INPUT ".length)}'`);
  assertStringIncludes(move, `'-I INPUT 2 ${WG.slice("-A INPUT ".length)}'`);
});

Deno.test("firewall check: an iptables rule with a negation is never the wanted rule", async () => {
  // Drop everyone but 10.0.0.5: not a rule dropping 10.0.0.5.
  const NOT_ADMIN =
    "-A INPUT ! -s 10.0.0.5/32 -p tcp -m tcp --dport 443 -j DROP";
  const NOT_PORT =
    "-A INPUT -s 10.0.0.5/32 -p tcp -m tcp ! --dport 443 -j DROP";
  for (const negated of [NOT_ADMIN, NOT_PORT]) {
    const { state } = await checkState(
      iptablesSeq([negated, SSH_A, WEB_A]),
      { port: 443, action: "deny", source: "10.0.0.5", before: "web" },
    );
    assertEquals(state.status, "non_compliant", negated);
    assertEquals(
      (state.changes as string[])[0],
      "add deny rule for 443/tcp",
      negated,
    );
  }
});

// ---- swamp-club #4950: follow-ups

Deno.test("firewall apply: an iptables insert another tool shifted is placed again, or fails", async () => {
  // fail2ban inserts at position 1 between apply's read and its insert, so the
  // deny meant for position 2 (above web) lands at 3, below web.
  const F2B = "-A INPUT -p tcp -m multiport --dports 22 -j f2b-sshd";
  const shifted = [F2B, SSH_A, WEB_A, BAD_D];
  const commands = await applyCommands(
    // gather, apply's re-read, the gather after the insert (shifted), the
    // retry's re-read, then the gather after the retry.
    iptablesSeq(
      [SSH_A, WEB_A],
      [SSH_A, WEB_A],
      shifted,
      shifted,
      [F2B, SSH_A, BAD_D, WEB_A],
    ),
    DENY_BAD,
  );
  const moves = commands.filter((c) =>
    c.includes("iptables-restore --noflush") && !c.includes("--test")
  );
  assertEquals(moves.length, 1, commands.join("\n"));
  assertStringIncludes(moves[0], "'-I INPUT 3 ");
});

Deno.test("firewall apply: a placement still off after the retry fails", async () => {
  const F2B = "-A INPUT -p tcp -m multiport --dports 22 -j f2b-sshd";
  const { error } = await applyFails(
    iptablesSeq([SSH_A, WEB_A], [SSH_A, WEB_A], [F2B, SSH_A, WEB_A, BAD_D]),
    DENY_BAD,
  );
  assertStringIncludes(error, "still not in place");
});

Deno.test("firewall apply: ufw re-runs the guards on the second family's fresh listing", async () => {
  // A deny on 22 for every address, placed before web, with an IPv6 session.
  // On the first listing the IPv6 half lands below the IPv6 ssh allow, so it
  // is harmless; by the time it is placed another tool has removed that allow.
  const BLK4 =
    "22/tcp                     DENY IN     Anywhere                   # blk";
  const start = numbered([SSH4, WEB4, SSH6, WEB6]);
  const afterV4 = numbered([SSH4, BLK4, WEB4, WEB6]);
  const { error, commands } = await applyFails(
    [
      { match: "SSH_CONNECTION", stdout: "2001:db8::9 50000 2001:db8::1 22" },
      ...ufwNumbered(start, start, afterV4),
    ],
    { port: 22, action: "deny", comment: "blk", before: "web" },
  );
  assertStringIncludes(error, "covers this run's SSH session");
  assertEquals(
    ufwChanges(commands).some((c) => c.includes("'::/0'")),
    false,
    commands.join("\n"),
  );
});

Deno.test("firewall apply: without iptables-restore a shifted insert is not retried", async () => {
  // The add goes in unchecked; a move would need iptables-restore, so apply
  // succeeds and the state says where the rule landed.
  const F2B = "-A INPUT -p tcp -m multiport --dports 22 -j f2b-sshd";
  let state: Record<string, unknown> = {};
  await withFakeSsh(
    [
      { match: "iptables-restore", exitCode: 127 },
      ...iptablesSeq([SSH_A, WEB_A], [SSH_A, WEB_A], [
        F2B,
        SSH_A,
        WEB_A,
        BAD_D,
      ]),
    ],
    async (fake) => {
      const ctx = fakeContext(args(DENY_BAD));
      await model.methods.apply.execute({}, ctx);
      state = ctx.writes[0].data as Record<string, unknown>;
      const inserts = (await fake.commands()).filter((c) =>
        c.includes("iptables -I INPUT")
      );
      assertEquals(inserts.length, 1);
    },
  );
  assertEquals(state.status, "applied");
  assertStringIncludes(
    String((state.current as Record<string, unknown>).misplaced),
    "is not before",
  );
});

Deno.test("firewall apply: a ufw insert another tool shifted is placed again", async () => {
  // Inserted at 2 (above web); by the gather after it, another rule pushed
  // it below web. The retry deletes it and inserts it above web again.
  const OTHER4 =
    "443/tcp                    ALLOW IN    10.9.9.9                   # other";
  const commands = await applyCommands(
    ufwNumbered(
      numbered([SSH4, WEB4, SSH6, WEB6]), // gather
      numbered([SSH4, WEB4, SSH6, WEB6]), // start
      numbered([SSH4, WEB4, OTHER4, BAD4, SSH6, WEB6]), // gather: shifted
      numbered([SSH4, WEB4, OTHER4, BAD4, SSH6, WEB6]), // retry's start
      numbered([SSH4, WEB4, OTHER4, SSH6, WEB6]), // after its delete
      numbered([SSH4, BAD4, WEB4, OTHER4, SSH6, WEB6]), // final gather
    ),
    DENY_BAD,
  );
  const live = ufwChanges(commands).filter((c) => !c.includes("--dry-run"));
  assertEquals(live.length, 3, commands.join("\n"));
  assertStringIncludes(live[0], "ufw insert 2 deny from '10.0.0.5'");
  assertStringIncludes(live[1], "ufw --force delete 4");
  assertStringIncludes(live[2], "ufw insert 2 deny from '10.0.0.5'");
});
