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
import { analyze, parseProbe, type TargetKind } from "./analysis.ts";
import { StatusSchema } from "./schemas.ts";

/** Builds probe stdout; repeated keys (PKG_VERSION, CATALOG, SETUID) go in lists. */
function probe(
  kv: Record<string, string>,
  lists: Record<string, string[]> = {},
): string {
  const lines = Object.entries(kv).map(([k, v]) => `GLIBCHIT_${k}=${v}`);
  for (const [k, vs] of Object.entries(lists)) {
    for (const v of vs) lines.push(`GLIBCHIT_${k}=${v}`);
  }
  lines.push("GLIBCHIT_DONE=1");
  return lines.join("\n");
}

const UBUNTU = {
  HOSTNAME: "box",
  UNAME: "Linux",
  UID: "1000",
  OS_ID: "ubuntu",
  OS_VER: "24.04",
  OS_CODENAME: "noble",
  OS_PRETTY: "Ubuntu 24.04.3 LTS",
  CONTAINER: "no",
  NNP: "0",
  LIBC: "glibc",
  GLIBC_VERSION: "2.39",
  PKG_MANAGER: "dpkg",
  CATALOG_COUNT: "2",
  CATALOG_UNREADABLE: "no",
  SETUID_SCAN: "ok",
};
const LISTS = {
  PKG_VERSION: ["2.39-0ubuntu8.12"],
  CATALOG: [
    "libc|/usr/share/locale-langpack/de/LC_MESSAGES/libc.mo",
    "util-linux|/usr/share/locale-langpack/de/LC_MESSAGES/util-linux.mo",
  ],
  SETUID: ["/usr/bin/su|0", "/usr/bin/sudo|0", "/usr/bin/fusermount3|0"],
};

function grade(
  kv: Record<string, string>,
  lists: Record<string, string[]> = LISTS,
  targetKind: TargetKind = "local",
) {
  const s = analyze(parseProbe(probe(kv, lists)), {
    target: "box",
    targetKind,
  });
  StatusSchema.parse(s);
  return s;
}

Deno.test("unpatched glibc with translations and setuid su is vulnerable", () => {
  const s = grade(UBUNTU);
  assertEquals(s.verdict, "vulnerable");
  assertEquals(s.riskLevel, "high");
  assertEquals(s.action, "upgrade");
  assertEquals(s.patchState, "unpatched");
  assertEquals(s.distroFixedVersion, "2.39-0ubuntu8.13");
  assertEquals(s.translationDomains, ["libc", "util-linux"]);
  assertEquals(s.setuidPrograms.filter((p) => p.knownExploited).length, 2);
  assert(s.recommendations.some((r) => r.includes("apt-get")));
  assert(s.stopgaps.length > 0);
});

Deno.test("the distribution's fixed release is not vulnerable", () => {
  const s = grade(UBUNTU, { ...LISTS, PKG_VERSION: ["2.39-0ubuntu8.13"] });
  assertEquals(s.verdict, "not-vulnerable");
  assertEquals(s.riskLevel, "none");
  assertEquals(s.action, "none");
  assertEquals(s.recommendations, []);
});

Deno.test("glibc 2.45 upstream is patched on any distribution", () => {
  const s = grade(
    {
      ...UBUNTU,
      OS_ID: "arch",
      OS_VER: "",
      PKG_MANAGER: "pacman",
      GLIBC_VERSION: "2.45",
    },
    { ...LISTS, PKG_VERSION: ["2.45+r3-1"] },
  );
  assertEquals(s.patchState, "patched");
  assertEquals(s.verdict, "not-vulnerable");
});

Deno.test("no translation catalogs: not exploitable, still told to update", () => {
  const s = grade(
    { ...UBUNTU, CATALOG_COUNT: "0" },
    { ...LISTS, CATALOG: [] },
  );
  assertEquals(s.verdict, "not-vulnerable");
  assertEquals(s.riskLevel, "low");
  assertEquals(s.action, "upgrade");
  assertEquals(s.translations, "no");
  assertStringIncludes(s.summary, "no translations installed");
  assert(s.reasons.some((r) => r.includes("language pack")));
});

Deno.test("an unreadable locale directory is never read as no translations", () => {
  const s = grade(
    { ...UBUNTU, CATALOG_COUNT: "0", CATALOG_UNREADABLE: "yes" },
    { ...LISTS, CATALOG: [] },
  );
  assertEquals(s.translations, "unknown");
  assertEquals(s.verdict, "unknown");
});

