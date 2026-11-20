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
import { model } from "./apt_repository.ts";
import { fakeContext, type FakeRule, withFakeSsh } from "./_lib/fake_ssh.ts";

const SOURCES = "/etc/apt/sources.list.d/docker.sources";
const KEY = "/usr/share/keyrings/docker.gpg";

function args(overrides: Record<string, unknown> = {}) {
  return model.globalArguments.parse({
    nodeHost: "web-1",
    name: "docker",
    uris: ["https://download.docker.com/linux/ubuntu"],
    suites: ["noble"],
    components: ["stable"],
    signedBy: KEY,
    gpgKeyUrl: "https://download.docker.com/linux/ubuntu/gpg",
    ...overrides,
  });
}

// The repo file is missing; the key is missing.
const MISSING: FakeRule[] = [{ match: "cat '/etc/apt", exitCode: 1 }];

async function expectFailure(
  rules: FakeRule[],
  overrides: Record<string, unknown>,
  message: string,
) {
  await withFakeSsh(rules, async (fake) => {
    const ctx = fakeContext(args(overrides));
    await assertRejects(
      () => model.methods.apply.execute({}, ctx),
      Error,
      message,
    );
    assertEquals(ctx.writes.length, 1);
    assertEquals(ctx.writes[0].data.status, "failed");
    assertEquals(await fake.uploads(), new Map());
  });
}

Deno.test("apt_repository apply: key is downloaded, dearmored and repo written", async () => {
  await withFakeSsh(MISSING, async (fake) => {
    const ctx = fakeContext(args());
    await model.methods.apply.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "applied");
    const cmds = await fake.commands();
    assertEquals(
      cmds.includes("(umask 022 && mkdir -p '/usr/share/keyrings')"),
      true,
    );
    assertEquals(cmds.some((c) => c.startsWith("gpg --dearmor")), true);
    assertEquals(cmds.some((c) => c.startsWith("cp ")), false);
    assertEquals(
      cmds.some((c) => c.startsWith("rm -f '/tmp/.swamp-gpgkey-")),
      true,
    );
    assertEquals([...(await fake.uploads()).keys()], [SOURCES]);
  });
});

Deno.test("apt_repository apply: a binary key is copied when dearmor fails", async () => {
  await withFakeSsh([
    ...MISSING,
    { match: "gpg --dearmor", exitCode: 2 },
  ], async (fake) => {
    const ctx = fakeContext(args());
    await model.methods.apply.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "applied");
    assertEquals(
      (await fake.commands()).some((c) =>
        c.startsWith("cp '/tmp/.swamp-gpgkey-") && c.endsWith(` '${KEY}'`)
      ),
      true,
    );
  });
});

Deno.test("apt_repository apply: a failed mkdir records failed", async () => {
  await expectFailure(
    [...MISSING, { match: "mkdir -p", exitCode: 1 }],
    {},
    "mkdir failed with exit code 1",
  );
});

Deno.test("apt_repository apply: a failed key download records failed", async () => {
  await withFakeSsh([
    ...MISSING,
    { match: "curl -fsSL", exitCode: 22, stdout: "404\n" },
  ], async (fake) => {
    const ctx = fakeContext(args());
    await assertRejects(
      () => model.methods.apply.execute({}, ctx),
      Error,
      "GPG key download failed with exit code 22",
    );
    assertEquals(ctx.writes.length, 1);
    assertEquals(ctx.writes[0].data.status, "failed");
    const cmds = await fake.commands();
    assertEquals(cmds.some((c) => c.startsWith("gpg --dearmor")), false);
    assertEquals(
      cmds.some((c) => c.startsWith("rm -f '/tmp/.swamp-gpgkey-")),
      true,
    );
    assertEquals(await fake.uploads(), new Map());
  });
});

Deno.test("apt_repository apply: failed dearmor and failed copy records failed", async () => {
  await expectFailure(
    [
      ...MISSING,
      { match: "gpg --dearmor", exitCode: 2 },
      { match: "cp '/tmp/", exitCode: 1 },
    ],
    {},
    "GPG key install failed with exit code 1",
  );
});

