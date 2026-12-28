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
import { assertEquals, assertRejects, assertStringIncludes } from "@std/assert";
import { model } from "./user.ts";
import { fakeContext, withFakeSsh } from "./_lib/fake_ssh.ts";

const RULES = [
  {
    match: "getent passwd",
    stdout: "alice:x:1000:1000::/home/alice:/bin/sh\n",
  },
  { match: "id -gn", stdout: "alice\n" },
  { match: "id -nG", stdout: "alice docker wheel\n" },
];

function args(overrides: Record<string, unknown> = {}) {
  return model.globalArguments.parse({
    nodeHost: "web-1",
    username: "alice",
    ensure: "present",
    ...overrides,
  });
}

function usermods(cmds: string[]) {
  return cmds.filter((c) => c.startsWith("usermod"));
}

Deno.test("user apply: unchanged groups are not passed to usermod", async () => {
  await withFakeSsh(RULES, async (fake) => {
    const ctx = fakeContext(
      args({ groups: ["wheel", "docker"], shell: "/bin/bash" }),
    );
    await model.methods.apply.execute({}, ctx);
    assertEquals(usermods(await fake.commands()), [
      "usermod -s '/bin/bash' 'alice'",
    ]);
  });
});

Deno.test("user apply: changed groups are passed to usermod", async () => {
  await withFakeSsh(RULES, async (fake) => {
    const ctx = fakeContext(args({ groups: ["wheel"] }));
    await model.methods.apply.execute({}, ctx);
    assertEquals(usermods(await fake.commands()), [
      "usermod -G 'wheel' 'alice'",
    ]);
  });
});

Deno.test("user groups: an entry that is not one account name is refused with the inputs", () => {
  for (const bad of ["docker;id", "docker$(id)", "docker,sudo", ""]) {
    const parsed = model.globalArguments.safeParse({
      ...args(),
      groups: ["sudo", bad],
    });
    assertEquals(parsed.success, false, bad);
    const issue = parsed.error!.issues[0];
    assertEquals(issue.path, ["groups", 1]);
    assertStringIncludes(issue.message, JSON.stringify(bad));
  }
});

Deno.test("user apply: an empty groups list still clears the groups", async () => {
  await withFakeSsh(RULES, async (fake) => {
    const ctx = fakeContext(args({ groups: [] }));
    await model.methods.apply.execute({}, ctx);
    assertEquals(usermods(await fake.commands()), ["usermod -G '' 'alice'"]);
  });
});

const SECRET = "sudo-pw-s3cret";

/** Every logged message and prop, as one string, for leak checks. */
function logged(ctx: { logs: unknown[] }): string {
  return JSON.stringify(ctx.logs);
}

Deno.test("user check: logs entry and completion without the sudo password", async () => {
  await withFakeSsh(RULES, async () => {
    const ctx = fakeContext(args({ become: true, becomePassword: SECRET }));
    await model.methods.check.execute({}, ctx);
    assertEquals(ctx.logs.map((l) => [l.level, l.message]), [
      ["info", "Checking user {username} on {host}"],
      ["info", "User {username} on {host} is {status} ({changeCount} changes)"],
    ]);
    assertEquals(ctx.logs[1].props?.status, "compliant");
    assertEquals(logged(ctx).includes(SECRET), false);
  });
});

Deno.test("user apply: a failed useradd records failed and logs the error", async () => {
  await withFakeSsh([
    { match: "getent passwd", stdout: "NOTFOUND\n" },
    { match: "useradd", exitCode: 1, stdout: "useradd: boom\n" },
  ], async () => {
    const ctx = fakeContext(args({ become: true, becomePassword: SECRET }));
    await assertRejects(() => model.methods.apply.execute({}, ctx));
    assertEquals(ctx.writes.length, 1);
    assertEquals(ctx.writes[0].data.status, "failed");
    const last = ctx.logs[ctx.logs.length - 1];
    assertEquals(last.level, "error");
    assertEquals(
      last.message,
      "Applying user {username} on {host} failed: {error}",
    );
    assertEquals(logged(ctx).includes(SECRET), false);
  });
});

