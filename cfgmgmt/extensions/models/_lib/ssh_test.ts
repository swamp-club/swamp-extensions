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
  assertMatch,
  assertRejects,
  assertStringIncludes,
} from "@std/assert";
import {
  closeAll,
  exec,
  execSudo,
  getConnection,
  hostKeyArgs,
  installStagedScript,
  prepareSocketDir,
  scpFile,
  shellEscape,
  socketBase,
  socketParentIsSafe,
  type SshConn,
  SUDO_OK,
  withIdentityArgs,
  writeFile,
  writeFileAs,
} from "./ssh.ts";
import { type Invocation, withFakeSsh } from "./fake_ssh.ts";
import { HOST_KEY_POLICY_ENV } from "./host_keys.ts";
import { startKeyAgent } from "./key_agent.ts";

Deno.test("shellEscape survives a real shell round trip", async () => {
  for (
    const s of ["plain", "it's", "a b", "$(id)", "`id`", "x\ny", "'\"'", ""]
  ) {
    const out = await new Deno.Command("sh", {
      args: ["-c", `printf %s ${shellEscape(s)}`],
      stdout: "piped",
    }).output();
    assertEquals(new TextDecoder().decode(out.stdout), s);
  }
});

const conn = () =>
  getConnection({ host: "web-1", username: "deploy", port: 2222 });

Deno.test("execSudo runs the command as-is without become", async () => {
  await withFakeSsh([], async (fake) => {
    await execSudo(await conn(), "uptime");
    assertEquals(await fake.commands(), ["uptime"]);
  });
});

Deno.test("execSudo wraps the command in sudo -n as becomeUser", async () => {
  await withFakeSsh([], async (fake) => {
    await execSudo(await conn(), "cat '/etc/x'", {
      become: true,
      becomeUser: "app",
    });
    const [cmd] = await fake.commands();
    assert(cmd.startsWith("sudo -n -u 'app' -- sh -c '"), cmd);
    assertStringIncludes(cmd, SUDO_OK);
    assertStringIncludes(cmd, `cat '\\''/etc/x'\\''`);
  });
});

Deno.test("execSudo sends becomePassword on stdin, never in argv", async () => {
  await withFakeSsh([], async (fake) => {
    await execSudo(await conn(), "id", {
      become: true,
      becomePassword: "hunter2",
    });
    const [cmd] = await fake.commands();
    assert(cmd.startsWith("sudo -S -p '' -u 'root' -- sh -c '"), cmd);
    assert(cmd.endsWith("; id'"), cmd);
    assert(!cmd.includes("hunter2"));
  });
});

Deno.test("execSudo reports the remote exit code and output", async () => {
  await withFakeSsh(
    [{ match: "false", stdout: "nope\n", exitCode: 3 }],
    async () => {
      const r = await execSudo(await conn(), "false");
      assertEquals(r.exitCode, 3);
      assertEquals(r.stdout, "nope\n");
    },
  );
});

Deno.test("writeFileAs without become stages then renames as the SSH user", async () => {
  await withFakeSsh([], async (fake) => {
    await writeFileAs(await conn(), "/home/deploy/a", "hello");
    assertEquals(await fake.uploads(), new Map([["/home/deploy/a", "hello"]]));
    const [mkdir, install] = await fake.commands();
    assert(mkdir.startsWith("mkdir -m 0700 '/tmp/.swamp-stage-"), mkdir);
    assert(!install.includes("sudo"), install);
    assertStringIncludes(install, "/tmp/.swamp-stage-");
    assertStringIncludes(install, "dest='/home/deploy/a'");
  });
});

Deno.test("writeFileAs with become stages in /tmp then sudo-moves", async () => {
  await withFakeSsh([], async (fake) => {
    await writeFileAs(await conn(), "/etc/motd", "hi", { become: true });
    assertEquals(await fake.uploads(), new Map([["/etc/motd", "hi"]]));
    const [, install] = await fake.commands();
    assertStringIncludes(install, "sudo -n -u 'root' -- sh -c");
    assertStringIncludes(install, "/tmp/.swamp-stage-");
    assertStringIncludes(install, "/etc/motd");
  });
});

Deno.test("writeFileAs removes the staged file when the move fails", async () => {
  await withFakeSsh(
    [{ match: "mv ", exitCode: 1, stdout: "" }],
    async (fake) => {
      let threw = false;
      try {
        await writeFileAs(await conn(), "/etc/motd", "hi", { become: true });
      } catch {
        threw = true;
      }
      assert(threw);
      const cmds = await fake.commands();
      assertEquals(cmds.length, 3);
      assert(cmds[2].startsWith("rm -rf '/tmp/.swamp-stage-"), cmds[2]);
    },
  );
});

// These run against a private base directory, never the real /tmp one a
// concurrent swamp run could be using.
Deno.test("socket directory is private to the current user", async () => {
  const base = await Deno.makeTempDir();
  try {
    const dir = await prepareSocketDir(base);
    const info = await Deno.lstat(dir);
    assert(info.isDirectory && !info.isSymlink);
    assertEquals((info.mode ?? 0) & 0o077, 0);
  } finally {
    await Deno.remove(base, { recursive: true });
  }
});

Deno.test("socket directory is refused when others can reach it", async () => {
  const base = await Deno.makeTempDir();
  try {
    const dir = await prepareSocketDir(base);
    await Deno.chmod(dir, 0o777);
    await assertRejects(() => prepareSocketDir(base), Error, "accessible");
  } finally {
    await Deno.remove(base, { recursive: true });
  }
});

Deno.test("socket directory is refused when it is a symlink", async () => {
  const base = await Deno.makeTempDir();
  try {
    const real = await prepareSocketDir(base);
    await Deno.rename(real, `${real}-elsewhere`);
    await Deno.symlink(`${real}-elsewhere`, real);
    await assertRejects(() => prepareSocketDir(base), Error, "not a directory");
  } finally {
    await Deno.remove(base, { recursive: true });
  }
});

Deno.test("connections with different identity files use separate sockets", async () => {
  await withFakeSsh([], async () => {
    const a = await getConnection({
      host: "web-9",
      username: "deploy",
      privateKeyPath: "/keys/a",
    });
    const b = await getConnection({
      host: "web-9",
      username: "deploy",
      privateKeyPath: "/keys/b",
    });
    assert(a.socketPath !== b.socketPath);
    assertEquals(b.identityFile, "/keys/b");
  });
});