// Absent: the repo file and key both exist.
const PRESENT: FakeRule[] = [
  { match: "cat '/etc/apt", stdout: "Types: deb\n" },
  { match: "test -f", stdout: "Y\n" },
];

Deno.test("apt_repository apply: a failed repo file removal records failed", async () => {
  await expectFailure(
    [{ match: `rm -f '${SOURCES}'`, exitCode: 1 }, ...PRESENT],
    { ensure: "absent" },
    "rm repository file failed with exit code 1",
  );
});

Deno.test("apt_repository apply: a failed key removal records failed", async () => {
  await expectFailure(
    [{ match: `rm -f '${KEY}'`, exitCode: 1 }, ...PRESENT],
    { ensure: "absent" },
    "rm GPG key failed with exit code 1",
  );
});

const SECRET = "s3cret-sudo-pw";

/** Every log line, flattened, so a test can assert a secret never appears. */
function logText(logs: { message: string; props?: unknown }[]): string {
  return logs.map((l) => `${l.message} ${JSON.stringify(l.props)}`).join("\n");
}

const DESIRED = "Types: deb\n" +
  "URIs: https://download.docker.com/linux/ubuntu\n" +
  "Suites: noble\n" +
  "Components: stable\n" +
  `Signed-By: ${KEY}\n`;

Deno.test("apt_repository check: matching repo file and key are compliant", async () => {
  await withFakeSsh([
    { match: "cat '/etc/apt", stdout: DESIRED },
    { match: "test -f", stdout: "Y\n" },
  ], async (fake) => {
    const ctx = fakeContext(args());
    await model.methods.check.execute({}, ctx);
    assertEquals(ctx.writes.length, 1);
    assertEquals(ctx.writes[0].name, "web-1");
    assertEquals(ctx.writes[0].data.status, "compliant");
    assertEquals(ctx.writes[0].data.changes, []);
    assertEquals(await fake.uploads(), new Map());
  });
});

Deno.test("apt_repository check: missing file and key are reported, nothing changed", async () => {
  await withFakeSsh(MISSING, async (fake) => {
    const ctx = fakeContext(args());
    await model.methods.check.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "non_compliant");
    assertEquals(ctx.writes[0].data.changes, [
      "download GPG key",
      "create repository file",
    ]);
    assertEquals(await fake.uploads(), new Map());
    for (const cmd of await fake.commands()) {
      assertEquals(/curl|wget|gpg |rm |mkdir/.test(cmd), false, cmd);
    }
  });
});

// Under become, commands are re-quoted inside `sh -c`, so these rules match
// unquoted fragments; the staged-install script (`set -e`) succeeds.
const MISSING_BECOME: FakeRule[] = [
  { match: "set -e" },
  { match: "sources.list.d", exitCode: 1 },
];

Deno.test("apt_repository: methods log entry and completion without leaking the sudo password", async () => {
  await withFakeSsh(MISSING_BECOME, async () => {
    const ctx = fakeContext(args({ become: true, becomePassword: SECRET }));
    await model.methods.apply.execute({}, ctx);
    const infos = ctx.logs.filter((l) => l.level === "info");
    assertEquals(infos.length, 2);
    assertStringIncludes(infos[0].message, "{name}");
    assertEquals(infos[0].props?.name, "docker");
    assertEquals(infos[1].props?.changes, [
      "download GPG key",
      "create repository file",
    ]);
    assertEquals(logText(ctx.logs).includes(SECRET), false);
  });
});

Deno.test("apt_repository: a failure is logged at error level", async () => {
  await withFakeSsh(
    [...MISSING, { match: "mkdir -p", exitCode: 1 }],
    async () => {
      const ctx = fakeContext(args({ become: true, becomePassword: SECRET }));
      await assertRejects(() => model.methods.apply.execute({}, ctx));
      const errors = ctx.logs.filter((l) => l.level === "error");
      assertEquals(errors.length, 1);
      assertEquals(errors[0].props?.host, "web-1");
      assertStringIncludes(String(errors[0].props?.error), "mkdir failed");
      assertEquals(logText(ctx.logs).includes(SECRET), false);
    },
  );
});