Deno.test("user apply: a sudo refusal leaves no 'already absent' verdict", async () => {
  await withFakeSsh([
    { match: "getent passwd", sudoFails: true },
  ], async (fake) => {
    const ctx = fakeContext(
      model.globalArguments.parse({
        nodeHost: "web-1",
        username: "olduser",
        ensure: "absent",
        become: true,
      }),
    );
    await assertRejects(() => model.methods.apply.execute({}, ctx));
    assertEquals(ctx.writes[ctx.writes.length - 1].data.status, "failed");
    assertEquals(
      (await fake.commands()).some((c) => c.includes("userdel")),
      false,
    );
  });
});

Deno.test("user apply: refuses to create the user from the issue, ops$(id)", async () => {
  await withFakeSsh([
    { match: "getent passwd", stdout: "NOTFOUND\n" },
  ], async (fake) => {
    const ctx = fakeContext(args({ username: "ops$(id)" }));
    await assertRejects(
      () => model.methods.apply.execute({}, ctx),
      Error,
      'refusing to create user "ops$(id)"',
    );
    assertEquals(ctx.writes[0].data.status, "failed");
    const cmds = await fake.commands();
    assertEquals(cmds.some((c) => c.startsWith("useradd")), false);
  });
});

Deno.test("user apply: creates an uppercase user name", async () => {
  await withFakeSsh([
    { match: "getent passwd", stdout: "NOTFOUND\n" },
  ], async (fake) => {
    const ctx = fakeContext(args({ username: "JSmith" }));
    await model.methods.apply.execute({}, ctx);
    const cmds = await fake.commands();
    assertEquals(
      cmds.some((c) => c.startsWith("useradd") && c.endsWith("'JSmith'")),
      true,
      cmds.join("\n"),
    );
  });
});

Deno.test("user apply: manages an existing directory-service user", async () => {
  await withFakeSsh([
    {
      match: "getent passwd",
      stdout: "jdoe@corp.example.com:x:1000:1000::/home/jdoe:/bin/sh\n",
    },
    { match: "id -gn", stdout: "jdoe\n" },
    { match: "id -nG", stdout: "jdoe\n" },
  ], async (fake) => {
    const ctx = fakeContext(
      args({ username: "jdoe@corp.example.com", shell: "/bin/bash" }),
    );
    await model.methods.apply.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "applied");
    const cmds = await fake.commands();
    assertEquals(cmds.some((c) => c.startsWith("usermod")), true);
  });
});

Deno.test("user apply: removes an existing user whatever its name", async () => {
  await withFakeSsh([
    {
      match: "getent passwd",
      stdout: "ops$(id):x:1001:1001::/home/ops:/bin/sh\n",
    },
    { match: "id -gn", stdout: "ops\n" },
    { match: "id -nG", stdout: "ops\n" },
  ], async (fake) => {
    const ctx = fakeContext(args({ username: "ops$(id)", ensure: "absent" }));
    await model.methods.apply.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "applied");
    const cmds = await fake.commands();
    assertEquals(cmds.some((c) => c.startsWith("userdel")), true);
  });
});

// --- linger (swamp-club #5518) and subuid/subgid (swamp-club #5517) ---

const LINGER = "/var/lib/systemd/linger/alice";
const SUBUID = "cat /etc/subuid";
const SUBGID = "cat /etc/subgid";
const ABSENT = "NOTFOUND\n";
const PRESENT = "regular empty file\n";

/** Answers successive matching commands with each output in turn; the last one sticks. */
function seq(match: string, outputs: string[]) {
  return outputs.map((stdout, i) => ({
    match,
    stdout,
    once: i < outputs.length - 1,
  }));
}

function ran(cmds: string[], prefix: string) {
  return cmds.filter((c) => c.startsWith(prefix));
}

Deno.test("user: unset linger, subuid and subgid run no new commands", async () => {
  await withFakeSsh(RULES, async (fake) => {
    const ctx = fakeContext(args({ shell: "/bin/bash" }));
    await model.methods.apply.execute({}, ctx);
    const cmds = await fake.commands();
    assertEquals(
      cmds.filter((c) =>
        c.includes("linger") || c.includes("/etc/sub") || c.includes("subuid")
      ),
      [],
    );
    const current = ctx.writes[0].data.current as Record<string, unknown>;
    assertEquals(
      [current.linger, current.subuid, current.subgid],
      [null, null, null],
    );
  });
});