Deno.test("an authentication failure fails at once instead of retrying", async () => {
  const dir = await Deno.makeTempDir();
  const originalPath = Deno.env.get("PATH");
  try {
    // A master that never comes up because the key is refused.
    await Deno.writeTextFile(
      `${dir}/ssh`,
      `#!/bin/sh
case " $* " in *" -O "*) exit 1 ;; esac
echo "deploy@web-8: Permission denied (publickey)." >&2
exit 255
`,
      { mode: 0o755 },
    );
    Deno.env.set("PATH", `${dir}:${originalPath ?? ""}`);
    const started = Date.now();
    await assertRejects(
      () => getConnection({ host: "web-8", username: "deploy" }),
      Error,
      "Permission denied",
    );
    assert(Date.now() - started < 5000, "retried a permanent failure");
  } finally {
    if (originalPath === undefined) Deno.env.delete("PATH");
    else Deno.env.set("PATH", originalPath);
    await Deno.remove(dir, { recursive: true });
  }
});

async function runInstall(staged: string, dest: string): Promise<number> {
  const user = new TextDecoder().decode(
    (await new Deno.Command("id", { args: ["-un"], stdout: "piped" }).output())
      .stdout,
  ).trim();
  const out = await new Deno.Command("sh", {
    args: ["-c", installStagedScript(staged, dest, user)],
    stderr: "piped",
  }).output();
  return out.code;
}

