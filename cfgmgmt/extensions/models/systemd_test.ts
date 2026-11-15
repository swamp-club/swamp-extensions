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
} from "@std/assert";
import { model } from "./systemd.ts";
import { fakeContext, type FakeRule, withFakeSsh } from "./_lib/fake_ssh.ts";

function args(overrides: Record<string, unknown> = {}) {
  return model.globalArguments.parse({
    nodeHost: "web-1",
    service: "nginx",
    ...overrides,
  });
}

const STOPPED =
  "LoadState=loaded\nActiveState=inactive\nUnitFileState=disabled\n";

Deno.test("systemd apply: failed start keeps the detailed failed record", async () => {
  await withFakeSsh([
    { match: "systemctl show", stdout: STOPPED },
    { match: "systemctl start", exitCode: 1 },
  ], async () => {
    const ctx = fakeContext(args({ ensure: "running", enabled: true }));
    await assertRejects(() => model.methods.apply.execute({}, ctx));
    assertEquals(ctx.writes.length, 1);
    const data = ctx.writes[0].data;
    assertEquals(data.status, "failed");
    assertEquals(data.changes, ["enable service", "start service"]);
    assertEquals(data.current, {
      loaded: true,
      active: "inactive",
      enabled: "disabled",
    });
    assertEquals(typeof data.error, "string");
  });
});

Deno.test("systemd apply: failed daemon-reload is reported, not applied", async () => {
  await withFakeSsh([
    { match: "systemctl show", stdout: STOPPED },
    { match: "cat '", exitCode: 1 },
    { match: "daemon-reload", exitCode: 1 },
  ], async () => {
    const ctx = fakeContext(args({ unitFile: "[Unit]\n" }));
    await assertRejects(() => model.methods.apply.execute({}, ctx));
    assertEquals(ctx.writes.length, 1);
    assertEquals(ctx.writes[0].data.status, "failed");
    assertEquals(ctx.writes[0].data.changes, ["create unit file"]);
  });
});

Deno.test("systemd restart: failure keeps the gathered current state", async () => {
  await withFakeSsh([
    { match: "systemctl show", stdout: STOPPED },
    { match: "systemctl restart", exitCode: 1 },
  ], async () => {
    const ctx = fakeContext(args());
    await assertRejects(() => model.methods.restart.execute({}, ctx));
    assertEquals(ctx.writes.length, 1);
    assertEquals(ctx.writes[0].data.status, "failed");
    assertEquals(ctx.writes[0].data.changes, ["restart service"]);
    assertEquals(
      (ctx.writes[0].data.current as { loaded: boolean }).loaded,
      true,
    );
  });
});

Deno.test("systemd logs: a journalctl failure throws instead of writing empty logs", async () => {
  await withFakeSsh([
    { match: "journalctl", stdout: "permission denied\n", exitCode: 1 },
  ], async () => {
    const ctx = fakeContext(args());
    await assertRejects(
      () => model.methods.logs.execute({ lines: 10 }, ctx),
      Error,
      "journalctl failed with exit code 1",
    );
    assertEquals(ctx.writes.length, 0);
  });
});

Deno.test("systemd logs: success writes the journal output", async () => {
  await withFakeSsh([
    { match: "journalctl", stdout: "line 1\n" },
  ], async () => {
    const ctx = fakeContext(args());
    await model.methods.logs.execute({ lines: 10 }, ctx);
    assertEquals(ctx.writes.length, 1);
    assertEquals(ctx.writes[0].data.output, "line 1\n");
  });
});

const SECRET = "s3cret-sudo-pw";

/** Every log line, flattened, so a test can assert a secret never appears. */
function logText(logs: { message: string; props?: unknown }[]): string {
  return logs.map((l) => `${l.message} ${JSON.stringify(l.props)}`).join("\n");
}

const RUNNING = "LoadState=loaded\nActiveState=active\nUnitFileState=enabled\n";

Deno.test("systemd check: a running, enabled service is compliant", async () => {
  await withFakeSsh([
    { match: "systemctl show", stdout: RUNNING },
  ], async (fake) => {
    const ctx = fakeContext(args({ ensure: "running", enabled: true }));
    await model.methods.check.execute({}, ctx);
    assertEquals(ctx.writes.length, 1);
    assertEquals(ctx.writes[0].name, "web-1");
    assertEquals(ctx.writes[0].data.status, "compliant");
    assertEquals(ctx.writes[0].data.changes, []);
    for (const cmd of await fake.commands()) {
      assertEquals(/systemctl (start|stop|enable|disable)/.test(cmd), false);
    }
  });
});