Deno.test("user check: linger declared but not enabled is non_compliant", async () => {
  await withFakeSsh([...RULES, { match: LINGER, stdout: ABSENT }], async () => {
    const ctx = fakeContext(args({ linger: true }));
    await model.methods.check.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "non_compliant");
    assertEquals(ctx.writes[0].data.changes, ["linger: false -> true"]);
  });
});

Deno.test("user apply: enables linger", async () => {
  await withFakeSsh(
    [...RULES, ...seq(LINGER, [ABSENT, ABSENT, PRESENT])],
    async (fake) => {
      const ctx = fakeContext(args({ linger: true }));
      await model.methods.apply.execute({}, ctx);
      assertEquals(ran(await fake.commands(), "loginctl"), [
        "loginctl enable-linger 'alice'",
      ]);
      assertEquals(ctx.writes[0].data.status, "applied");
    },
  );
});

Deno.test("user apply: enabled linger is compliant and runs no loginctl", async () => {
  await withFakeSsh(
    [...RULES, { match: LINGER, stdout: PRESENT }],
    async (fake) => {
      const ctx = fakeContext(args({ linger: true }));
      await model.methods.apply.execute({}, ctx);
      assertEquals(ctx.writes[0].data.status, "compliant");
      assertEquals(ran(await fake.commands(), "loginctl"), []);
    },
  );
});

Deno.test("user apply: linger false disables an enabled linger", async () => {
  await withFakeSsh(
    [...RULES, ...seq(LINGER, [PRESENT, PRESENT, ABSENT])],
    async (fake) => {
      const ctx = fakeContext(args({ linger: false }));
      await model.methods.apply.execute({}, ctx);
      assertEquals(ran(await fake.commands(), "loginctl"), [
        "loginctl disable-linger 'alice'",
      ]);
    },
  );
});

Deno.test("user check: a linger probe that prints nothing fails instead of reading as enabled", async () => {
  await withFakeSsh([...RULES, { match: LINGER, stdout: "" }], async () => {
    const ctx = fakeContext(args({ linger: true }));
    await assertRejects(
      () => model.methods.check.execute({}, ctx),
      Error,
      "printed nothing",
    );
    assertEquals(ctx.writes[0].data.status, "failed");
  });
});

Deno.test("user check: a failing linger probe records failed", async () => {
  await withFakeSsh(
    [...RULES, { match: LINGER, exitCode: 1, stdout: "Permission denied\n" }],
    async () => {
      const ctx = fakeContext(args({ linger: true }));
      await assertRejects(() => model.methods.check.execute({}, ctx));
      assertEquals(ctx.writes[0].data.status, "failed");
    },
  );
});

Deno.test("user apply: a new user gets its subuid range, then linger, after useradd", async () => {
  await withFakeSsh([
    ...seq("getent passwd", [
      ABSENT,
      "alice:x:1000:1000::/home/alice:/bin/sh\n",
    ]),
    { match: "id -gn", stdout: "alice\n" },
    { match: "id -nG", stdout: "alice\n" },
    ...seq(LINGER, [ABSENT, PRESENT]),
    // useradd allocated a range from SUB_UID_MIN on its own.
    ...seq(SUBUID, ["alice:100000:65536\n", "", "", "alice:589824:65536\n"]),
  ], async (fake) => {
    const ctx = fakeContext(
      args({ linger: true, subuid: { start: 589824, count: 65536 } }),
    );
    await model.methods.apply.execute({}, ctx);
    const cmds = (await fake.commands()).filter((c) =>
      c.startsWith("useradd") || c.startsWith("loginctl") ||
      c.startsWith("usermod")
    );
    assertEquals(cmds, [
      "useradd 'alice'",
      "usermod --del-subuids 100000-165535 'alice'",
      "usermod --add-subuids 589824-655359 'alice'",
      // Last: enabling linger starts the user's systemd manager, and usermod
      // will not delete ranges of a user with running processes.
      "loginctl enable-linger 'alice'",
    ]);
    assertEquals(ctx.writes[0].data.changes, [
      "create user",
      "subuid: set 589824:65536",
      "linger: enable",
    ]);
    assertEquals(ctx.writes[0].data.status, "applied");
  });
});