Deno.test("no setuid-root program: not exploitable", () => {
  const s = grade(UBUNTU, { ...LISTS, SETUID: ["/usr/local/bin/mine|1000"] });
  assertEquals(s.setuidRoot, "no");
  assertEquals(s.verdict, "not-vulnerable");
});

Deno.test("a probe that never finished the setuid scan is unknown", () => {
  const { SETUID_SCAN: _, ...rest } = UBUNTU;
  const s = grade(rest, { ...LISTS, SETUID: [] });
  assertEquals(s.setuidRoot, "unknown");
  assertEquals(s.verdict, "unknown");
});

Deno.test("Amazon Linux 2 is too old for the technique but gets the fix", () => {
  const s = grade(
    {
      ...UBUNTU,
      OS_ID: "amzn",
      OS_VER: "2",
      OS_CODENAME: "",
      PKG_MANAGER: "rpm",
      GLIBC_VERSION: "2.26",
    },
    { ...LISTS, PKG_VERSION: ["2.26-64.amzn2.0.8"] },
  );
  assertEquals(s.techniqueApplies, "no");
  assertEquals(s.verdict, "not-vulnerable");
  assertEquals(s.riskLevel, "low");
  assert(s.recommendations.some((r) => r.includes("ALAS2-2026-4212")));
});

Deno.test("musl is not affected", () => {
  const s = grade({
    UNAME: "Linux",
    OS_ID: "alpine",
    LIBC: "musl",
    PKG_MANAGER: "apk",
  }, {});
  assertEquals(s.verdict, "not-vulnerable");
  assertEquals(s.riskLevel, "none");
});

Deno.test("a non-Linux machine has no glibc", () => {
  const s = grade(
    { UNAME: "Darwin", LIBC: "unknown", PKG_MANAGER: "none" },
    {},
  );
  assertEquals(s.libc, "other");
  assertEquals(s.patchState, "not-applicable");
  assertEquals(s.verdict, "not-vulnerable");
});

Deno.test("Linux with no identifiable libc is unknown", () => {
  const s = grade({ UNAME: "Linux", LIBC: "unknown", PKG_MANAGER: "none" }, {});
  assertEquals(s.verdict, "unknown");
  assertEquals(s.action, "investigate");
});

Deno.test("an untracked release with every precondition is unknown, not clean", () => {
  const s = grade(
    {
      ...UBUNTU,
      OS_ID: "fedora",
      OS_VER: "45",
      PKG_MANAGER: "rpm",
      GLIBC_VERSION: "2.42",
    },
    { ...LISTS, PKG_VERSION: ["2.42-9.fc45"] },
  );
  assertEquals(s.patchState, "unknown");
  assertEquals(s.verdict, "unknown");
  assertEquals(s.action, "investigate");
  assert(s.notChecked.some((n) => n.includes("fix")));
});

Deno.test("a source build without a package manager is graded by version", () => {
  const s = grade({ ...UBUNTU, PKG_MANAGER: "none", GLIBC_VERSION: "2.40" }, {
    ...LISTS,
    PKG_VERSION: [],
  });
  assertEquals(s.patchState, "unpatched");
  assertEquals(s.verdict, "vulnerable");
});

Deno.test("a container with no-new-privileges is not exploitable", () => {
  const s = grade({ ...UBUNTU, NNP: "1" }, LISTS, "container");
  assertEquals(s.noNewPrivs, "yes");
  assertEquals(s.verdict, "not-vulnerable");
  assertEquals(s.action, "rebuild-image");
});

Deno.test("a container without no-new-privileges is vulnerable and rebuilt", () => {
  const s = grade(UBUNTU, LISTS, "container");
  assertEquals(s.verdict, "vulnerable");
  assertEquals(s.action, "rebuild-image");
  assert(s.stopgaps.some((g) => g.includes("no-new-privileges")));
});

Deno.test("an image scan ignores the probe's own no-new-privileges", () => {
  const s = grade({ ...UBUNTU, NNP: "1" }, LISTS, "image");
  assertEquals(s.verdict, "vulnerable");
  assert(s.notChecked.some((n) => n.includes("no-new-privileges")));
});

