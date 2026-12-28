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

import { assertEquals, assertStringIncludes, assertThrows } from "@std/assert";
import { getentProbe, passwdProbe, statProbe } from "./checks.ts";

/** Runs `script` under sh with a stand-in `getent` that prints `reply`. */
function run(script: string, reply: string, code: number) {
  return runWith({ getent: standIn(reply, code) }, script);
}

/** A tool that prints `reply` (to stderr when it fails) and exits `code`. */
function standIn(reply: string, code: number): string {
  return `printf '%s\\n' ${JSON.stringify(reply)}${
    code === 0 ? "" : " >&2"
  }\nexit ${code}\n`;
}

/** Runs `script` under sh with stand-in tools, given as shell bodies. */
async function runWith(tools: Record<string, string>, script: string) {
  const dir = await Deno.makeTempDir();
  try {
    for (const [tool, body] of Object.entries(tools)) {
      await Deno.writeTextFile(`${dir}/${tool}`, `#!/bin/sh\n${body}`, {
        mode: 0o755,
      });
    }
    return await sh(script, `${dir}:/usr/bin:/bin`);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
}

async function sh(script: string, path = "/usr/bin:/bin") {
  const out = await new Deno.Command("sh", {
    args: ["-c", script],
    env: { PATH: path },
    stdout: "piped",
    stderr: "piped",
  }).output();
  return {
    code: out.code,
    stdout: new TextDecoder().decode(out.stdout).trim(),
    stderr: new TextDecoder().decode(out.stderr).trim(),
  };
}

// Stand-in stats that accept only their own dialect's format flag, as the real
// ones do. They answer the question that picks the dialect, then hand any
// other path's format (in $2) to `answer`.
function gnuStat(answer: string): string {
  return `[ "$1" = -L ] && shift
if [ "$1" != -c ]; then
  echo "stat: cannot read file system information for '$2': No such file or directory" >&2
  exit 1
fi
[ "$3" = / ] && { echo /; exit 0; }
${answer}`;
}

function bsdStat(answer: string): string {
  return `[ "$1" = -L ] && shift
if [ "$1" != -f ]; then
  echo "stat: illegal option -- c" >&2
  echo "usage: stat [-FLnq] [-f format | -l | -r | -s | -x] [-t timefmt] [file ...]" >&2
  exit 1
fi
[ "$3" = / ] && { echo Directory; exit 0; }
${answer}`;
}

Deno.test("statProbe asks GNU stat for the format as given", async () => {
  const r = await runWith(
    { stat: gnuStat('echo "$2 of $3"\n') },
    statProbe("/etc/motd", "%F|%U|%G|%a"),
  );
  assertEquals(r, { code: 0, stdout: "%F|%U|%G|%a of /etc/motd", stderr: "" });
});

Deno.test("statProbe translates the format for BSD stat", async () => {
  for (
    const [format, bsd] of [
      ["%F|%U|%G|%a", "%HT|%Su|%Sg|%Mp%03Lp"],
      ["%F|%u|%g|%a", "%HT|%u|%g|%Mp%03Lp"],
      // No file type: fetch, link and git ask for these.
      ["%U|%G|%a", "%Su|%Sg|%Mp%03Lp"],
      ["%U|%G", "%Su|%Sg"],
    ]
  ) {
    for (const follow of [false, true]) {
      assertEquals(
        await runWith(
          { stat: bsdStat('echo "$2 of $3"\n') },
          statProbe("/etc/motd", format, { follow }),
        ),
        { code: 0, stdout: `${bsd} of /etc/motd`, stderr: "" },
        `${format} follow=${follow}`,
      );
    }
  }
});

Deno.test("statProbe names BSD file types as GNU stat does", async () => {
  // Left: what stat -f %HT prints on macOS 26.
  for (
    const [bsd, gnu] of [
      ["Regular File", "regular file"],
      ["Directory", "directory"],
      ["Symbolic Link", "symbolic link"],
      ["Fifo File", "fifo"],
      ["Socket", "socket"],
      ["Character Device", "character special file"],
      ["Block Device", "block special file"],
    ]
  ) {
    assertEquals(
      await runWith(
        { stat: bsdStat(standIn(`${bsd}|root|wheel|4755`, 0)) },
        statProbe("/x", "%F|%U|%G|%a"),
      ),
      { code: 0, stdout: `${gnu}|root|wheel|4755`, stderr: "" },
    );
  }
});

Deno.test("statProbe reads only a missing path as NOTFOUND", async () => {
  for (
    const stat of [
      gnuStat(standIn("stat: cannot statx '/x': No such file or directory", 1)),
      gnuStat(standIn("stat: cannot statx '/f/x': Not a directory", 1)),
      bsdStat(standIn("stat: /x: stat: No such file or directory", 1)),
      bsdStat(standIn("stat: /f/x: stat: Not a directory", 1)),
    ]
  ) {
    assertEquals(await runWith({ stat }, statProbe("/x", "%U")), {
      code: 0,
      stdout: "NOTFOUND",
      stderr: "",
    });
  }
});

Deno.test("statProbe fails on permission denied instead of NOTFOUND", async () => {
  for (
    const stat of [
      gnuStat(standIn("stat: cannot statx '/s/x': Permission denied", 1)),
      bsdStat(standIn("stat: /s/x: stat: Permission denied", 1)),
    ]
  ) {
    const r = await runWith({ stat }, statProbe("/s/x", "%U"));
    assertEquals(r.code, 1);
    assertEquals(r.stdout, "");
    assertStringIncludes(r.stderr, "Permission denied");
  }
});

Deno.test("statProbe fails when stat has neither format flag", async () => {
  // What a busybox built without format support says: read as an answer about
  // the path, "No such file or directory" would make every file look absent.
  const r = await runWith(
    {
      stat: standIn(
        "stat: can't read file system information for '%HT': No such file or directory",
        1,
      ),
    },
    statProbe("/etc/motd", "%F"),
  );
  assertEquals(r.code, 1);
  assertEquals(r.stdout, "");
  assertStringIncludes(r.stderr, "neither");
});

Deno.test("statProbe refuses a format it cannot translate", () => {
  assertThrows(() => statProbe("/x", "%F|%s"), Error, "%s");
  assertThrows(() => statProbe("/x", "%U|%F"), Error, "%F");
});

// Runs against the stat this machine has: BSD on macOS, GNU on Linux.
Deno.test("statProbe describes real paths the same way on either stat", async () => {
  const dir = await Deno.makeTempDir();
  try {
    await Deno.writeTextFile(`${dir}/file's a|b`, "x");
    await Deno.chmod(`${dir}/file's a|b`, 0o4750);
    await Deno.mkdir(`${dir}/dir`);
    await Deno.chmod(`${dir}/dir`, 0o1777);
    await Deno.writeTextFile(`${dir}/no-owner-bits`, "x");
    await Deno.chmod(`${dir}/no-owner-bits`, 0o4000);
    await Deno.symlink("dir", `${dir}/link`);
    await Deno.symlink("nowhere", `${dir}/dangling`);
    await Deno.symlink("loop", `${dir}/loop`);

    const probe = async (name: string, format: string, follow = false) => {
      const r = await sh(statProbe(`${dir}/${name}`, format, { follow }));
      return r.code === 0 ? r.stdout : `exit ${r.code}`;
    };
    const modes = async (name: string, follow = false) =>
      (await probe(name, "%F|%a", follow)).replace(/\|0+/, "|");

    assertEquals(await modes("file's a|b"), "regular file|4750");
    assertEquals(await modes("no-owner-bits"), "regular file|4000");
    assertEquals(await modes("dir"), "directory|1777");
    assertEquals(await modes("link", true), "directory|1777");
    assertEquals(await probe("link", "%F"), "symbolic link");
    assertEquals(await probe("missing", "%F"), "NOTFOUND");
    assertEquals(await probe("file's a|b/x", "%F"), "NOTFOUND");
    // BSD stat -L describes a dangling link itself; GNU says it is missing.
    assertEquals(await probe("dangling", "%F"), "symbolic link");
    assertEquals(await probe("dangling", "%F", true), "NOTFOUND");
    assertEquals(await probe("dangling", "%U|%G", true), "NOTFOUND");
    assertEquals(await probe("loop", "%F", true), "exit 1");

    const { uid, gid } = await Deno.stat(`${dir}/dir`);
    assertEquals(await probe("dir", "%u|%g"), `${uid}|${gid}`);
    assertEquals((await probe("dir", "%U|%G")).split("|").length, 2);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("getentProbe: exit 2 is NOTFOUND, other failures stay failures", async () => {
  assertEquals(await run(getentProbe("passwd", "bob"), "", 2), {
    code: 0,
    stdout: "NOTFOUND",
    stderr: "",
  });
  assertEquals((await run(getentProbe("passwd", "bob"), "", 1)).code, 1);
  assertEquals(
    await run(
      getentProbe("passwd", "bob"),
      "bob:x:1000:1000::/home/bob:/bin/sh",
      0,
    ),
    { code: 0, stdout: "bob:x:1000:1000::/home/bob:/bin/sh", stderr: "" },
  );
});

/** Runs `script` with only `tools`, and what the probe itself needs, on PATH. */
async function runWithOnly(tools: Record<string, string>, script: string) {
  const bin = await Deno.makeTempDir();
  try {
    for (const tool of ["sh", "awk"]) {
      const real = await sh(`command -v ${tool}`);
      await Deno.symlink(real.stdout, `${bin}/${tool}`);
    }
    for (const [tool, body] of Object.entries(tools)) {
      await Deno.writeTextFile(`${bin}/${tool}`, `#!/bin/sh\n${body}`, {
        mode: 0o755,
      });
    }
    return await sh(script, bin);
  } finally {
    await Deno.remove(bin, { recursive: true });
  }
}

Deno.test("passwdProbe uses getent where there is one", async () => {
  const id = standIn("id: must not run", 1);
  const entry = "bob:x:1000:1000::/home/bob:/bin/sh";
  assertEquals(
    await runWithOnly({ getent: standIn(entry, 0), id }, passwdProbe("bob")),
    { code: 0, stdout: entry, stderr: "" },
  );
  assertEquals(
    (await runWithOnly({ getent: "exit 2\n", id }, passwdProbe("bob"))).stdout,
    "NOTFOUND",
  );
  assertEquals(
    (await runWithOnly({ getent: "exit 1\n", id }, passwdProbe("bob"))).code,
    1,
  );
});

Deno.test("passwdProbe reads id -P as a passwd entry without getent", async () => {
  // Ten fields, as macOS prints them. The password field is never passed on.
  const id = `[ "$*" = "-P -- bob" ] || exit 9
echo 'bob:$6$hash:501:20::0:0:Bob B:/Users/bob:/bin/zsh'
`;
  assertEquals(await runWithOnly({ id }, passwdProbe("bob")), {
    code: 0,
    stdout: "bob:x:501:20:Bob B:/Users/bob:/bin/zsh",
    stderr: "",
  });
});

Deno.test("passwdProbe without getent: only an unknown user is NOTFOUND", async () => {
  assertEquals(
    await runWithOnly(
      { id: standIn("id: bob: no such user", 1) },
      passwdProbe("bob"),
    ),
    { code: 0, stdout: "NOTFOUND", stderr: "" },
  );
  const r = await runWithOnly(
    { id: standIn("id: invalid option -- 'P'", 1) },
    passwdProbe("bob"),
  );
  assertEquals(r.code, 1);
  assertEquals(r.stdout, "");
  assertStringIncludes(r.stderr, "invalid option");
});

Deno.test("remoteHash reads a digest GNU prefixed with a backslash", async () => {
  const { withFakeSsh } = await import("./fake_ssh.ts");
  const { getConnection } = await import("./ssh.ts");
  const { remoteHash } = await import("./checks.ts");
  const digest = "a".repeat(64);
  await withFakeSsh([
    { match: "sha256sum", stdout: `\\${digest}  /odd\\\\name\n` },
  ], async () => {
    const conn = await getConnection({ host: "web-1", username: "deploy" });
    assertEquals(await remoteHash(conn, "/odd\\name", undefined), digest);
  });
});