Deno.test("systemd apply: a stopped service is enabled and started", async () => {
  await withFakeSsh([
    settled(UP, UP),
    { match: "systemctl show", stdout: STOPPED, once: true },
    { match: "systemctl show", stdout: RUNNING },
  ], async (fake) => {
    const ctx = fakeContext(args({ ensure: "running", enabled: true }));
    await model.methods.apply.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "applied");
    const cmds = await fake.commands();
    assertEquals(cmds.includes("systemctl enable 'nginx'"), true);
    assertEquals(cmds.includes("systemctl start 'nginx'"), true);
  });
});

Deno.test("systemd restart: an empty stderr still yields a descriptive error", async () => {
  await withFakeSsh([
    { match: "systemctl show", stdout: STOPPED },
    { match: "systemctl restart", exitCode: 5 },
  ], async () => {
    const ctx = fakeContext(args());
    await assertRejects(
      () => model.methods.restart.execute({}, ctx),
      Error,
      "systemctl restart failed with exit code 5",
    );
    assertEquals(
      ctx.writes[0].data.error,
      "systemctl restart failed with exit code 5",
    );
  });
});

Deno.test("systemd logs: lines must be a positive integer", () => {
  const schema = model.methods.logs.arguments;
  assertEquals(schema.safeParse({ lines: 10 }).success, true);
  assertEquals(schema.safeParse({ lines: 0 }).success, false);
  assertEquals(schema.safeParse({ lines: 1.5 }).success, false);
});

Deno.test("systemd: methods log entry and completion without leaking secrets", async () => {
  const unit = "[Service]\nEnvironment=TOKEN=unit-file-secret\n";
  await withFakeSsh([
    // The staged-install script also contains `cat `, so its rule comes first.
    { match: "set -e" },
    { match: "systemctl show", stdout: STOPPED },
    { match: "cat ", exitCode: 1 },
  ], async () => {
    const ctx = fakeContext(
      args({ unitFile: unit, become: true, becomePassword: SECRET }),
    );
    await model.methods.apply.execute({}, ctx);
    const infos = ctx.logs.filter((l) => l.level === "info");
    assertEquals(infos.length, 2);
    assertStringIncludes(infos[0].message, "{service}");
    assertEquals(infos[0].props?.service, "nginx");
    assertEquals(infos[1].props?.changes, ["create unit file"]);
    const text = logText(ctx.logs);
    assertEquals(text.includes(SECRET), false);
    assertEquals(text.includes("unit-file-secret"), false);
  });
});

Deno.test("systemd logs: a failure is logged at error level", async () => {
  await withFakeSsh([
    { match: "journalctl", exitCode: 1 },
  ], async () => {
    const ctx = fakeContext(args({ become: true, becomePassword: SECRET }));
    await assertRejects(() => model.methods.logs.execute({ lines: 10 }, ctx));
    const errors = ctx.logs.filter((l) => l.level === "error");
    assertEquals(errors.length, 1);
    assertEquals(errors[0].props?.service, "nginx");
    assertEquals(logText(ctx.logs).includes(SECRET), false);
  });
});

const FAILED = "LoadState=loaded\nActiveState=failed\nUnitFileState=enabled\n";
// What systemctl show reports, with exit 0, for a unit whose file is gone.
const NOT_FOUND = "LoadState=not-found\nActiveState=inactive\nUnitFileState=\n";

/** The systemctl and rm commands a run issued, in order. */
async function actions(fake: { commands(): Promise<string[]> }) {
  return (await fake.commands()).filter((c) =>
    /^(systemctl (stop|disable|daemon-reload|reset-failed)|rm -f)/.test(c)
  );
}