Deno.test("apt_repository: a name that is not a plain file name is refused", () => {
  for (const name of ["../../etc/cron.d/x", "a/b", ".hidden", "-x", ""]) {
    assertEquals(
      model.globalArguments.safeParse({ ...args(), name }).success,
      false,
      name,
    );
  }
  assertEquals(model.globalArguments.safeParse(args()).success, true);
});

// ---- swamp-club #4896: the key apt verifies with is readable by _apt

const CHMOD = `chmod 0644 '${KEY}'`;

Deno.test("apt_repository apply: a downloaded key is made world-readable whatever the umask", async () => {
  for (const dearmorExit of [0, 2]) {
    await withFakeSsh([
      ...MISSING,
      { match: "gpg --dearmor", exitCode: dearmorExit },
    ], async (fake) => {
      await model.methods.apply.execute({}, fakeContext(args()));
      const cmds = await fake.commands();
      const install = cmds.findIndex((c) =>
        dearmorExit === 0 ? c.startsWith("gpg --dearmor") : c.startsWith("cp ")
      );
      const chmod = cmds.indexOf(CHMOD);
      assertEquals(chmod > install && install >= 0, true, cmds.join("\n"));
      // A key directory that has to be created is one _apt can enter.
      assertEquals(
        cmds.includes("(umask 022 && mkdir -p '/usr/share/keyrings')"),
        true,
      );
    });
  }
});

Deno.test("apt_repository: a key apt cannot read is reported and repaired without downloading", async () => {
  const rules: FakeRule[] = [
    { match: "cat '/etc/apt", stdout: DESIRED },
    { match: "test -f", stdout: "640\n" },
  ];
  await withFakeSsh(rules, async (fake) => {
    const ctx = fakeContext(args());
    await model.methods.check.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "non_compliant");
    assertEquals(ctx.writes[0].data.changes, ["fix GPG key permissions"]);
    const current = ctx.writes[0].data.current as Record<string, unknown>;
    assertEquals(current.gpgKeyMode, "640");
    assertEquals((await fake.commands()).includes(CHMOD), false);
  });
  await withFakeSsh(rules, async (fake) => {
    const ctx = fakeContext(args());
    await model.methods.apply.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "applied");
    const cmds = await fake.commands();
    assertEquals(cmds.includes(CHMOD), true, cmds.join("\n"));
    assertEquals(cmds.some((c) => /curl|wget|gpg --dearmor/.test(c)), false);
  });
});

Deno.test("apt_repository: a readable key, a signedBy-only key and an unreadable mode change nothing", async () => {
  for (
    const [stdout, overrides] of [
      ["644\n", {}],
      ["600\n", { gpgKeyUrl: undefined }],
      ["?\n", {}],
    ] as const
  ) {
    await withFakeSsh([
      { match: "cat '/etc/apt", stdout: DESIRED },
      { match: "test -f", stdout },
    ], async (fake) => {
      const ctx = fakeContext(args(overrides));
      await model.methods.apply.execute({}, ctx);
      assertEquals(ctx.writes[0].data.status, "compliant", stdout);
      assertEquals(
        (await fake.commands()).some((c) => c.startsWith("chmod")),
        false,
      );
    });
  }
});

Deno.test("apt_repository: a key directory apt cannot enter is reported and repaired", async () => {
  const rules: FakeRule[] = [
    { match: "cat '/etc/apt", stdout: DESIRED },
    { match: "test -f", stdout: "644\n750\n" },
  ];
  await withFakeSsh(rules, async (fake) => {
    const ctx = fakeContext(args());
    await model.methods.check.execute({}, ctx);
    assertEquals(ctx.writes[0].data.changes, [
      "fix GPG key directory permissions",
    ]);
    const current = ctx.writes[0].data.current as Record<string, unknown>;
    assertEquals(current.gpgKeyDirMode, "750");
    // Modes are read through symlinks, as apt opens the key.
    const read = (await fake.commands()).find((c) => c.includes("test -f"))!;
    assertStringIncludes(read, `stat -L -c %a '${KEY}'`);
    assertStringIncludes(read, "stat -L -c %a '/usr/share/keyrings'");
  });
  await withFakeSsh(rules, async (fake) => {
    await model.methods.apply.execute({}, fakeContext(args()));
    const cmds = await fake.commands();
    assertEquals(cmds.includes("chmod o+x '/usr/share/keyrings'"), true);
    assertEquals(cmds.some((c) => /curl|wget|gpg --dearmor/.test(c)), false);
  });
});