Deno.test("user check: matching subuid and subgid ranges are compliant", async () => {
  await withFakeSsh([
    ...RULES,
    { match: SUBUID, stdout: "bob:100000:65536\nalice:589824:65536\n" },
    // shadow-utils also accepts a line keyed by the numeric UID.
    { match: SUBGID, stdout: "1000:589824:65536\n" },
  ], async () => {
    const range = { start: 589824, count: 65536 };
    const ctx = fakeContext(args({ subuid: range, subgid: range }));
    await model.methods.check.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "compliant");
    const current = ctx.writes[0].data.current as Record<string, unknown>;
    assertEquals(current.subuid, [range]);
    assertEquals(current.subgid, [range]);
  });
});

Deno.test("user check: a missing /etc/subuid reads as no ranges", async () => {
  await withFakeSsh([...RULES, { match: SUBUID, stdout: "" }], async () => {
    const ctx = fakeContext(args({ subuid: { start: 589824, count: 65536 } }));
    await model.methods.check.execute({}, ctx);
    assertEquals(ctx.writes[0].data.changes, ["subuid: [] -> [589824:65536]"]);
  });
});

Deno.test("user apply: adds a missing subgid range", async () => {
  await withFakeSsh([
    ...RULES,
    ...seq(SUBGID, ["", "", "", "", "alice:589824:65536\n"]),
  ], async (fake) => {
    const ctx = fakeContext(args({ subgid: { start: 589824, count: 65536 } }));
    await model.methods.apply.execute({}, ctx);
    assertEquals(usermods(await fake.commands()), [
      "usermod --add-subgids 589824-655359 'alice'",
    ]);
  });
});

Deno.test("user apply: replaces a different subuid range", async () => {
  await withFakeSsh([
    ...RULES,
    ...seq(SUBUID, [
      "alice:100000:65536\n",
      "alice:100000:65536\n",
      "",
      "",
      "alice:589824:65536\n",
    ]),
  ], async (fake) => {
    const ctx = fakeContext(args({ subuid: { start: 589824, count: 65536 } }));
    await model.methods.apply.execute({}, ctx);
    assertEquals(ctx.writes[0].data.changes, [
      "subuid: [100000:65536] -> [589824:65536]",
    ]);
    assertEquals(usermods(await fake.commands()), [
      "usermod --del-subuids 100000-165535 'alice'",
      "usermod --add-subuids 589824-655359 'alice'",
    ]);
  });
});

Deno.test("user apply: repairs the declared range usermod split around a deleted overlapping one", async () => {
  const both = "alice:589824:65536\nalice:600000:10\n";
  // What shadow-utils 4.17 leaves after --del-subuids 600000-600009.
  const split = "alice:589824:10176\nalice:600010:55350\n";
  await withFakeSsh([
    ...RULES,
    ...seq(SUBUID, [both, both, split, "", "alice:589824:65536\n"]),
  ], async (fake) => {
    const ctx = fakeContext(args({ subuid: { start: 589824, count: 65536 } }));
    await model.methods.apply.execute({}, ctx);
    // The declared range is not deleted up front when held once, so a failed
    // add cannot leave alice with no range.
    assertEquals(usermods(await fake.commands()), [
      "usermod --del-subuids 600000-600009 'alice'",
      "usermod --del-subuids 589824-599999 'alice'",
      "usermod --del-subuids 600010-655359 'alice'",
      "usermod --add-subuids 589824-655359 'alice'",
    ]);
    assertEquals(ctx.writes[0].data.status, "applied");
  });
});

Deno.test("user apply: unrepaired sub-ids fail before linger is enabled", async () => {
  await withFakeSsh([
    ...RULES,
    { match: LINGER, stdout: ABSENT },
    { match: SUBUID, stdout: "1000:100000:65536\n" },
  ], async (fake) => {
    const ctx = fakeContext(
      args({ linger: true, subuid: { start: 589824, count: 65536 } }),
    );
    await assertRejects(
      () => model.methods.apply.execute({}, ctx),
      Error,
      "still differs after apply: subuid",
    );
    assertEquals(ran(await fake.commands(), "loginctl"), []);
  });
});

Deno.test("user apply: a range usermod cannot remove records failed", async () => {
  // A UID-keyed line that usermod --del-subuids leaves in place.
  await withFakeSsh(
    [...RULES, { match: SUBUID, stdout: "1000:100000:65536\n" }],
    async () => {
      const ctx = fakeContext(
        args({ subuid: { start: 589824, count: 65536 } }),
      );
      await assertRejects(
        () => model.methods.apply.execute({}, ctx),
        Error,
        "still differs after apply",
      );
      assertEquals(ctx.writes[0].data.status, "failed");
    },
  );
});