Deno.test("the lowest installed package is reported", () => {
  const s = grade(
    {
      ...UBUNTU,
      OS_ID: "amzn",
      OS_VER: "2023",
      PKG_MANAGER: "rpm",
      GLIBC_VERSION: "2.34",
    },
    {
      ...LISTS,
      PKG_VERSION: ["2.34-231.amzn2023.0.8", "2.34-231.amzn2023.0.7"],
    },
  );
  assertEquals(s.pkgVersion, "2.34-231.amzn2023.0.7");
  assertEquals(s.patchState, "unpatched");
});

Deno.test("an rpm database without rpm is unknown, not graded by version", () => {
  const s = grade(
    {
      ...UBUNTU,
      OS_ID: "rhel",
      OS_VER: "9.9",
      PKG_MANAGER: "none",
      PKG_DB: "rpm",
      GLIBC_VERSION: "2.34",
    },
    { ...LISTS, PKG_VERSION: [] },
  );
  assertEquals(s.patchState, "unknown");
  assertEquals(s.verdict, "unknown");
});

Deno.test("a target without a usable find is unknown, not clean", () => {
  const { SETUID_SCAN: _s, CATALOG_COUNT: _c, ...rest } = UBUNTU;
  const s = grade({ ...rest, SCAN_TOOL: "missing" }, {
    PKG_VERSION: LISTS.PKG_VERSION,
  });
  assertEquals(s.translations, "unknown");
  assertEquals(s.setuidRoot, "unknown");
  assertEquals(s.verdict, "unknown");
  assert(s.notChecked.some((n) => n.includes("find is not installed")));
});

Deno.test("a partial setuid scan with no setuid-root program found is unknown", () => {
  const s = grade({ ...UBUNTU, SETUID_SCAN: "partial" }, {
    ...LISTS,
    SETUID: ["/usr/local/bin/mine|1000"],
  });
  assertEquals(s.setuidRoot, "unknown");
  assertEquals(s.verdict, "unknown");
  assert(s.notChecked.some((n) => n.includes("scan as root")));
});

Deno.test("a partial setuid scan that found su still counts it", () => {
  const s = grade({ ...UBUNTU, SETUID_SCAN: "partial" });
  assertEquals(s.setuidRoot, "yes");
  assertEquals(s.verdict, "vulnerable");
});

Deno.test("an unread package database means unknown, never graded by version", () => {
  for (const db of ["nix", "portage", "xbps", "rpm"]) {
    const s = grade(
      {
        ...UBUNTU,
        OS_ID: "gentoo",
        OS_VER: "2.17",
        PKG_MANAGER: "none",
        PKG_DB: db,
        GLIBC_VERSION: "2.40",
      },
      { ...LISTS, PKG_VERSION: [] },
    );
    assertEquals(s.patchState, "unknown", db);
    assert(s.reasons.some((r) => r.includes(db)), db);
  }
});

Deno.test("a local scan inside a no-new-privileges container says what it did not check", () => {
  const s = grade({ ...UBUNTU, CONTAINER: "yes", NNP: "1" });
  assertEquals(s.verdict, "vulnerable");
  assert(
    s.notChecked.some((n) => n.includes("every process in this container")),
  );
});

Deno.test("the reported package is the one graded on Oracle Linux", () => {
  const s = grade(
    {
      ...UBUNTU,
      OS_ID: "ol",
      OS_VER: "8.10",
      PKG_MANAGER: "rpm",
      GLIBC_VERSION: "2.28",
    },
    {
      ...LISTS,
      PKG_VERSION: ["2.28-251.0.1.el8_10.55", "2.28-251.0.9.el8_10.54"],
    },
  );
  // Plain rpm order would pick .0.1.el8_10.55; Red Hat's terms pick .54.
  assertEquals(s.pkgVersion, "2.28-251.0.9.el8_10.54");
  assertEquals(s.patchState, "unknown");
});

Deno.test("unscannable advice fits the kind of target", () => {
  const facts = parseProbe("");
  const image = analyze(facts, {
    target: "x",
    targetKind: "image",
    unscannable: "no sh",
  });
  const container = analyze(facts, {
    target: "x",
    targetKind: "container",
    unscannable: "no sh",
  });
  assert(image.notChecked[0].includes("debug variant"));
  assert(container.notChecked[0].includes("the image this container runs"));
  assertEquals(container.verdict, "unknown");
});