Deno.test("systemd apply: ensure absent stops, disables, removes the unit file and reloads", async () => {
  await withFakeSsh([
    { match: "systemctl show", stdout: RUNNING },
    { match: "readlink", stdout: "Y\n" },

    { match: "is-failed", exitCode: 1 },
  ], async (fake) => {
    const ctx = fakeContext(
      args({ service: "backup.timer", ensure: "absent" }),
    );
    await model.methods.apply.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "applied");
    assertEquals(ctx.writes[0].data.changes, [
      "stop service",
      "disable service",
      "remove unit file",
    ]);
    assertEquals(await actions(fake), [
      "systemctl disable 'backup.timer'",
      "systemctl stop 'backup.timer'",
      "rm -f '/etc/systemd/system/backup.timer'",
      "systemctl daemon-reload",
    ]);
  });
});

Deno.test("systemd apply: ensure absent on a unit already gone is compliant", async () => {
  await withFakeSsh([
    { match: "systemctl show", stdout: NOT_FOUND },
    { match: "readlink", stdout: "N\n" },

    { match: "is-failed", exitCode: 1 },
  ], async (fake) => {
    const ctx = fakeContext(args({ ensure: "absent" }));
    await model.methods.apply.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "compliant");
    assertEquals(ctx.writes[0].data.changes, []);
    assertEquals(ctx.writes[0].data.current, {
      loaded: false,
      active: "inactive",
      enabled: "unknown",
    });
    assertEquals(await actions(fake), []);
  });
});

Deno.test("systemd apply: ensure absent on a packaged unit stops and disables but keeps its file", async () => {
  await withFakeSsh([
    { match: "systemctl show", stdout: RUNNING },
    { match: "readlink", stdout: "N\n" },

    { match: "is-failed", exitCode: 1 },
  ], async (fake) => {
    const ctx = fakeContext(args({ ensure: "absent" }));
    await model.methods.apply.execute({}, ctx);
    assertEquals(ctx.writes[0].data.changes, [
      "stop service",
      "disable service",
    ]);
    assertEquals(await actions(fake), [
      "systemctl disable 'nginx'",
      "systemctl stop 'nginx'",
    ]);
  });
});

Deno.test("systemd apply: ensure absent clears a failed unit's state", async () => {
  await withFakeSsh([
    { match: "systemctl show", stdout: FAILED },
    { match: "readlink", stdout: "Y\n" },

    { match: "is-failed", exitCode: 0 },
  ], async (fake) => {
    const ctx = fakeContext(args({ ensure: "absent" }));
    await model.methods.apply.execute({}, ctx);
    assertEquals(ctx.writes[0].data.changes, [
      "disable service",
      "remove unit file",
      "reset failed state",
    ]);
    assertEquals(await actions(fake), [
      "systemctl disable 'nginx'",
      "rm -f '/etc/systemd/system/nginx.service'",
      "systemctl daemon-reload",
      "systemctl reset-failed 'nginx'",
    ]);
  });
});

Deno.test("systemd check: ensure absent reports the removal without acting", async () => {
  await withFakeSsh([
    { match: "systemctl show", stdout: RUNNING },
    { match: "readlink", stdout: "Y\n" },

    { match: "is-failed", exitCode: 1 },
  ], async (fake) => {
    const ctx = fakeContext(args({ ensure: "absent" }));
    await model.methods.check.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "non_compliant");
    assertEquals(ctx.writes[0].data.changes, [
      "stop service",
      "disable service",
      "remove unit file",
    ]);
    assertEquals(await actions(fake), []);
  });
});

Deno.test("systemd apply: a failed unit file removal is recorded and skips the reload", async () => {
  await withFakeSsh([
    { match: "systemctl show", stdout: NOT_FOUND },
    { match: "readlink", stdout: "Y\n" },

    { match: "is-failed", exitCode: 1 },
    { match: "rm -f", exitCode: 1 },
  ], async (fake) => {
    const ctx = fakeContext(args({ ensure: "absent" }));
    await assertRejects(
      () => model.methods.apply.execute({}, ctx),
      Error,
      "remove unit file",
    );
    assertEquals(ctx.writes.length, 1);
    assertEquals(ctx.writes[0].data.status, "failed");
    assertEquals(ctx.writes[0].data.changes, ["remove unit file"]);
    const cmds = await fake.commands();
    assertEquals(cmds.includes("systemctl daemon-reload"), false);
  });
});

