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
import { model } from "./apt.ts";
import { fakeContext, withFakeSsh } from "./_lib/fake_ssh.ts";

function args(overrides: Record<string, unknown> = {}) {
  return model.globalArguments.parse({
    nodeHost: "web-1",
    packages: ["nginx"],
    ...overrides,
  });
}

Deno.test("apt apply: failed install keeps the detailed failed record", async () => {
  await withFakeSsh([
    { match: "dpkg-query", exitCode: 1 },
    {
      match: "apt-get install",
      stdout: "E: Unable to locate nginx\n",
      exitCode: 100,
    },
  ], async () => {
    const ctx = fakeContext(args());
    await assertRejects(
      () => model.methods.apply.execute({}, ctx),
      Error,
      "apt-get install failed with exit code 100",
    );
    assertEquals(ctx.writes.length, 1);
    const data = ctx.writes[0].data;
    assertEquals(data.status, "failed");
    assertEquals(data.changes, ["install nginx"]);
    assertEquals(data.stdout, "E: Unable to locate nginx\n");
    assertEquals(data.packages, [
      { name: "nginx", installed: false, version: null },
    ]);
  });
});

Deno.test("apt refresh: failed update keeps its stdout in the failed record", async () => {
  await withFakeSsh([
    { match: "apt-get update", stdout: "W: mirror down\n", exitCode: 100 },
  ], async () => {
    const ctx = fakeContext(args());
    await assertRejects(() => model.methods.refresh.execute({}, ctx));
    assertEquals(ctx.writes.length, 1);
    assertEquals(ctx.writes[0].data.status, "failed");
    assertEquals(ctx.writes[0].data.stdout, "W: mirror down\n");
  });
});

const SECRET = "s3cret-sudo-pw";

/** Every log line, flattened, so a test can assert a secret never appears. */
function logText(logs: { message: string; props?: unknown }[]): string {
  return logs.map((l) => `${l.message} ${JSON.stringify(l.props)}`).join("\n");
}

Deno.test("apt check: installed packages are compliant", async () => {
  await withFakeSsh([
    {
      match: "${Status}",
      stdout: "install ok installed 1.24.0-1\n",
    },
  ], async (fake) => {
    const ctx = fakeContext(args());
    await model.methods.check.execute({}, ctx);
    assertEquals(ctx.writes.length, 1);
    assertEquals(ctx.writes[0].name, "web-1");
    assertEquals(ctx.writes[0].data.status, "compliant");
    assertEquals(ctx.writes[0].data.changes, []);
    assertEquals(ctx.writes[0].data.error, null);
    assertEquals(
      (ctx.writes[0].data.packages as { installed: boolean }[])[0].installed,
      true,
    );
    for (const cmd of await fake.commands()) {
      assertEquals(
        / install | remove | uninstall |-S |-R /.test(cmd),
        false,
        cmd,
      );
    }
  });
});

Deno.test("apt apply: ensure absent removes an installed package", async () => {
  await withFakeSsh([
    {
      match: "${Status}",
      stdout: "install ok installed 1.24.0-1\n",
    },
  ], async (fake) => {
    const ctx = fakeContext(args({ ensure: "absent" }));
    await model.methods.apply.execute({}, ctx);
    const last = ctx.writes[ctx.writes.length - 1];
    assertEquals(last.data.status, "applied");
    assertEquals(last.data.changes, ["remove nginx"]);
    assertEquals(
      (await fake.commands()).some((c) =>
        c.includes("'nginx'") && /remove|uninstall|-R /.test(c)
      ),
      true,
    );
  });
});

Deno.test("apt list: records every installed package", async () => {
  await withFakeSsh([
    {
      match: "dpkg-query -W -f '${Package}",
      stdout: "nginx 1.24.0-1\ncurl 8.5.0-2\n",
    },
  ], async () => {
    const ctx = fakeContext(args());
    await model.methods.list.execute({}, ctx);
    assertEquals(ctx.writes.length, 1);
    assertEquals(ctx.writes[0].specName, "installed");
    assertEquals(ctx.writes[0].data.count, 2);
  });
});

Deno.test("apt check: an unexpected failure records failed and throws", async () => {
  await withFakeSsh([
    { match: "${Status}", exitCode: 1 },
  ], async () => {
    // A query that exits 1 reads as "not installed", so the unexpected failure
    // is injected at the first state write instead.
    const ctx = fakeContext(args());
    const realWrite = ctx.writeResource;
    let first = true;
    ctx.writeResource = (spec, name, data) => {
      if (first) {
        first = false;
        return Promise.reject(new Error("datastore unavailable"));
      }
      return realWrite(spec, name, data);
    };
    await assertRejects(
      () => model.methods.check.execute({}, ctx),
      Error,
      "datastore unavailable",
    );
    assertEquals(ctx.writes.length, 1);
    assertEquals(ctx.writes[0].data.status, "failed");
    assertEquals(ctx.writes[0].data.packages, null);
    assertEquals(ctx.writes[0].data.error, "datastore unavailable");
  });
});