Deno.test("apt_repository: an unknown directory mode or a signedBy-only key leaves the directory alone", async () => {
  for (
    const [stdout, overrides] of [
      ["644\n?\n", {}],
      ["644\n750\n", { gpgKeyUrl: undefined }],
    ] as const
  ) {
    await withFakeSsh([
      { match: "cat '/etc/apt", stdout: DESIRED },
      { match: "test -f", stdout },
    ], async (fake) => {
      const ctx = fakeContext(args(overrides));
      await model.methods.apply.execute({}, ctx);
      assertEquals(ctx.writes[0].data.status, "compliant", stdout);
      assertEquals(
        (await fake.commands()).some((c) => c.startsWith("chmod")),
        false,
      );
    });
  }
});

// ---- swamp-club #4950: a directory above the key's own that apt cannot enter

Deno.test("apt_repository: a key under a directory apt cannot enter is reported and refused", async () => {
  const ROOT_KEY = "/root/keys/docker.gpg";
  const rules: FakeRule[] = [
    { match: "cat '/etc/apt", stdout: DESIRED.replace(KEY, ROOT_KEY) },
    { match: "test -f", stdout: "644\n755\n700 /root\n" },
  ];
  await withFakeSsh(rules, async (fake) => {
    const ctx = fakeContext(args({ signedBy: ROOT_KEY }));
    await model.methods.check.execute({}, ctx);
    assertEquals(ctx.writes[0].data.status, "non_compliant");
    assertEquals(ctx.writes[0].data.changes, [
      "apt cannot reach the GPG key: /root (mode 700) is closed to other users",
    ]);
    const current = ctx.writes[0].data.current as Record<string, unknown>;
    assertEquals(current.gpgKeyPathBlockedBy, "/root (mode 700)");
    const probe = (await fake.commands()).find((c) => c.includes("test -f"))!;
    // Walked from the path as written, its resolved form and the key's.
    assertStringIncludes(probe, "r=$(readlink -f '/root/keys'");
    assertStringIncludes(probe, "k=$(readlink -f '/root/keys/docker.gpg'");
    assertStringIncludes(probe, `for d in '/root/keys' "$r" "$k"`);
    assertStringIncludes(probe, "while d=$(dirname");
  });
  await withFakeSsh(rules, async (fake) => {
    const ctx = fakeContext(args({ signedBy: ROOT_KEY }));
    await assertRejects(
      () => model.methods.apply.execute({}, ctx),
      Error,
      "apt cannot reach /root/keys/docker.gpg: /root (mode 700) is closed",
    );
    const cmds = await fake.commands();
    assertEquals(
      cmds.some((c) => /chmod|curl|wget|gpg --dearmor|mkdir/.test(c)),
      false,
      cmds.join("\n"),
    );
    assertEquals(await fake.uploads(), new Map());
  });
});

Deno.test("apt_repository: open or unreadable ancestors, and a signedBy-only key, are not refused", async () => {
  for (
    const [stdout, overrides] of [
      ["644\n755\n755 /usr/share\n755 /usr\n", {}],
      ["644\n755\n? /usr/share\n", {}],
    ] as const
  ) {
    await withFakeSsh([
      { match: "cat '/etc/apt", stdout: DESIRED },
      { match: "test -f", stdout },
    ], async () => {
      const ctx = fakeContext(args(overrides));
      await model.methods.apply.execute({}, ctx);
      assertEquals(ctx.writes[0].data.status, "compliant", stdout);
    });
  }
  // Without gpgKeyUrl the directories above are not even read.
  await withFakeSsh([
    { match: "cat '/etc/apt", stdout: DESIRED },
    { match: "test -f", stdout: "644\n755\n" },
  ], async (fake) => {
    await model.methods.check.execute(
      {},
      fakeContext(args({ gpgKeyUrl: undefined })),
    );
    const probe = (await fake.commands()).find((c) => c.includes("test -f"))!;
    assertEquals(probe.includes("dirname"), false);
  });
});