Deno.test("systemd apply: a failed probe for the unit file is recorded as failed", async () => {
  await withFakeSsh([
    { match: "systemctl show", stdout: RUNNING },
    { match: "readlink", exitCode: 1, sudoFails: true },
  ], async (fake) => {
    const ctx = fakeContext(
      args({ ensure: "absent", become: true, becomePassword: SECRET }),
    );
    await assertRejects(() => model.methods.apply.execute({}, ctx));
    assertEquals(ctx.writes.length, 1);
    assertEquals(ctx.writes[0].data.status, "failed");
    assertEquals(await actions(fake), []);
  });
});

for (
  const [name, extra, message] of [
    ["enabled true", { enabled: true }, "enabled cannot be true"],
    ["unitFile", { unitFile: "[Unit]\n" }, "unitFile cannot be set"],
  ] as const
) {
  for (const method of ["check", "apply"] as const) {
    Deno.test(`systemd ${method}: ensure absent with ${name} is refused before connecting`, async () => {
      await withFakeSsh([], async (fake) => {
        const ctx = fakeContext(args({ ensure: "absent", ...extra }));
        await assertRejects(
          () => model.methods[method].execute({}, ctx),
          Error,
          message,
        );
        assertEquals(await fake.commands(), []);
        assertEquals(ctx.writes[0].data.status, "failed");
      });
    });
  }
}

Deno.test("systemd: ensure absent with enabled false is accepted", async () => {
  await withFakeSsh([
    { match: "systemctl show", stdout: NOT_FOUND },
    { match: "readlink", stdout: "N\n" },

    { match: "is-failed", exitCode: 1 },
  ], async () => {
    const ctx = fakeContext(args({ ensure: "absent", enabled: false }));
    await model.methods.apply.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "compliant");
  });
});

for (const active of ["activating", "reloading", "deactivating"]) {
  Deno.test(`systemd apply: ensure absent stops a unit that is ${active}`, async () => {
    await withFakeSsh([
      {
        match: "systemctl show",
        stdout:
          `LoadState=loaded\nActiveState=${active}\nUnitFileState=enabled\n`,
      },
      { match: "readlink", stdout: "Y\n" },

      { match: "is-failed", exitCode: 1 },
    ], async (fake) => {
      const ctx = fakeContext(args({ ensure: "absent" }));
      await model.methods.apply.execute({}, ctx);
      assertEquals(ctx.writes[0].data.changes, [
        "stop service",
        "disable service",
        "remove unit file",
      ]);
      assertEquals(
        (await actions(fake)).includes("systemctl stop 'nginx'"),
        true,
      );
    });
  });
}

Deno.test("systemd apply: ensure absent disables a linked unit", async () => {
  await withFakeSsh([
    {
      match: "systemctl show",
      stdout: "LoadState=loaded\nActiveState=inactive\nUnitFileState=linked\n",
    },
    { match: "readlink", stdout: "N\n" },

    { match: "is-failed", exitCode: 1 },
  ], async (fake) => {
    const ctx = fakeContext(args({ ensure: "absent" }));
    await model.methods.apply.execute({}, ctx);
    assertEquals(ctx.writes[0].data.changes, ["disable service"]);
    assertEquals(await actions(fake), ["systemctl disable 'nginx'"]);
  });
});

Deno.test("systemd apply: ensure absent removes a runtime enablement with --runtime", async () => {
  await withFakeSsh([
    {
      match: "systemctl show",
      stdout:
        "LoadState=loaded\nActiveState=inactive\nUnitFileState=enabled-runtime\n",
    },
    { match: "readlink", stdout: "N\n" },

    { match: "is-failed", exitCode: 1 },
  ], async (fake) => {
    const ctx = fakeContext(args({ ensure: "absent" }));
    await model.methods.apply.execute({}, ctx);
    assertEquals(ctx.writes[0].data.changes, ["disable service (runtime)"]);
    const cmds = await fake.commands();
    assertEquals(cmds.includes("systemctl disable --runtime 'nginx'"), true);
  });
});

Deno.test("systemd apply: ensure absent leaves a mask in place", async () => {
  await withFakeSsh([
    {
      match: "systemctl show",
      stdout: "LoadState=masked\nActiveState=inactive\nUnitFileState=masked\n",
    },
    { match: "readlink", stdout: "M\n" },

    { match: "is-failed", exitCode: 1 },
  ], async (fake) => {
    const ctx = fakeContext(args({ ensure: "absent" }));
    await model.methods.apply.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "compliant");
    assertEquals(await actions(fake), []);
  });
});

