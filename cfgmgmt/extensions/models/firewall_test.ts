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