Deno.test("apt: methods log entry and completion without leaking the sudo password", async () => {
  await withFakeSsh([
    {
      match: "${Status}",
      stdout: "install ok installed 1.24.0-1\n",
    },
  ], async () => {
    const ctx = fakeContext(args({ become: true, becomePassword: SECRET }));
    await model.methods.check.execute({}, ctx);
    const infos = ctx.logs.filter((l) => l.level === "info");
    assertEquals(infos.length, 2);
    assertStringIncludes(infos[0].message, "{host}");
    assertEquals(infos[0].props?.host, "web-1");
    assertEquals(infos[1].props?.status, "compliant");
    assertEquals(logText(ctx.logs).includes(SECRET), false);
  });
});

Deno.test("apt: a failure is logged at error level without leaking the sudo password", async () => {
  await withFakeSsh([
    { match: "apt-get update", stdout: "boom\n", exitCode: 1 },
  ], async () => {
    const ctx = fakeContext(args({ become: true, becomePassword: SECRET }));
    await assertRejects(() => model.methods.refresh.execute({}, ctx));
    const errors = ctx.logs.filter((l) => l.level === "error");
    assertEquals(errors.length, 1);
    assertEquals(errors[0].props?.host, "web-1");
    assertEquals(typeof errors[0].props?.error, "string");
    assertEquals(logText(ctx.logs).includes(SECRET), false);
  });
});

Deno.test("apt: a package name the package manager could read as an option is refused", () => {
  for (const name of ["-y", "--reinstall", "two words", ""]) {
    assertEquals(
      model.globalArguments.safeParse({ nodeHost: "web-1", packages: [name] })
        .success,
      false,
      name,
    );
  }
});

Deno.test("apt apply: updateCache updates the index before installing", async () => {
  await withFakeSsh([
    { match: "dpkg-query", exitCode: 1 },
  ], async (fake) => {
    const ctx = fakeContext(args({ updateCache: true }));
    await model.methods.apply.execute({}, ctx);
    const cmds = await fake.commands();
    const update = cmds.findIndex((c) => c.includes("apt-get update"));
    const install = cmds.findIndex((c) => c.includes("apt-get install"));
    assertEquals(update >= 0 && install > update, true, cmds.join("\n"));
    assertEquals(ctx.writes[0].data.status, "applied");
  });
});

Deno.test("apt apply: without updateCache the index is not updated", async () => {
  await withFakeSsh([
    { match: "dpkg-query", exitCode: 1 },
  ], async (fake) => {
    const ctx = fakeContext(args());
    await model.methods.apply.execute({}, ctx);
    const cmds = await fake.commands();
    assertEquals(cmds.some((c) => c.includes("apt-get update")), false);
    assertEquals(cmds.some((c) => c.includes("apt-get install")), true);
  });
});

Deno.test("apt apply: updateCache does nothing when nothing needs installing", async () => {
  await withFakeSsh([
    { match: "dpkg-query", stdout: "install ok installed 1.24.0" },
  ], async (fake) => {
    const ctx = fakeContext(args({ updateCache: true }));
    await model.methods.apply.execute({}, ctx);
    const cmds = await fake.commands();
    assertEquals(cmds.some((c) => c.includes("apt-get update")), false);
    assertEquals(ctx.writes[0].data.status, "compliant");
  });
});

Deno.test("apt apply: updateCache does not update when only removing", async () => {
  await withFakeSsh([
    { match: "dpkg-query", stdout: "install ok installed 1.24.0" },
  ], async (fake) => {
    const ctx = fakeContext(args({ updateCache: true, ensure: "absent" }));
    await model.methods.apply.execute({}, ctx);
    const cmds = await fake.commands();
    assertEquals(cmds.some((c) => c.includes("apt-get update")), false);
    assertEquals(cmds.some((c) => c.includes("apt-get remove")), true);
  });
});

Deno.test("apt apply: a failed updateCache records failed and installs nothing", async () => {
  await withFakeSsh([
    { match: "dpkg-query", exitCode: 1 },
    { match: "apt-get update", stdout: "W: mirror down\n", exitCode: 100 },
  ], async (fake) => {
    const ctx = fakeContext(args({ updateCache: true }));
    await assertRejects(
      () => model.methods.apply.execute({}, ctx),
      Error,
      "apt-get update failed with exit code 100",
    );
    assertEquals(ctx.writes.length, 1);
    const data = ctx.writes[0].data;
    assertEquals(data.status, "failed");
    assertEquals(data.changes, ["install nginx"]);
    assertEquals(data.stdout, "W: mirror down\n");
    const cmds = await fake.commands();
    assertEquals(cmds.some((c) => c.includes("apt-get install")), false);
  });
});

Deno.test("apt check: updateCache never updates the index", async () => {
  await withFakeSsh([
    { match: "dpkg-query", exitCode: 1 },
  ], async (fake) => {
    const ctx = fakeContext(args({ updateCache: true }));
    await model.methods.check.execute({}, ctx);
    const cmds = await fake.commands();
    assertEquals(cmds.some((c) => c.includes("apt-get update")), false);
    assertEquals(ctx.writes[0].data.status, "non_compliant");
  });
});