Deno.test("systemd: the unit file probe counts a dangling symlink and spares a mask", async () => {
  await withFakeSsh([
    { match: "systemctl show", stdout: NOT_FOUND },
  ], async (fake) => {
    const ctx = fakeContext(args({ ensure: "absent" }));
    await model.methods.check.execute({}, ctx);
    const probe = (await fake.commands()).find((c) => c.includes("readlink"));
    assertStringIncludes(probe!, "= /dev/null ]; then echo M");
    assertStringIncludes(
      probe!,
      "|| [ -L '/etc/systemd/system/nginx.service' ]",
    );
  });
});

Deno.test("systemd schema: refuses unit names that could leave /etc/systemd/system", () => {
  const parse = (service: string) =>
    model.globalArguments.safeParse({ nodeHost: "web-1", service }).success;
  for (const ok of ["nginx", "backup.timer", "getty@tty1.service", "a-b_c:d"]) {
    assertEquals(parse(ok), true, ok);
  }
  for (
    const bad of [
      "../../etc/passwd",
      "a/b",
      "..x",
      ".hidden",
      "-x",
      "",
      "a b",
      "x;id",
    ]
  ) {
    assertEquals(parse(bad), false, bad);
  }
});

Deno.test("systemd apply: an empty systemctl show fails instead of reading as inactive", async () => {
  await withFakeSsh([
    { match: "systemctl show", stdout: "" },
    { match: "readlink", stdout: "Y\n" },

    { match: "is-failed", exitCode: 1 },
  ], async (fake) => {
    const ctx = fakeContext(args({ ensure: "absent" }));
    await assertRejects(
      () => model.methods.apply.execute({}, ctx),
      Error,
      "no ActiveState",
    );
    assertEquals(ctx.writes[0].data.status, "failed");
    assertEquals(await actions(fake), []);
  });
});

Deno.test("systemd apply: a failed systemctl show fails before anything is removed", async () => {
  await withFakeSsh([
    { match: "systemctl show", exitCode: 1, sudoFails: true },
    { match: "readlink", stdout: "Y\n" },

    { match: "is-failed", exitCode: 1 },
  ], async (fake) => {
    const ctx = fakeContext(
      args({ ensure: "absent", become: true, becomePassword: SECRET }),
    );
    await assertRejects(() => model.methods.apply.execute({}, ctx));
    assertEquals(ctx.writes[0].data.status, "failed");
    assertEquals(await actions(fake), []);
  });
});

Deno.test("systemd apply: ensure absent does not disable an indirect unit's Also= units", async () => {
  await withFakeSsh([
    {
      match: "systemctl show",
      stdout:
        "LoadState=loaded\nActiveState=inactive\nUnitFileState=indirect\n",
    },
    { match: "readlink", stdout: "Y\n" },

    { match: "is-failed", exitCode: 1 },
  ], async (fake) => {
    const ctx = fakeContext(args({ ensure: "absent" }));
    await model.methods.apply.execute({}, ctx);
    assertEquals(ctx.writes[0].data.changes, ["remove unit file"]);
    assertEquals(await actions(fake), [
      "rm -f '/etc/systemd/system/nginx.service'",
      "systemctl daemon-reload",
    ]);
  });
});

for (const step of ["stop", "disable"] as const) {
  Deno.test(`systemd apply: a failed ${step} keeps the unit file`, async () => {
    await withFakeSsh([
      { match: "systemctl show", stdout: RUNNING },
      { match: "readlink", stdout: "Y\n" },
      { match: `systemctl ${step} `, exitCode: 1 },
    ], async (fake) => {
      const ctx = fakeContext(args({ ensure: "absent" }));
      await assertRejects(
        () => model.methods.apply.execute({}, ctx),
        Error,
        `${step}:`,
      );
      assertEquals(ctx.writes[0].data.status, "failed");
      const cmds = await fake.commands();
      assertEquals(cmds.some((c) => c.startsWith("rm -f")), false);
      assertEquals(cmds.includes("systemctl daemon-reload"), false);
      assertEquals(cmds.some((c) => c.includes("reset-failed")), false);
    });
  });
}