Deno.test("staged install keeps an existing file's mode", async () => {
  const dir = await Deno.makeTempDir();
  try {
    await Deno.writeTextFile(`${dir}/dest`, "old", { mode: 0o600 });
    await Deno.chmod(`${dir}/dest`, 0o600);
    await Deno.writeTextFile(`${dir}/staged`, "new", { mode: 0o644 });
    assertEquals(await runInstall(`${dir}/staged`, `${dir}/dest`), 0);
    assertEquals(await Deno.readTextFile(`${dir}/dest`), "new");
    assertEquals((await Deno.stat(`${dir}/dest`)).mode! & 0o777, 0o600);
    assertEquals(
      [...Deno.readDirSync(dir)].map((e) => e.name),
      ["dest"],
      "staged and intermediate files are removed",
    );
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("staged install creates a missing file", async () => {
  const dir = await Deno.makeTempDir();
  try {
    await Deno.writeTextFile(`${dir}/staged`, "fresh");
    assertEquals(await runInstall(`${dir}/staged`, `${dir}/dest`), 0);
    assertEquals(await Deno.readTextFile(`${dir}/dest`), "fresh");
    assertEquals([...Deno.readDirSync(dir)].map((e) => e.name), ["dest"]);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("getConnection refuses hosts and users ssh would read as options", async () => {
  await withFakeSsh([], async (fake) => {
    for (
      const opts of [
        { host: "-oProxyCommand=touch /tmp/pwned", username: "deploy" },
        { host: "web-1", username: "-oProxyCommand=id" },
        { host: "web 1", username: "deploy" },
        { host: "web-1/../x", username: "deploy" },
        { host: "web-1", username: "deploy", port: 0 },
      ]
    ) {
      await assertRejects(() => getConnection(opts), Error, "Invalid SSH");
    }
    assertEquals(await fake.commands(), []);
  });
});

Deno.test("getConnection accepts hostnames, IPv4 and IPv6 addresses", async () => {
  await withFakeSsh([], async () => {
    for (const host of ["web-1.example.com", "192.0.2.10", "2001:db8::1"]) {
      const conn = await getConnection({ host, username: "deploy" });
      assertEquals(conn.host, host);
    }
  });
});

Deno.test("staged install succeeds when the staged file cannot be removed", async () => {
  // A non-root become user installs from the SSH user's private staging dir,
  // where it may read but not delete: cleanup failing must not fail the run.
  const dir = await Deno.makeTempDir();
  try {
    await Deno.mkdir(`${dir}/stage`);
    await Deno.writeTextFile(`${dir}/stage/upload`, "data");
    await Deno.chmod(`${dir}/stage`, 0o555);
    assertEquals(await runInstall(`${dir}/stage/upload`, `${dir}/dest`), 0);
    assertEquals(await Deno.readTextFile(`${dir}/dest`), "data");
  } finally {
    await Deno.chmod(`${dir}/stage`, 0o755);
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("a password sudo did not read never reaches the command's stdin", async () => {
  await withFakeSsh([], async (fake) => {
    await execSudo(await conn(), "cat", {
      become: true,
      becomePassword: "hunter2",
    });
    const [cmd] = await fake.commands();
    // The shell sudo would start: everything after `sh -c `, still quoted.
    const quoted = cmd.slice(cmd.indexOf("sh -c ") + "sh -c ".length);
    // As with NOPASSWD sudo, the password line is left unread on stdin.
    const out = await new Deno.Command("sh", {
      args: ["-c", `eval "set -- $Q"; printf 'hunter2\\n' | sh -c "$1"`],
      env: { Q: quoted, PATH: "/usr/bin:/bin" },
      stdout: "piped",
    }).output();
    const stdout = new TextDecoder().decode(out.stdout);
    assertEquals(stdout, `${SUDO_OK}\n`);
  });
});

Deno.test("staged install writes through a symlink, keeping the target's mode", async () => {
  const dir = await Deno.makeTempDir();
  try {
    await Deno.writeTextFile(`${dir}/target`, "old");
    await Deno.chmod(`${dir}/target`, 0o640);
    await Deno.symlink(`${dir}/target`, `${dir}/link`);
    await Deno.writeTextFile(`${dir}/staged`, "new");
    assertEquals(await runInstall(`${dir}/staged`, `${dir}/link`), 0);
    // The link survives and the content lands in its target...
    assert((await Deno.lstat(`${dir}/link`)).isSymlink);
    assertEquals(await Deno.readTextFile(`${dir}/target`), "new");
    // ...with the target's mode, never the link's own 0777.
    assertEquals((await Deno.stat(`${dir}/target`)).mode! & 0o777, 0o640);
    assertEquals(
      [...Deno.readDirSync(dir)].map((e) => e.name).sort(),
      ["link", "target"],
    );
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("staged install keeps setuid, setgid and sticky bits", async () => {
  const dir = await Deno.makeTempDir();
  try {
    // 4044: BSD stat drops the owner's zero unless its format asks for it.
    for (const mode of [0o4755, 0o2750, 0o1644, 0o4044]) {
      await Deno.writeTextFile(`${dir}/dest`, "old");
      await Deno.chmod(`${dir}/dest`, mode);
      await Deno.writeTextFile(`${dir}/staged`, "new");
      assertEquals(await runInstall(`${dir}/staged`, `${dir}/dest`), 0);
      assertEquals((await Deno.stat(`${dir}/dest`)).mode! & 0o7777, mode);
      await Deno.chmod(`${dir}/dest`, 0o600);
      assertEquals(await Deno.readTextFile(`${dir}/dest`), "new");
      await Deno.remove(`${dir}/dest`);
    }
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("staged install says why it cannot write through a dangling symlink", async () => {
  const dir = await Deno.makeTempDir();
  const bin = await Deno.makeTempDir();
  try {
    await Deno.symlink(`${dir}/nowhere`, `${dir}/link`);
    await Deno.writeTextFile(`${dir}/staged`, "new");
    // macOS readlink -f prints a path for a dangling link but exits 1, with
    // no message; GNU's resolves it.
    await Deno.writeTextFile(
      `${bin}/readlink`,
      `#!/bin/sh\necho '${dir}/nowhere'\nexit 1\n`,
      { mode: 0o755 },
    );
    const out = await new Deno.Command("sh", {
      args: ["-c", installStagedScript(`${dir}/staged`, `${dir}/link`, "x")],
      env: { PATH: `${bin}:/usr/bin:/bin` },
      stderr: "piped",
    }).output();
    assertEquals(out.code, 1);
    assertStringIncludes(
      new TextDecoder().decode(out.stderr),
      `cannot resolve the symlink ${dir}/link`,
    );
    // Nothing was written where the link points (the caller removes staged).
    assertEquals(
      [...Deno.readDirSync(dir)].map((e) => e.name).sort(),
      ["link", "staged"],
    );
  } finally {
    await Deno.remove(dir, { recursive: true });
    await Deno.remove(bin, { recursive: true });
  }
});

Deno.test("staged install gives a new file mode 0644", async () => {
  const dir = await Deno.makeTempDir();
  try {
    await Deno.writeTextFile(`${dir}/staged`, "fresh", { mode: 0o600 });
    assertEquals(await runInstall(`${dir}/staged`, `${dir}/dest`), 0);
    assertEquals((await Deno.stat(`${dir}/dest`)).mode! & 0o777, 0o644);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("a long hostname still gives a short control socket path", async () => {
  await withFakeSsh([], async () => {
    const host = "ec2-198-51-100-123.us-west-2.compute.amazonaws.example.com";
    const c = await getConnection({ host, username: "deploy" });
    // ssh appends ~17 bytes while the master starts; macOS caps at 104.
    assert(c.socketPath.length + 17 < 104, c.socketPath);
  });
});

Deno.test("staged install refuses a symlink owned by someone else", async () => {
  const dir = await Deno.makeTempDir();
  const bin = await Deno.makeTempDir();
  try {
    await Deno.writeTextFile(`${dir}/target`, "precious");
    await Deno.symlink(`${dir}/target`, `${dir}/link`);
    await Deno.writeTextFile(`${dir}/staged`, "attack");
    // The link is ours; pretend the installer runs as another, non-root uid,
    // as root would be relative to a link a managed user planted.
    await Deno.writeTextFile(
      `${bin}/id`,
      `#!/bin/sh\ncase "$1" in -u) echo 99999 ;; *) exec /usr/bin/id "$@" ;; esac\n`,
      { mode: 0o755 },
    );
    const user = new TextDecoder().decode(
      (await new Deno.Command("id", { args: ["-un"], stdout: "piped" })
        .output()).stdout,
    ).trim();
    const out = await new Deno.Command("sh", {
      args: ["-c", installStagedScript(`${dir}/staged`, `${dir}/link`, user)],
      env: { PATH: `${bin}:/usr/bin:/bin` },
      stderr: "piped",
    }).output();
    assertEquals(out.code, 1);
    assertStringIncludes(
      new TextDecoder().decode(out.stderr),
      "refusing to write through",
    );
    assertEquals(await Deno.readTextFile(`${dir}/target`), "precious");
  } finally {
    await Deno.remove(dir, { recursive: true });
    await Deno.remove(bin, { recursive: true });
  }
});

Deno.test("the master and each command give up on a silent connection", async () => {
  const dir = await Deno.makeTempDir();
  const originalPath = Deno.env.get("PATH");
  try {
    // Records the master's arguments; -O check fails until the master is up.
    await Deno.writeTextFile(
      `${dir}/ssh`,
      `#!/bin/sh
case " $* " in *" -O "*) [ -e "${dir}/up" ] && exit 0; exit 1 ;; esac
case " $* " in *" -M "*) printf '%s\\n' "$@" > "${dir}/master-args"; : > "${dir}/up"; exit 0 ;; esac
printf '%s\\n' "$@" > "${dir}/exec-args"
exit 0
`,
      { mode: 0o755 },
    );
    Deno.env.set("PATH", `${dir}:${originalPath ?? ""}`);
    const conn = await getConnection({
      host: "web-keepalive",
      username: "deploy",
    });
    // A command whose master has gone connects on its own, so it needs the
    // same bounds as the master.
    await exec(conn, "true");
    for (const file of ["master-args", "exec-args"]) {
      const args = (await Deno.readTextFile(`${dir}/${file}`)).split("\n");
      for (
        const opt of [
          "ConnectTimeout=10",
          "ServerAliveInterval=15",
          "ServerAliveCountMax=4",
        ]
      ) {
        assert(args.includes(opt), `${file}: ${args.join(" ")}`);
      }
    }
  } finally {
    if (originalPath === undefined) Deno.env.delete("PATH");
    else Deno.env.set("PATH", originalPath);
    await Deno.remove(dir, { recursive: true });
  }
});

async function runInstallFinal(
  staged: string,
  dest: string,
  final: { mode?: string },
): Promise<number> {
  const user = new TextDecoder().decode(
    (await new Deno.Command("id", { args: ["-un"], stdout: "piped" }).output())
      .stdout,
  ).trim();
  const out = await new Deno.Command("sh", {
    args: ["-c", installStagedScript(staged, dest, user, final)],
    stderr: "piped",
  }).output();
  return out.code;
}

Deno.test("staged install gives a new file its final mode before the rename", async () => {
  const dir = await Deno.makeTempDir();
  try {
    await Deno.writeTextFile(`${dir}/staged`, "token", { mode: 0o644 });
    assertEquals(
      await runInstallFinal(`${dir}/staged`, `${dir}/dest`, { mode: "0600" }),
      0,
    );
    assertEquals(await Deno.readTextFile(`${dir}/dest`), "token");
    assertEquals((await Deno.stat(`${dir}/dest`)).mode! & 0o777, 0o600);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("staged install sets the final mode before mv, never after", () => {
  const script = installStagedScript("/s", "/d", "root", {
    owner: "app",
    group: "app",
    mode: "0600",
  });
  const lines = script.split("\n");
  const mv = lines.findIndex((l) => l.startsWith('if ! mv -f "$new"'));
  for (
    const cmd of [
      "chown 'app' \"$new\"",
      "chgrp 'app' \"$new\"",
      "chmod '0600' \"$new\"",
    ]
  ) {
    const at = lines.indexOf(cmd);
    assert(at !== -1 && at < mv, `${cmd} before mv:\n${script}`);
  }
  // When the rename is refused, the destination is locked down before the
  // content is written into it.
  const chmodDest = lines.indexOf(`  chmod '0600' "$dest"`);
  const cat = lines.indexOf(`  cat "$new" > "$dest"`);
  assert(chmodDest !== -1 && chmodDest < cat, script);
});

Deno.test("staged install tightens an existing file's mode before the rename", async () => {
  const dir = await Deno.makeTempDir();
  try {
    await Deno.writeTextFile(`${dir}/dest`, "old");
    await Deno.chmod(`${dir}/dest`, 0o644);
    await Deno.writeTextFile(`${dir}/staged`, "secret");
    assertEquals(
      await runInstallFinal(`${dir}/staged`, `${dir}/dest`, { mode: "0600" }),
      0,
    );
    assertEquals(await Deno.readTextFile(`${dir}/dest`), "secret");
    assertEquals((await Deno.stat(`${dir}/dest`)).mode! & 0o777, 0o600);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

const nonRootBecome = { become: true, becomeUser: "app" };

Deno.test("a non-root become user is granted the staged file with setfacl alone", async () => {
  await withFakeSsh([], async (fake) => {
    await writeFileAs(await conn(), "/srv/app/token", "s3cret", nonRootBecome, {
      mode: "0600",
    });
    const cmds = await fake.commands();
    assert(cmds[0].startsWith("mkdir -m 0700 '/tmp/.swamp-stage-"), cmds[0]);
    assertStringIncludes(cmds[1], "setfacl -m 'u:app:x'");
    assertStringIncludes(cmds[2], "chmod 0600");
    assertStringIncludes(cmds[2], "setfacl -m 'u:app:r'");
    assert(!cmds.some((c) => c.includes("0644") && c.includes("chmod 0644 '")));
    assert(!cmds.some((c) => c.includes("chmod 0711")));
  });
});

Deno.test("a private write for a non-root become user is refused without setfacl", async () => {
  await withFakeSsh(
    [{ match: "setfacl", exitCode: 127, stdout: "" }],
    async (fake) => {
      await assertRejects(
        async () =>
          writeFileAs(await conn(), "/srv/app/token", "s3cret", nonRootBecome, {
            mode: "0600",
          }),
        Error,
        "refusing to stage a private file for become user app",
      );
      // Nothing was uploaded, and the staging dir was removed.
      assertEquals((await fake.uploads()).size, 0);
      const cmds = await fake.commands();
      assert(cmds.at(-1)!.startsWith("rm -rf '/tmp/.swamp-stage-"));
    },
  );
});

Deno.test("a secret write is private even with a world-readable mode", async () => {
  await withFakeSsh(
    [{ match: "setfacl", exitCode: 1, stdout: "" }],
    async () => {
      await assertRejects(
        async () =>
          writeFileAs(await conn(), "/srv/app/token", "s3cret", nonRootBecome, {
            mode: "0644",
            private: true,
          }),
        Error,
        "refusing to stage a private file",
      );
    },
  );
});

Deno.test("a public write for a non-root become user falls back without setfacl", async () => {
  await withFakeSsh(
    [{ match: "setfacl", exitCode: 127, stdout: "" }],
    async (fake) => {
      await writeFileAs(await conn(), "/srv/app/motd", "hi", nonRootBecome);
      const cmds = await fake.commands();
      assert(cmds.some((c) => c.includes("chmod 0711") && c.includes("0644")));
      assertEquals(await fake.uploads(), new Map([["/srv/app/motd", "hi"]]));
    },
  );
});

const ED25519 =
  "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOMqqnkVzrm0SdG6UOoqKLsabgH5C9okWi0dh2l9GKJl";

Deno.test("getConnection refuses a malformed pinned host key before connecting", async () => {
  await assertRejects(
    () =>
      getConnection({
        host: "web-pin",
        username: "deploy",
        hostKeys: ["ssh-ed25519 not-base64!"],
      }),
    Error,
    "Invalid host key",
  );
  await assertRejects(
    () =>
      getConnection({
        host: "web-pin",
        username: "deploy",
        hostKeys: ["ssh-foo AAAA"],
      }),
    Error,
    "algorithm must be one of",
  );
});

Deno.test("pinned host keys are checked strictly against a per-connection known_hosts", async () => {
  const dir = await Deno.makeTempDir();
  const originalPath = Deno.env.get("PATH");
  try {
    await Deno.writeTextFile(
      `${dir}/ssh`,
      `#!/bin/sh
case " $* " in *" -O "*) [ -e "${dir}/up" ] && exit 0; exit 1 ;; esac
case " $* " in *" -M "*) printf '%s\\n' "$@" > "${dir}/master-args"; : > "${dir}/up"; exit 0 ;; esac
printf '%s\\n' "$@" > "${dir}/exec-args"
exit 0
`,
      { mode: 0o755 },
    );
    Deno.env.set("PATH", `${dir}:${originalPath ?? ""}`);
    const pinned = await getConnection({
      host: "web-pinned",
      username: "deploy",
      hostKeys: [ED25519],
    });
    const plain = await getConnection({
      host: "web-pinned",
      username: "deploy",
    });
    assert(pinned.socketPath !== plain.socketPath, "pinned shares a master");
    assertEquals(plain.knownHostsFile, undefined);
    assertEquals(hostKeyArgs(plain), [
      "-o",
      "StrictHostKeyChecking=accept-new",
    ]);

    const file = pinned.knownHostsFile!;
    assertEquals(
      await Deno.readTextFile(file),
      `${pinned.hostKeyAlias} ${ED25519}\n`,
    );
    assertEquals((await Deno.stat(file)).mode! & 0o077, 0);

    await exec(pinned, "true");
    for (const name of ["master-args", "exec-args"]) {
      const args = (await Deno.readTextFile(`${dir}/${name}`)).split("\n");
      for (
        const opt of [
          "StrictHostKeyChecking=yes",
          `UserKnownHostsFile=${file}`,
          "GlobalKnownHostsFile=/dev/null",
          `HostKeyAlias=${pinned.hostKeyAlias}`,
        ]
      ) {
        assert(args.includes(opt), `${name} lacks ${opt}: ${args.join(" ")}`);
      }
    }
    // A command whose master died reconnects with the same file, and other
    // runs pinning this host share it, so closing does not remove it.
    closeAll();
    assertEquals(
      await Deno.readTextFile(file),
      `${pinned.hostKeyAlias} ${ED25519}\n`,
    );
  } finally {
    if (originalPath === undefined) Deno.env.delete("PATH");
    else Deno.env.set("PATH", originalPath);
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("a pinned host key that does not match fails at once instead of retrying", async () => {
  const dir = await Deno.makeTempDir();
  const originalPath = Deno.env.get("PATH");
  try {
    await Deno.writeTextFile(
      `${dir}/ssh`,
      `#!/bin/sh
case " $* " in *" -O "*) exit 1 ;; esac
echo "Host key verification failed." >&2
exit 255
`,
      { mode: 0o755 },
    );
    Deno.env.set("PATH", `${dir}:${originalPath ?? ""}`);
    const started = Date.now();
    await assertRejects(
      () =>
        getConnection({
          host: "web-wrongkey",
          username: "deploy",
          hostKeys: [ED25519],
        }),
      Error,
      "Host key verification failed",
    );
    assert(Date.now() - started < 5000, "retried a host key mismatch");
  } finally {
    if (originalPath === undefined) Deno.env.delete("PATH");
    else Deno.env.set("PATH", originalPath);
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("staged install into a file it cannot rename over still lands with a read-only mode", async () => {
  // A rename refused (as on a bind mount) is stood in for by a destination
  // directory the user cannot write in, holding a file the user owns.
  const dir = await Deno.makeTempDir();
  try {
    await Deno.mkdir(`${dir}/ro`);
    await Deno.writeTextFile(`${dir}/ro/dest`, "old");
    await Deno.writeTextFile(`${dir}/staged`, "new");
    const script = installStagedScript(`${dir}/staged`, `${dir}/ro/dest`, "x", {
      mode: "0444",
    })
      // mktemp beside the destination needs a writable directory; use one.
      .replace('mktemp "$dest.swamp-new.XXXXXX"', `mktemp "${dir}/new.XXXXXX"`);
    await Deno.chmod(`${dir}/ro`, 0o555);
    const out = await new Deno.Command("sh", {
      args: ["-c", script],
      stderr: "piped",
    }).output();
    await Deno.chmod(`${dir}/ro`, 0o755);
    assertEquals(out.code, 0, new TextDecoder().decode(out.stderr));
    assertEquals(await Deno.readTextFile(`${dir}/ro/dest`), "new");
    assertEquals((await Deno.stat(`${dir}/ro/dest`)).mode! & 0o777, 0o444);
  } finally {
    await Deno.chmod(`${dir}/ro`, 0o755).catch(() => {});
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("with a final mode the copy never takes the old or default mode first", () => {
  for (const final of [{ mode: "0600" }, { mode: "0600", private: true }]) {
    const script = installStagedScript("/s", "/d", "root", final);
    assert(!script.includes('chmod "$mode" "$new"'), script);
    assert(!script.includes('chmod 0644 "$new"'), script);
  }
  // Without one, an existing file keeps its mode and a new one gets 0644.
  const plain = installStagedScript("/s", "/d", "root");
  assertStringIncludes(plain, 'chmod "$mode" "$new"');
  assertStringIncludes(plain, 'chmod 0644 "$new"');
});

/** Runs the install with a `chown` that always fails: the owner cannot be kept. */
async function installWithoutChown(
  dir: string,
  final: { mode?: string; private?: boolean },
) {
  await Deno.mkdir(`${dir}/bin`);
  await Deno.writeTextFile(`${dir}/bin/chown`, "#!/bin/sh\nexit 1\n", {
    mode: 0o755,
  });
  return await new Deno.Command("sh", {
    args: [
      "-c",
      installStagedScript(`${dir}/staged`, `${dir}/dest`, "nobody", final),
    ],
    env: { PATH: `${dir}/bin:${Deno.env.get("PATH") ?? ""}` },
    stderr: "piped",
  }).output();
}

Deno.test("private content is refused, not written in place, when the owner cannot be kept", async () => {
  const dir = await Deno.makeTempDir();
  try {
    await Deno.writeTextFile(`${dir}/dest`, "old");
    await Deno.chmod(`${dir}/dest`, 0o664);
    await Deno.writeTextFile(`${dir}/staged`, "s3cret");
    const out = await installWithoutChown(dir, { mode: "0600" });
    assertEquals(out.code, 1);
    assertStringIncludes(
      new TextDecoder().decode(out.stderr),
      "refusing to write private content",
    );
    assertEquals(await Deno.readTextFile(`${dir}/dest`), "old");
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("public content is still written in place when the owner cannot be kept", async () => {
  const dir = await Deno.makeTempDir();
  try {
    await Deno.writeTextFile(`${dir}/dest`, "old");
    await Deno.writeTextFile(`${dir}/staged`, "motd");
    const out = await installWithoutChown(dir, { mode: "0644" });
    assertEquals(out.code, 0, new TextDecoder().decode(out.stderr));
    assertEquals(await Deno.readTextFile(`${dir}/dest`), "motd");
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

// Not a real key: the transport never parses it, ssh (here the fake) does.
const KEY_TEXT = "-----BEGIN OPENSSH PRIVATE KEY-----\n" +
  "dGVzdC1vbmx5LWtleS1tYXRlcmlhbA==\n" +
  "-----END OPENSSH PRIVATE KEY-----";

async function exists(path: string): Promise<boolean> {
  try {
    await Deno.lstat(path);
    return true;
  } catch {
    return false;
  }
}

function dirOf(path: string): string {
  return path.slice(0, path.lastIndexOf("/"));
}

/**
 * Asserts every invocation had an agent of its own with exactly the given
 * key, which is gone now, and was given only the public half as a file.
 */
async function assertAgentsUsedAndGone(
  calls: Invocation[],
  socketDir: string,
): Promise<void> {
  const sockets = new Set<string>();
  for (const call of calls) {
    const label = `${call.tool} ${call.args.join(" ")}`;
    assert(call.agentSocket, `${label}: no IdentityAgent`);
    const agentDir = dirOf(call.agentSocket);
    assertEquals(dirOf(agentDir), socketDir, label);
    assertEquals(call.agentKey, `${KEY_TEXT}\n`, label);
    assertEquals(call.identityPath, `${agentDir}/key.pub`, label);
    assertMatch(call.identityContent!, /^ssh-ed25519 fake\d+ \(stdin\)\n$/);
    assertEquals(call.identityMode, "-rw-------", label);
    assert(call.args.includes("IdentitiesOnly=yes"), label);
    assert(call.args.includes("ForwardAgent=no"), label);
    assert(!call.args.some((a) => a.includes("PRIVATE KEY")), label);
    assert(!await exists(agentDir), `${label}: agent directory left behind`);
    sockets.add(call.agentSocket);
  }
  assertEquals(sockets.size, calls.length, "an agent was shared between calls");
}

Deno.test("a key given as content is held by an agent of its own for each ssh and scp process", async () => {
  const local = await Deno.makeTempFile();
  try {
    await withFakeSsh([], async (fake) => {
      const conn = await getConnection({
        host: "web-keycontent",
        username: "deploy",
        privateKeyContent: KEY_TEXT,
      });
      assertEquals(conn.identityFile, undefined);
      await exec(conn, "true");
      await exec(conn, "cat", { stdinData: "x" });
      await writeFile(conn, "/tmp/a", "data");
      await scpFile(conn, local, "/tmp/b");
      const calls = (await fake.invocations()).filter((c) =>
        !c.args.includes("-O")
      );
      // The master, two commands and two copies.
      assertEquals(calls.length, 5);
      assertEquals(calls.filter((c) => c.args.includes("-M")).length, 1);
      await assertAgentsUsedAndGone(calls, dirOf(conn.socketPath));
    }, { masterDown: true });
  } finally {
    await Deno.remove(local);
  }
});

Deno.test("the agent is ended when the ssh process fails", async () => {
  await withFakeSsh([{ match: "boom", exitCode: 255 }], async (fake) => {
    const conn = await getConnection({
      host: "web-keyfail",
      username: "deploy",
      privateKeyContent: KEY_TEXT,
    });
    await assertRejects(() => exec(conn, "boom"));
    const calls = (await fake.invocations()).filter((c) =>
      c.args.includes("boom")
    );
    assertEquals(calls.length, 1);
    await assertAgentsUsedAndGone(calls, dirOf(conn.socketPath));
  }, { masterDown: true });
});

Deno.test("commands and copies over a live master load no key", async () => {
  const local = await Deno.makeTempFile();
  try {
    await withFakeSsh([], async (fake) => {
      const conn = await getConnection({
        host: "web-keymaster",
        username: "deploy",
        privateKeyContent: KEY_TEXT,
      });
      await exec(conn, "true");
      await exec(conn, "cat", { stdinData: "x" });
      await writeFile(conn, "/tmp/a", "data");
      await scpFile(conn, local, "/tmp/b");
      const calls = (await fake.invocations()).filter((c) =>
        !c.args.includes("-O")
      );
      assertEquals(calls.length, 4);
      for (const call of calls) {
        assertEquals(call.agentSocket, undefined);
        assertEquals(call.identityPath, undefined);
        // Nothing to fall back to if the master goes away.
        assert(call.args.some((a) => a.startsWith("ProxyCommand=echo ")));
      }
    });
  } finally {
    await Deno.remove(local);
  }
});

Deno.test("a key file path is still passed to every process over a live master", async () => {
  await withFakeSsh([], async (fake) => {
    const conn = await getConnection({
      host: "web-keypath",
      username: "deploy",
      privateKeyPath: "/keys/a",
    });
    await exec(conn, "true");
    const call = (await fake.invocations()).find((c) =>
      !c.args.includes("-O")
    )!;
    assertEquals(call.identityPath, "/keys/a");
    assert(!call.args.some((a) => a.startsWith("ProxyCommand=")));
  });
});

/** Runs `fn` with only the named real tools on PATH, plus the given scripts. */
async function withTools(
  tools: string[],
  scripts: Record<string, string>,
  fn: () => Promise<void>,
): Promise<void> {
  const bin = await Deno.makeTempDir();
  const originalPath = Deno.env.get("PATH");
  try {
    for (const tool of tools) {
      const found = await new Deno.Command("sh", {
        args: ["-c", 'command -v "$1"', "sh", tool],
      }).output();
      const path = new TextDecoder().decode(found.stdout).trim();
      await Deno.symlink(path, `${bin}/${tool}`);
    }
    for (const [name, text] of Object.entries(scripts)) {
      await Deno.writeTextFile(`${bin}/${name}`, text, { mode: 0o755 });
    }
    Deno.env.set("PATH", bin);
    await fn();
  } finally {
    if (originalPath === undefined) Deno.env.delete("PATH");
    else Deno.env.set("PATH", originalPath);
    await Deno.remove(bin, { recursive: true });
  }
}

/** A connection that needs `key`; nothing in these tests really connects. */
function connWithKey(key: string): SshConn {
  return {
    host: "web-key",
    port: 22,
    username: "deploy",
    identityContent: key,
    socketPath: "/nonexistent",
    strictHostKeyChecking: "accept-new",
  };
}

/** An ssh-agent that only runs its command, with `pid` as the agent's. */
const fakeAgent = (pid: string) =>
  `#!/bin/sh\nshift 2\nexport SSH_AGENT_PID="${pid}"\nexec "$@"\n`;

for (
  const [name, tools, scripts, reason] of [
    ["ssh-agent is missing", ["sh"], {}, "ssh-agent"],
    // $$ is the helper itself: a pid that is safe to signal.
    [
      "ssh-add is missing",
      ["sh", "cat", "rm"],
      { "ssh-agent": fakeAgent("$$") },
      "ssh-add",
    ],
    [
      "ssh-agent fails to start",
      ["sh"],
      { "ssh-agent": "#!/bin/sh\necho 'no room for a socket' >&2\nexit 1\n" },
      "ssh-agent did not start (exit 1): no room for a socket",
    ],
    [
      "ssh-agent reports no usable pid",
      ["sh", "cat", "rm"],
      { "ssh-agent": fakeAgent("none") },
      "did not report SSH_AGENT_PID",
    ],
  ] as [string, string[], Record<string, string>, string][]
) {
  Deno.test(`a key given as content fails the call when ${name}`, async () => {
    const parent = await Deno.makeTempDir();
    try {
      await withTools(tools, scripts, async () => {
        const err = await assertRejects(
          () => startKeyAgent(parent, KEY_TEXT),
          Error,
          reason,
        );
        assertStringIncludes(err.message, "needs ssh-agent and ssh-add");
        assertStringIncludes(err.message, "nodeIdentityFile");
        assert(!err.message.includes("PRIVATE KEY"));
      });
      assertEquals([...Deno.readDirSync(parent)], [], "nothing left behind");
    } finally {
      await Deno.remove(parent, { recursive: true });
    }
  });
}

Deno.test("ssh is not started when the key cannot be loaded", async () => {
  await withTools(["sh"], {}, async () => {
    let started = false;
    await assertRejects(() =>
      withIdentityArgs(connWithKey(KEY_TEXT), () => {
        started = true;
        return Promise.resolve();
      })
    );
    assert(!started);
  });
});

// The real ssh-agent and ssh-add, when present: the fakes above cannot show
// that the key loads, or what is left when processes are killed.
const haveOpenSsh = (() => {
  try {
    new Deno.Command("ssh-agent", { args: ["-h"] }).outputSync();
    return true;
  } catch {
    return false;
  }
})();

async function generateKey(path: string, passphrase = ""): Promise<string> {
  const gen = await new Deno.Command("ssh-keygen", {
    args: ["-q", "-t", "ed25519", "-N", passphrase, "-f", path],
  }).output();
  assert(gen.success);
  return await Deno.readTextFile(path);
}

/** Files under `dir`, at any depth, that hold a private key. */
async function filesWithPrivateKey(dir: string): Promise<string[]> {
  const out: string[] = [];
  for await (const entry of Deno.readDir(dir)) {
    const path = `${dir}/${entry.name}`;
    if (entry.isDirectory) out.push(...await filesWithPrivateKey(path));
    else if (
      entry.isFile && (await Deno.readTextFile(path)).includes("PRIVATE KEY")
    ) out.push(path);
  }
  return out;
}

Deno.test({
  name: "a real agent offers the key given as content, and ends with the call",
  ignore: !haveOpenSsh,
  fn: async () => {
    const work = await Deno.makeTempDir();
    try {
      const key = await generateKey(`${work}/k`);
      const pub = await Deno.readTextFile(`${work}/k.pub`);
      let socket = "";
      // Without the final newline, as a vault may return it.
      await withIdentityArgs(connWithKey(key.trimEnd()), async (args) => {
        socket = args.find((a) => a.startsWith("IdentityAgent="))!
          .slice("IdentityAgent=".length);
        const offered = await Deno.readTextFile(args.at(-1)!);
        const body = (line: string) => line.split(" ").slice(0, 2).join(" ");
        assertEquals(body(offered), body(pub));
        assertEquals(await filesWithPrivateKey(dirOf(socket)), []);
      });
      assert(!await exists(dirOf(socket)));
    } finally {
      await Deno.remove(work, { recursive: true });
    }
  },
});

Deno.test({
  name: "a key with a passphrase fails the call without asking for it",
  ignore: !haveOpenSsh,
  fn: async () => {
    const work = await Deno.makeTempDir();
    try {
      const key = await generateKey(`${work}/k`, "secret");
      await Deno.mkdir(`${work}/parent`);
      await assertRejects(
        () => startKeyAgent(`${work}/parent`, key),
        Error,
        "A key with a passphrase cannot be loaded",
      );
      assertEquals([...Deno.readDirSync(`${work}/parent`)], []);
    } finally {
      await Deno.remove(work, { recursive: true });
    }
  },
});

/** Stands in for swamp while an ssh process runs, until it is ended. */
const STAND_IN = `
const [lib, ending] = Deno.args;
const { withIdentityArgs } = await import(lib + "ssh.ts");
const identityContent = await new Response(Deno.stdin.readable).text();
await withIdentityArgs({
  host: "web-key", port: 22, username: "deploy", identityContent,
  socketPath: "/nonexistent", strictHostKeyChecking: "accept-new",
}, async (args) => {
  console.log(args.at(-1));
  if (ending === "exit") Deno.exit(1);
  await new Promise((resolve) => setTimeout(resolve, 20_000));
});
`;

/** The processes whose arguments name `text`, by pid (zombies excluded). */
async function processesNaming(text: string): Promise<number[]> {
  const out = await new Deno.Command("ps", {
    args: ["-A", "-ww", "-o", "pid=,stat=,args="],
  }).output();
  return new TextDecoder().decode(out.stdout).split("\n")
    .map((line) => line.trim().split(/\s+/))
    .filter(([, stat, ...args]) =>
      !stat?.startsWith("Z") && args.join(" ").includes(text)
    )
    .map(([pid]) => Number(pid));
}

async function within(
  ms: number,
  check: () => Promise<boolean>,
): Promise<boolean> {
  const deadline = Date.now() + ms;
  while (Date.now() < deadline) {
    if (await check()) return true;
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  return await check();
}

for (const ending of ["exit", "SIGKILL", "SIGKILL to all"]) {
  Deno.test({
    name: `swamp ending during an ssh process leaves no private key: ${ending}`,
    ignore: !haveOpenSsh,
    fn: async () => {
      const work = await Deno.makeTempDir();
      // Short enough for control sockets, so the code uses it as given.
      const tmp = await Deno.makeTempDir({ dir: "/tmp", prefix: "cfg-" });
      let child: Deno.ChildProcess | undefined;
      let agentDir: string | undefined;
      try {
        const key = await generateKey(`${work}/k`);
        await Deno.writeTextFile(`${work}/stand_in.ts`, STAND_IN);
        child = new Deno.Command(Deno.execPath(), {
          args: [
            "run",
            "--no-check",
            "--no-lock",
            `--config=${
              new URL("../../../deno.json", import.meta.url).pathname
            }`,
            "--allow-read",
            "--allow-write",
            "--allow-env",
            "--allow-run",
            `${work}/stand_in.ts`,
            new URL("./", import.meta.url).href,
            ending,
          ],
          env: { TMPDIR: tmp },
          stdin: "piped",
          stdout: "piped",
          stderr: "inherit",
        }).spawn();
        const writer = child.stdin.getWriter();
        await writer.write(new TextEncoder().encode(key));
        await writer.close();
        const reader = child.stdout.getReader();
        let line = "";
        while (!line.includes("\n")) {
          const { done, value } = await reader.read();
          assert(!done, "the stand-in reported its public key file");
          line += new TextDecoder().decode(value);
        }
        await reader.cancel();
        agentDir = dirOf(line.trim());
        assert(agentDir.startsWith(`${tmp}/`), agentDir);

        if (ending !== "exit") {
          assertEquals(await filesWithPrivateKey(tmp), [], "while ssh runs");
          const helpers = await processesNaming(agentDir);
          assert(helpers.length >= 2, "the agent and its helper run");
          // The helper first, or it would have time to clean up.
          if (ending === "SIGKILL to all") {
            for (const pid of helpers) Deno.kill(pid, "SIGKILL");
          }
          child.kill("SIGKILL");
        }
        await child.status;

        assert(
          await within(
            5_000,
            async () => (await processesNaming(agentDir!)).length === 0,
          ),
          "the agent ended",
        );
        // With the helper killed too, a dead socket and public key may stay.
        if (ending !== "SIGKILL to all") {
          assert(
            await within(5_000, async () => !await exists(agentDir!)),
            "agent directory removed",
          );
        }
        assertEquals(await filesWithPrivateKey(tmp), [], "afterwards");
      } finally {
        if (child) {
          try {
            child.kill("SIGKILL");
          } catch {
            // Already ended.
          }
          await child.status;
        }
        // Only matters when the test failed: end what the child started.
        for (const pid of agentDir ? await processesNaming(agentDir) : []) {
          Deno.kill(pid, "SIGKILL");
        }
        await Deno.remove(work, { recursive: true });
        await Deno.remove(tmp, { recursive: true });
      }
    },
  });
}

Deno.test("a key file path and key content together are refused before ssh runs", async () => {
  await withFakeSsh([], async (fake) => {
    const err = await assertRejects(
      () =>
        getConnection({
          host: "web-keyboth",
          username: "deploy",
          privateKeyPath: "/keys/a",
          privateKeyContent: KEY_TEXT,
        }),
      Error,
      "mutually exclusive",
    );
    assert(!err.message.includes("PRIVATE KEY"));
    assertEquals((await fake.invocations()).length, 0);
  });
});

Deno.test("different key contents use separate sockets, the same content shares one", async () => {
  await withFakeSsh([], async () => {
    const opts = { host: "web-keysock", username: "deploy" };
    const a = await getConnection({ ...opts, privateKeyContent: KEY_TEXT });
    const b = await getConnection({
      ...opts,
      privateKeyContent: `${KEY_TEXT}x`,
    });
    const again = await getConnection({ ...opts, privateKeyContent: KEY_TEXT });
    const plain = await getConnection(opts);
    assert(a.socketPath !== b.socketPath);
    assert(a.socketPath !== plain.socketPath);
    assertEquals(again.socketPath, a.socketPath);
    assert(!a.socketPath.includes("PRIVATE"));
  });
});

Deno.test("concurrent callers with the same key content open one master", async () => {
  await withFakeSsh([], async (fake) => {
    const opts = {
      host: "web-keyrace",
      username: "deploy",
      privateKeyContent: KEY_TEXT,
    };
    const [a, b] = await Promise.all([
      getConnection(opts),
      getConnection(opts),
    ]);
    assertEquals(a, b);
    const masters = (await fake.invocations()).filter((c) =>
      c.args.includes("-M")
    );
    assertEquals(masters.length, 1);
  }, { masterDown: true });
});

Deno.test("host key policy 'pinned' without host keys is refused before ssh runs", async () => {
  await withFakeSsh([], async (fake) => {
    await assertRejects(
      () =>
        getConnection({
          host: "web-policy",
          username: "deploy",
          hostKeyPolicy: "pinned",
        }),
      Error,
      "without pinned host keys",
    );
    Deno.env.set(HOST_KEY_POLICY_ENV, "pinned");
    await assertRejects(
      () => getConnection({ host: "web-policy", username: "deploy" }),
      Error,
      `${HOST_KEY_POLICY_ENV}=pinned`,
    );
    await assertRejects(
      () =>
        getConnection({
          host: "web-policy",
          username: "deploy",
          hostKeyPolicy: "accept-new",
        }),
      Error,
      "is refused",
    );
    assertEquals((await fake.invocations()).length, 0);
    // With keys the floor is met, and the check is strict.
    const pinned = await getConnection({
      host: "web-policy",
      username: "deploy",
      hostKeys: [ED25519],
    });
    assertEquals(pinned.strictHostKeyChecking, "yes");
  });
});

Deno.test("with no host key policy set, a host without keys is still accept-new", async () => {
  await withFakeSsh([], async () => {
    const conn = await getConnection({
      host: "web-policy-unset",
      username: "deploy",
    });
    assertEquals(hostKeyArgs(conn), [
      "-o",
      "StrictHostKeyChecking=accept-new",
    ]);
  });
});

// ---- swamp-club #4873: the local socket directory follows TMPDIR

Deno.test("socketBase uses TMPDIR when the longest socket path fits", () => {
  assertEquals(
    socketBase("/run/user/1000/job-7", 1000),
    "/run/user/1000/job-7",
  );
  // A trailing slash, as macOS sets TMPDIR, is dropped.
  assertEquals(
    socketBase("/var/folders/ab/cd/T/", 501),
    "/var/folders/ab/cd/T",
  );
  // macOS's default TMPDIR (49 bytes) still fits.
  const mac = "/var/folders/8l/rrhv0gmd3cl_r1dmp82wblhw0000gn/T/";
  assertEquals(socketBase(mac, 501), mac.slice(0, -1));
});

Deno.test("socketBase falls back to /tmp when TMPDIR is unset, relative or too long", () => {
  for (const tmpdir of [undefined, "", "/", "tmp", "./scratch"]) {
    assertEquals(socketBase(tmpdir, 1000), "/tmp", String(tmpdir));
  }
  // base + /cfgmgmt-ssh-1000/ (18) + the 20-byte socket name + ssh's 17-byte
  // temporary suffix must fit in 103 bytes (sun_path is 104 on macOS).
  const fits = "/" + "a".repeat(103 - 18 - 20 - 17 - 1);
  assertEquals(socketBase(fits, 1000), fits);
  assertEquals(socketBase(fits + "b", 1000), "/tmp");
  // Bytes, not characters: a multi-byte name is longer than it looks.
  const wide = "/" + "é".repeat(30);
  assertEquals(socketBase(wide, 1000), "/tmp");
});

Deno.test("socketBase falls back to /tmp for a TMPDIR ssh would split or expand", () => {
  // ssh splits -o values on whitespace and expands % and ~ in ControlPath.
  for (
    const tmpdir of ["/Users/a b/T/", "/scratch/100%/", "/home/~x", "/t\tab"]
  ) {
    assertEquals(socketBase(tmpdir, 501), "/tmp", tmpdir);
  }
  assertEquals(
    socketBase("/run/user/1000/job_7.x-y", 1000),
    "/run/user/1000/job_7.x-y",
  );
});

Deno.test("socket directory is created under TMPDIR", async () => {
  // A short private base, so the test never touches the shared /tmp one.
  const base = await Deno.makeTempDir({ dir: "/tmp" });
  const original = Deno.env.get("TMPDIR");
  try {
    Deno.env.set("TMPDIR", `${base}/`);
    const dir = await prepareSocketDir();
    assert(dir.startsWith(`${base}/cfgmgmt-ssh-`), dir);
    assertEquals(((await Deno.lstat(dir)).mode ?? 0) & 0o077, 0);
  } finally {
    if (original === undefined) Deno.env.delete("TMPDIR");
    else Deno.env.set("TMPDIR", original);
    await Deno.remove(base, { recursive: true });
  }
});

Deno.test("a TMPDIR others can write without the sticky bit is not used", async () => {
  const base = await Deno.makeTempDir({ dir: "/tmp" });
  const uid = (await Deno.stat(base)).uid;
  try {
    for (
      const [mode, safe] of [
        [0o700, true],
        [0o755, true],
        [0o1777, true],
        [0o777, false],
        [0o770, false],
      ] as const
    ) {
      await Deno.chmod(base, mode);
      assertEquals(
        await socketParentIsSafe(base, uid),
        safe,
        mode.toString(8),
      );
    }
    // Owned by someone else (neither this user nor root). Run as root, the
    // directory is root's, which is always accepted, so there is nothing to test.
    await Deno.chmod(base, 0o700);
    if (uid !== 0) {
      assertEquals(await socketParentIsSafe(base, (uid ?? 0) + 4242), false);
    }
    // Without a uid (no owner to compare), only the mode decides.
    assertEquals(await socketParentIsSafe(base, null), true);
    await Deno.chmod(base, 0o777);
    assertEquals(await socketParentIsSafe(base, null), false);
    await Deno.chmod(base, 0o700);
    assertEquals(await socketParentIsSafe(`${base}/missing`, uid), false);
  } finally {
    await Deno.chmod(base, 0o700);
    await Deno.remove(base, { recursive: true });
  }
});