// `dpkg-query -W -f '${db:Status-Abbrev} ...'`: a three-letter status with a
// trailing space, so a line holds two spaces before the package name.
const APT_BEFORE = [
  "ii  libc6:amd64 2.36-9",
  "ii  libc6:i386 2.36-9",
  "hi  held:amd64 1.0-1",
  "rc  oldpkg:amd64 0.9-1",
  "ii  curl 7.88-1",
].join("\n") + "\n";
const APT_AFTER = [
  "ii  libc6:amd64 2.36-9+deb12u1",
  "ii  libc6:i386 2.36-9",
  "hi  held:amd64 1.0-1",
  "rc  oldpkg:amd64 0.9-1",
  "ii  curl 7.88-1",
  "ii  newdep 3.0-1",
].join("\n") + "\n";

Deno.test("apt upgrade: records the packages it changed, by architecture and installed state", async () => {
  await withFakeSsh([
    { match: "Status-Abbrev", stdout: APT_BEFORE, once: true },
    { match: "Status-Abbrev", stdout: APT_AFTER },
    { match: "apt-get upgrade", stdout: "Setting up libc6...\n" },
  ], async (fake) => {
    const ctx = fakeContext(args());
    await model.methods.upgrade.execute({}, ctx);
    assertEquals(ctx.writes.length, 1);
    const data = ctx.writes[0].data;
    assertEquals(data.status, "applied");
    assertEquals(data.changes, ["system upgraded"]);
    assertEquals(data.stdout, "Setting up libc6...\n");
    assertEquals(data.packageChanges, {
      upgraded: [{
        name: "libc6:amd64",
        from: "2.36-9",
        to: "2.36-9+deb12u1",
      }],
      installed: [{ name: "newdep", version: "3.0-1" }],
      removed: [],
    });
    const cmds = (await fake.commands()).filter((c) =>
      c.includes("dpkg-query") || c.includes("apt-get")
    );
    assertEquals(cmds.length, 3);
    assertStringIncludes(
      cmds[0],
      "${db:Status-Abbrev} ${binary:Package} ${Version}",
    );
    assertStringIncludes(cmds[1], "apt-get upgrade -y");
    assertStringIncludes(cmds[2], "Status-Abbrev");
  });
});

Deno.test("apt upgrade: removed-with-config counts as removed, and a held package as installed", async () => {
  await withFakeSsh([
    {
      match: "Status-Abbrev",
      stdout: "ii  a:amd64 1\nii  b:amd64 1\n",
      once: true,
    },
    {
      match: "Status-Abbrev",
      stdout: "ii  a:amd64 1\nrc  b:amd64 1\nhi  c:amd64 2\n",
    },
  ], async () => {
    const ctx = fakeContext(args());
    await model.methods.upgrade.execute({}, ctx);
    assertEquals(ctx.writes[0].data.packageChanges, {
      upgraded: [],
      installed: [{ name: "c:amd64", version: "2" }],
      removed: [{ name: "b:amd64", version: "1" }],
    });
  });
});

Deno.test("apt upgrade: an upgrade that changes nothing records empty lists", async () => {
  await withFakeSsh([
    { match: "Status-Abbrev", stdout: APT_BEFORE },
  ], async () => {
    const ctx = fakeContext(args());
    await model.methods.upgrade.execute({}, ctx);
    assertEquals(ctx.writes[0].data.packageChanges, {
      upgraded: [],
      installed: [],
      removed: [],
    });
  });
});

Deno.test("apt upgrade: a failed listing records null and the upgrade still runs", async () => {
  await withFakeSsh([
    { match: "Status-Abbrev", exitCode: 1, once: true },
    { match: "Status-Abbrev", stdout: APT_AFTER },
  ], async (fake) => {
    const ctx = fakeContext(args());
    await model.methods.upgrade.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "applied");
    assertEquals(ctx.writes[0].data.packageChanges, null);
    assertEquals(
      (await fake.commands()).some((c) => c.includes("apt-get upgrade")),
      true,
    );
    assertEquals(
      ctx.logs.some((l) => l.level === "warn" && l.props?.when === "before"),
      true,
    );
  });
});

Deno.test("apt upgrade: a failed upgrade records what it changed before failing", async () => {
  await withFakeSsh([
    { match: "Status-Abbrev", stdout: APT_BEFORE, once: true },
    { match: "Status-Abbrev", stdout: APT_AFTER },
    {
      match: "apt-get upgrade",
      stdout: "E: dpkg was interrupted\n",
      exitCode: 100,
    },
  ], async () => {
    const ctx = fakeContext(args());
    await assertRejects(
      () => model.methods.upgrade.execute({}, ctx),
      Error,
      "apt-get upgrade failed with exit code 100",
    );
    assertEquals(ctx.writes.length, 1);
    assertEquals(ctx.writes[0].data.status, "failed");
    assertEquals(
      (ctx.writes[0].data.packageChanges as { installed: unknown[] }).installed,
      [{ name: "newdep", version: "3.0-1" }],
    );
  });
});