Deno.test("systemd apply: a unit that fails on stop has its failed state cleared", async () => {
  await withFakeSsh([
    { match: "systemctl show", stdout: RUNNING },
    { match: "readlink", stdout: "Y\n" },
    // Exits non-zero on SIGTERM, so it is failed only after the stop.
    { match: "is-failed", exitCode: 0 },
  ], async (fake) => {
    const ctx = fakeContext(args({ ensure: "absent" }));
    await model.methods.apply.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "applied");
    assertEquals(ctx.writes[0].data.changes, [
      "stop service",
      "disable service",
      "remove unit file",
      "reset failed state",
    ]);
    assertEquals(await actions(fake), [
      "systemctl disable 'nginx'",
      "systemctl stop 'nginx'",
      "rm -f '/etc/systemd/system/nginx.service'",
      "systemctl daemon-reload",
      "systemctl reset-failed 'nginx'",
    ]);
  });
});

Deno.test("systemd apply: a failed read afterwards keeps the record of what was done", async () => {
  await withFakeSsh([
    { match: "systemctl show", stdout: RUNNING, once: true },
    { match: "systemctl show", stdout: "" },
    { match: "readlink", stdout: "Y\n" },
    { match: "is-failed", exitCode: 1 },
  ], async (fake) => {
    const ctx = fakeContext(args({ ensure: "absent" }));
    await assertRejects(
      () => model.methods.apply.execute({}, ctx),
      Error,
      "reading state afterwards",
    );
    assertEquals(ctx.writes.length, 1);
    assertEquals(ctx.writes[0].data.status, "failed");
    assertEquals(ctx.writes[0].data.changes, [
      "stop service",
      "disable service",
      "remove unit file",
    ]);
    assertEquals((await actions(fake)).length, 4);
  });
});

Deno.test("systemd restart: a failed read afterwards keeps the restart in the record", async () => {
  await withFakeSsh([
    { match: "systemctl show", stdout: "" },
  ], async () => {
    const ctx = fakeContext(args());
    await assertRejects(
      () => model.methods.restart.execute({}, ctx),
      Error,
      "reading state afterwards",
    );
    assertEquals(ctx.writes.length, 1);
    assertEquals(ctx.writes[0].data.status, "failed");
    assertEquals(ctx.writes[0].data.changes, ["restart service"]);
  });
});

// ---- swamp-club #4773: a start or enable systemctl accepted must take effect

const UP =
  "ActiveState=active\nSubState=running\nResult=success\nNRestarts=0\n";

/** The settle read: the unit just after the job, then after the wait. */
function settled(first: string, last: string): FakeRule {
  return {
    match: "__swamp_settled__",
    stdout: `${first}__swamp_settled__\n${last}`,
  };
}

async function applyStart(
  settle: FakeRule,
  overrides: Record<string, unknown> = {},
) {
  let data: Record<string, unknown> = {};
  let error: unknown = null;
  await withFakeSsh([
    settle,
    { match: "systemctl show", stdout: STOPPED, once: true },
    { match: "systemctl show", stdout: RUNNING },
  ], async () => {
    const ctx = fakeContext(args({ ensure: "running", ...overrides }));
    try {
      await model.methods.apply.execute({}, ctx);
    } catch (err) {
      error = err;
    }
    data = ctx.writes[0].data as Record<string, unknown>;
  });
  return { data, error };
}

Deno.test("systemd apply: a unit that fails right after start fails the step", async () => {
  const failed =
    "ActiveState=failed\nSubState=failed\nResult=exit-code\nNRestarts=0\n";
  const { data, error } = await applyStart(settled(UP, failed));
  assert(error instanceof Error);
  assertEquals(data.status, "failed");
  assertStringIncludes(
    String(data.error),
    "nginx did not stay running after systemctl start succeeded: it failed, its last result was exit-code (ActiveState=failed SubState=failed Result=exit-code NRestarts=0)",
  );
});

Deno.test("systemd apply: a unit restarting in a loop fails the step", async () => {
  const looping =
    "ActiveState=activating\nSubState=auto-restart\nResult=exit-code\nNRestarts=3\n";
  const { data } = await applyStart(settled(UP, looping));
  assertEquals(data.status, "failed");
  assertStringIncludes(String(data.error), "SubState=auto-restart");
});

