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
  assertStringIncludes,
} from "jsr:@std/assert@1.0.19";
import { PROBE_FUNCTIONS, PROBE_MAIN, PROBE_SCRIPT } from "./probe.ts";
import { parseProbe } from "./analysis.ts";
import { runArgv } from "./transport.ts";

/** Runs one probe function against a fixture tree under root. */
async function runFn(root: string, fn: string): Promise<string> {
  const res = await runArgv(
    ["sh", "-s"],
    10_000,
    `GLIBCHIT_ROOT='${root}'\n${PROBE_FUNCTIONS}\n${fn}\n`,
  );
  assertEquals(res.exitCode, 0, res.stderr);
  return res.stdout;
}

async function touch(path: string): Promise<void> {
  await Deno.mkdir(path.slice(0, path.lastIndexOf("/")), { recursive: true });
  await Deno.writeTextFile(path, "");
}

Deno.test("catalog scan finds the setuid domains in every locale dir", async () => {
  const root = await Deno.makeTempDir({ prefix: "glibchit-probe-" });
  try {
    await touch(`${root}/usr/share/locale/de/LC_MESSAGES/libc.mo`);
    await touch(`${root}/usr/share/locale/de/LC_MESSAGES/coreutils.mo`);
    await touch(
      `${root}/usr/share/locale-langpack/fr/LC_MESSAGES/util-linux.mo`,
    );
    await touch(`${root}/usr/share/locale/fr/LC_MESSAGES/sudo.mo`);
    await touch(`${root}/usr/share/locale/fr/LC_MESSAGES/libpwquality.mo`);
    const facts = parseProbe(await runFn(root, "glibchit_catalogs"));
    assertEquals(facts.catalogCount, 4);
    assertEquals(facts.catalogUnreadable, false);
    assertEquals(
      facts.catalogs.map((c) => c.domain).sort(),
      ["libc", "libpwquality", "sudo", "util-linux"],
    );
    assert(facts.catalogs.every((c) => c.path.startsWith("/usr/share/")));
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("no catalogs reads as zero, not unreadable", async () => {
  const root = await Deno.makeTempDir({ prefix: "glibchit-probe-" });
  try {
    await Deno.mkdir(`${root}/usr/share/locale`, { recursive: true });
    const facts = parseProbe(await runFn(root, "glibchit_catalogs"));
    assertEquals(facts.catalogCount, 0);
    assertEquals(facts.catalogUnreadable, false);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("a locale dir that cannot be listed is reported", async () => {
  if (Deno.uid() === 0) return; // root reads through the mode bits
  const root = await Deno.makeTempDir({ prefix: "glibchit-probe-" });
  try {
    await touch(`${root}/usr/share/locale/de/LC_MESSAGES/libc.mo`);
    await Deno.chmod(`${root}/usr/share/locale`, 0o000);
    const facts = parseProbe(await runFn(root, "glibchit_catalogs"));
    assertEquals(facts.catalogUnreadable, true);
    assertEquals(facts.catalogCount, 0);
  } finally {
    await Deno.chmod(`${root}/usr/share/locale`, 0o755);
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("setuid scan lists setuid files with their owner, once", async () => {
  const root = await Deno.makeTempDir({ prefix: "glibchit-probe-" });
  try {
    await touch(`${root}/usr/bin/su`);
    await touch(`${root}/usr/bin/ls`);
    await touch(`${root}/usr/lib/polkit-1/polkit-agent-helper-1`);
    await Deno.chmod(`${root}/usr/bin/su`, 0o4755);
    await Deno.chmod(`${root}/usr/lib/polkit-1/polkit-agent-helper-1`, 0o4755);
    // Merged /usr: /bin is a link to usr/bin and must not list su twice.
    await Deno.symlink("usr/bin", `${root}/bin`);
    const facts = parseProbe(await runFn(root, "glibchit_setuid"));
    assertEquals(facts.setuidScanned, true);
    assertEquals(
      facts.setuid.map((s) => s.path).sort(),
      ["/usr/bin/su", "/usr/lib/polkit-1/polkit-agent-helper-1"],
    );
    const su = facts.setuid.find((s) => s.path === "/usr/bin/su")!;
    assertEquals(su.uid, Deno.uid());
    assertEquals(su.knownExploited, true);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("dpkg's status file gives libc6 per installed architecture", async () => {
  const root = await Deno.makeTempDir({ prefix: "glibchit-probe-" });
  try {
    await Deno.mkdir(`${root}/var/lib/dpkg`, { recursive: true });
    await Deno.writeTextFile(
      `${root}/var/lib/dpkg/status`,
      [
        "Package: libc6",
        "Status: install ok installed",
        "Architecture: arm64",
        "Version: 2.36-9+deb12u15",
        "",
        "Package: libc6",
        "Status: deinstall ok config-files",
        "Architecture: armhf",
        "Version: 2.36-9+deb12u3",
        "",
        "Package: libc-bin",
        "Status: install ok installed",
        "Version: 2.36-9+deb12u15",
        "",
        "Package: libc6",
        "Status: install ok installed",
        "Architecture: i386",
        "Version: 2.36-9+deb12u14",
      ].join("\n") + "\n",
    );
    const facts = parseProbe(await runFn(root, "glibchit_dpkg_status"));
    assertEquals(facts.pkgVersions, ["2.36-9+deb12u15", "2.36-9+deb12u14"]);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("without a usable find the scans report nothing, not none", async () => {
  const root = await Deno.makeTempDir({ prefix: "glibchit-probe-" });
  try {
    await Deno.mkdir(`${root}/usr/share/locale`, { recursive: true });
    const facts = parseProbe(
      await runFn(
        root,
        "glibchit_find_ok() { return 1; }\nglibchit_catalogs\nglibchit_setuid",
      ),
    );
    assertEquals(facts.scanToolMissing, true);
    assertEquals(facts.catalogCount, null);
    assertEquals(facts.setuidScanned, false);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("this machine's find passes the capability check", async () => {
  const res = await runArgv(
    ["sh", "-s"],
    10_000,
    `${PROBE_FUNCTIONS}\nglibchit_find_ok && echo ok`,
  );
  assertEquals(res.stdout, "ok");
});

Deno.test("a nested directory the scans cannot read marks them incomplete", async () => {
  if (Deno.uid() === 0) return; // root reads through the mode bits
  const root = await Deno.makeTempDir({ prefix: "glibchit-probe-" });
  const locked = [
    `${root}/usr/share/locale/de/LC_MESSAGES`,
    `${root}/usr/lib/secret`,
  ];
  try {
    await touch(`${root}/usr/share/locale/de/LC_MESSAGES/libc.mo`);
    await touch(`${root}/usr/lib/secret/helper`);
    await touch(`${root}/usr/bin/mine`);
    await Deno.chmod(`${root}/usr/bin/mine`, 0o4755);
    for (const d of locked) await Deno.chmod(d, 0o000);
    const facts = parseProbe(
      await runFn(root, "glibchit_catalogs\nglibchit_setuid"),
    );
    assertEquals(facts.catalogUnreadable, true);
    assertEquals(facts.setuidPartial, true);
    assertEquals(facts.setuidScanned, true);
    assertEquals(facts.setuid.map((s) => s.path), ["/usr/bin/mine"]);
  } finally {
    for (const d of locked) await Deno.chmod(d, 0o755);
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("dpkg-query instances kept only for config files are skipped", async () => {
  const bin = await Deno.makeTempDir({ prefix: "glibchit-bin-" });
  try {
    // A stand-in dpkg-query printing what the probe's format asks for.
    await Deno.writeTextFile(
      `${bin}/dpkg-query`,
      "#!/bin/sh\nprintf 'ii |2.39-0ubuntu8.13\\nrc |2.39-0ubuntu8.7\\nhi |2.39-0ubuntu8.12\\n'\n",
    );
    await Deno.chmod(`${bin}/dpkg-query`, 0o755);
    const facts = parseProbe(
      await runFn("", `PATH="${bin}:$PATH"\nglibchit_dpkg_query`),
    );
    // The held ("hi") instance is installed and counts; the "rc" one does not.
    assertEquals(facts.pkgVersions, ["2.39-0ubuntu8.13", "2.39-0ubuntu8.12"]);
  } finally {
    await Deno.remove(bin, { recursive: true });
  }
});

Deno.test("the probe asks dpkg-query for the status with the version", () => {
  assertStringIncludes(
    PROBE_SCRIPT,
    "-f '$''{db:Status-Abbrev}|$''{Version}\\n' libc6",
  );
});

Deno.test("distroless status.d files give libc6 without a Status field", async () => {
  const root = await Deno.makeTempDir({ prefix: "glibchit-probe-" });
  try {
    await Deno.mkdir(`${root}/var/lib/dpkg/status.d`, { recursive: true });
    // No trailing blank line: each file is its own stanza.
    await Deno.writeTextFile(
      `${root}/var/lib/dpkg/status.d/libc6`,
      "Package: libc6\nVersion: 2.36-9+deb12u15\nArchitecture: arm64",
    );
    await Deno.writeTextFile(
      `${root}/var/lib/dpkg/status.d/base-files`,
      "Package: base-files\nVersion: 12.4+deb12u12\n",
    );
    const facts = parseProbe(await runFn(root, "glibchit_dpkg_status"));
    assertEquals(facts.pkgVersions, ["2.36-9+deb12u15"]);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("package databases the scan does not read are named", async () => {
  for (
    const [dir, name] of [
      ["var/db/pkg", "portage"],
      ["nix/store", "nix"],
      ["var/db/xbps", "xbps"],
      ["var/lib/swupd", "swupd"],
      ["var/log/packages", "slackware"],
      ["usr/lib/sysimage/rpm", "rpm"],
    ]
  ) {
    const root = await Deno.makeTempDir({ prefix: "glibchit-probe-" });
    try {
      await Deno.mkdir(`${root}/${dir}`, { recursive: true });
      assertEquals((await runFn(root, "glibchit_pkg_db")).trim(), name, dir);
    } finally {
      await Deno.remove(root, { recursive: true });
    }
  }
  const empty = await Deno.makeTempDir({ prefix: "glibchit-probe-" });
  try {
    assertEquals((await runFn(empty, "glibchit_pkg_db")).trim(), "");
  } finally {
    await Deno.remove(empty, { recursive: true });
  }
});

Deno.test("setuid files not owned by root are capped at 20", async () => {
  const root = await Deno.makeTempDir({ prefix: "glibchit-probe-" });
  try {
    for (let i = 0; i < 25; i++) {
      await touch(`${root}/usr/bin/mine${i}`);
      await Deno.chmod(`${root}/usr/bin/mine${i}`, 0o4755);
    }
    const facts = parseProbe(await runFn(root, "glibchit_setuid"));
    if (Deno.uid() !== 0) assertEquals(facts.setuid.length, 20);
    assertEquals(facts.setuidScanned, true);
  } finally {
    await Deno.remove(root, { recursive: true });
  }
});

Deno.test("libc.so.6 is found whichever of the usual paths holds it", async () => {
  for (const path of ["lib/aarch64-linux-gnu", "usr/lib64", "lib"]) {
    const root = await Deno.makeTempDir({ prefix: "glibchit-probe-" });
    try {
      await touch(`${root}/${path}/libc.so.6`);
      const out = await runFn(root, "glibchit_has_libc6 && echo yes");
      assertEquals(out.trim(), "yes", path);
    } finally {
      await Deno.remove(root, { recursive: true });
    }
  }
  const empty = await Deno.makeTempDir({ prefix: "glibchit-probe-" });
  try {
    assertEquals(
      (await runFn(empty, "glibchit_has_libc6 || echo no")).trim(),
      "no",
    );
  } finally {
    await Deno.remove(empty, { recursive: true });
  }
});

Deno.test("the probe uses no local, which strict POSIX sh lacks", () => {
  assert(!/^\s*local\s/m.test(PROBE_SCRIPT));
});

Deno.test("the main probe clears an inherited GLIBCHIT_ROOT", () => {
  assert(PROBE_MAIN.trimStart().startsWith("GLIBCHIT_ROOT=\n"));
  assertEquals(PROBE_SCRIPT, PROBE_FUNCTIONS + PROBE_MAIN);
});

Deno.test("the whole probe runs to completion on this machine", async () => {
  const res = await runArgv(["sh", "-s"], 60_000, PROBE_SCRIPT);
  assertStringIncludes(res.stdout, "GLIBCHIT_DONE=1");
  const facts = parseProbe(res.stdout);
  assert(facts.uname.length > 0);
  assertEquals(facts.setuidScanned, true);
});