Deno.test("user apply: removing a user disables its linger before userdel", async () => {
  await withFakeSsh(
    [...RULES, { match: LINGER, stdout: PRESENT }],
    async (fake) => {
      const ctx = fakeContext(args({ ensure: "absent", linger: false }));
      await model.methods.apply.execute({}, ctx);
      const cmds = (await fake.commands()).filter((c) =>
        c.startsWith("loginctl") || c.startsWith("systemctl") ||
        c.startsWith("userdel")
      );
      assertEquals(cmds, [
        "loginctl disable-linger 'alice'",
        // disable-linger returns before the user manager has stopped.
        "systemctl stop user@1000.service",
        "userdel  'alice'",
      ]);
      assertEquals(ctx.writes[0].data.changes, [
        "linger: true -> false",
        "remove user",
      ]);
    },
  );
});

Deno.test("user: subuid and subgid ranges are bounded", () => {
  const bad = [
    { start: 0, count: 0 },
    { start: -1, count: 10 },
    { start: 1.5, count: 10 },
    { start: 4294967290, count: 10 },
  ];
  for (const range of bad) {
    const parsed = model.globalArguments.safeParse({
      nodeHost: "web-1",
      username: "alice",
      ensure: "present",
      subuid: range,
    });
    assertEquals(parsed.success, false, JSON.stringify(range));
  }
  const ok = model.globalArguments.safeParse({
    nodeHost: "web-1",
    username: "alice",
    ensure: "present",
    subuid: { start: 4294901759, count: 65536 },
  });
  assertEquals(ok.success, true);
});

Deno.test("user apply: a duplicated declared range is collapsed to one line", async () => {
  const dup = "alice:589824:65536\nalice:589824:65536\n";
  await withFakeSsh([
    ...RULES,
    ...seq(SUBUID, [dup, dup, "", "", "alice:589824:65536\n"]),
  ], async (fake) => {
    const ctx = fakeContext(args({ subuid: { start: 589824, count: 65536 } }));
    await model.methods.apply.execute({}, ctx);
    assertEquals(usermods(await fake.commands()), [
      "usermod --del-subuids 589824-655359 'alice'",
      "usermod --add-subuids 589824-655359 'alice'",
    ]);
    assertEquals(ctx.writes[0].data.status, "applied");
  });
});

Deno.test("user apply: the declared range kept on a UID-keyed line converges", async () => {
  // usermod removes the name-keyed copy and leaves the UID-keyed one.
  const dup = "alice:589824:65536\n1000:589824:65536\n";
  await withFakeSsh([
    ...RULES,
    ...seq(SUBUID, [dup, dup, "1000:589824:65536\n"]),
  ], async (fake) => {
    const ctx = fakeContext(args({ subuid: { start: 589824, count: 65536 } }));
    await model.methods.apply.execute({}, ctx);
    assertEquals(usermods(await fake.commands()), [
      "usermod --del-subuids 589824-655359 'alice'",
    ]);
    assertEquals(ctx.writes[0].data.status, "applied");
  });
});

Deno.test("user apply: creates a missing /etc/subgid before adding to it", async () => {
  await withFakeSsh([
    ...RULES,
    ...seq(SUBGID, ["", "", "", "", "alice:589824:65536\n"]),
  ], async (fake) => {
    const ctx = fakeContext(args({ subgid: { start: 589824, count: 65536 } }));
    await model.methods.apply.execute({}, ctx);
    const cmds = (await fake.commands()).filter((c) =>
      c.includes("/etc/subgid") && !c.startsWith("if ") ||
      c.startsWith("usermod")
    );
    assertEquals(cmds, [
      "test -e /etc/subgid || install -m 0644 /dev/null /etc/subgid",
      "usermod --add-subgids 589824-655359 'alice'",
    ]);
  });
});

Deno.test("user check: a zero-count line is ignored", async () => {
  await withFakeSsh([
    ...RULES,
    { match: SUBUID, stdout: "alice:100000:0\nalice:589824:65536\n" },
  ], async () => {
    const ctx = fakeContext(args({ subuid: { start: 589824, count: 65536 } }));
    await model.methods.check.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "compliant");
  });
});