Deno.test("systemd apply: a restart count that rose fails the step", async () => {
  const before = UP.replace("NRestarts=0", "NRestarts=2");
  const after = UP.replace("NRestarts=0", "NRestarts=3");
  const { data } = await applyStart(settled(before, after));
  assertEquals(data.status, "failed");
  assertStringIncludes(String(data.error), "systemd restarted it 1 time(s)");
});

Deno.test("systemd apply: a unit that settles running, or a oneshot that succeeded, is applied", async () => {
  const activating =
    "ActiveState=activating\nSubState=start\nResult=success\nNRestarts=0\n";
  assertEquals(
    (await applyStart(settled(activating, UP))).data.status,
    "applied",
  );
  const oneshot =
    "ActiveState=inactive\nSubState=dead\nResult=success\nNRestarts=0\n";
  assertEquals((await applyStart(settled(UP, oneshot))).data.status, "applied");
});

Deno.test("systemd apply: the settle runs on the host and waits there while activating", async () => {
  await withFakeSsh([
    settled(UP, UP),
    { match: "systemctl show", stdout: STOPPED, once: true },
    { match: "systemctl show", stdout: RUNNING },
  ], async (fake) => {
    await model.methods.apply.execute(
      {},
      fakeContext(args({ ensure: "running" })),
    );
    const cmds = await fake.commands();
    // One remote command holds the whole wait: the first read, the settle,
    // the poll while activating and the last read, in that order. Nothing
    // else runs between the start and it, so no wait happens locally.
    const settles = cmds.filter((c) => c.includes("__swamp_settled__"));
    assertEquals(settles.length, 1, cmds.join("\n"));
    const settle = settles[0];
    const order = [
      "systemctl show",
      "echo __swamp_settled__",
      "sleep 3",
      "activating|reloading",
      "sleep 1",
    ].map((part) => settle.indexOf(part));
    assert(
      order.every((i, k) => i >= 0 && (k === 0 || i > order[k - 1])),
      settle,
    );
    assert(settle.lastIndexOf("systemctl show") > order[4], settle);
    const start = cmds.findIndex((c) => c.includes("systemctl start"));
    assertEquals(cmds[start + 1], settle);
  });
});

Deno.test("systemd apply: an enable that leaves the unit static fails the step", async () => {
  const STATIC = RUNNING.replace(/UnitFileState=\w+/, "UnitFileState=static");
  await withFakeSsh([
    { match: "systemctl show", stdout: STATIC },
  ], async () => {
    const ctx = fakeContext(args({ enabled: true }));
    await assertRejects(() => model.methods.apply.execute({}, ctx));
    assertEquals(ctx.writes[0].data.status, "failed");
    assertStringIncludes(
      String(ctx.writes[0].data.error),
      "nginx is static, it has no [Install] section",
    );
  });
});

Deno.test("systemd restart: a unit that fails right after restart fails the step", async () => {
  const failed =
    "ActiveState=failed\nSubState=failed\nResult=exit-code\nNRestarts=0\n";
  await withFakeSsh([
    settled(UP, failed),
    { match: "systemctl show", stdout: RUNNING },
  ], async () => {
    const ctx = fakeContext(args());
    await assertRejects(() => model.methods.restart.execute({}, ctx));
    assertEquals(ctx.writes[0].data.status, "failed");
    assertStringIncludes(
      String(ctx.writes[0].data.error),
      "did not stay running after systemctl restart succeeded",
    );
  });
  await withFakeSsh([
    settled(UP, UP),
    { match: "systemctl show", stdout: RUNNING },
  ], async () => {
    const ctx = fakeContext(args());
    await model.methods.restart.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "applied");
  });
});

Deno.test("systemd apply: an enable that leaves the unit generated or indirect is applied", async () => {
  for (const state of ["generated", "indirect"]) {
    const after = RUNNING.replace(
      /UnitFileState=\w+/,
      `UnitFileState=${state}`,
    );
    await withFakeSsh([
      {
        match: "systemctl show",
        stdout: STOPPED.replace("inactive", "active"),
        once: true,
      },
      { match: "systemctl show", stdout: after },
    ], async (fake) => {
      const ctx = fakeContext(args({ enabled: true }));
      await model.methods.apply.execute({}, ctx);
      assertEquals(ctx.writes[0].data.status, "applied", state);
      assert((await fake.commands()).includes("systemctl enable 'nginx'"));
    });
  }
});
