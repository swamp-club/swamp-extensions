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

import { assertEquals, assertStringIncludes } from "jsr:@std/assert@1.0.19";
import {
  elMinor,
  rebuildBase,
  type TrackerInput,
  trackerVerdict,
} from "./tracker.ts";
import {
  compareDebVersions,
  compareDotted,
  compareRpmVersions,
} from "./versions.ts";

const deb = (
  id: string,
  versionId: string,
  codename: string,
  v: string,
): TrackerInput => ({
  id,
  versionId,
  codename,
  pkgManager: "dpkg",
  pkgVersions: [v],
});
const rpm = (id: string, versionId: string, ...v: string[]): TrackerInput => ({
  id,
  versionId,
  codename: "",
  pkgManager: "rpm",
  pkgVersions: v,
});

Deno.test("version comparers order glibc package releases", () => {
  assertEquals(
    compareDebVersions("2.36-9+deb12u14", "2.36-9+deb12u15") < 0,
    true,
  );
  assertEquals(compareDebVersions("2.39-0ubuntu8.13", "2.39-0ubuntu8.13"), 0);
  assertEquals(
    compareDebVersions("2.39-0ubuntu8.7", "2.39-0ubuntu8.13") < 0,
    true,
  );
  assertEquals(
    compareRpmVersions("2.34-290.el9_9.1", "2.34-290.el9_9.2") < 0,
    true,
  );
  assertEquals(
    compareRpmVersions("2.34-300.el9", "2.34-290.el9_9.2") > 0,
    true,
  );
  assertEquals(
    compareRpmVersions("2.38-slfo.1.1_11.1", "2.38-slfo.1.1_12.1") < 0,
    true,
  );
  assertEquals(compareDotted("2.45", "2.45") >= 0, true);
  assertEquals(compareDotted("2.44", "2.45") < 0, true);
});

Deno.test("Debian is graded per release, by codename or VERSION_ID", () => {
  assertEquals(
    trackerVerdict(deb("debian", "12", "bookworm", "2.36-9+deb12u14")).patch,
    "unpatched",
  );
  assertEquals(
    trackerVerdict(deb("debian", "12", "bookworm", "2.36-9+deb12u15")).patch,
    "patched",
  );
  // No VERSION_CODENAME: the VERSION_ID decides the release.
  assertEquals(
    trackerVerdict(deb("debian", "13", "", "2.41-12+deb13u6")).patch,
    "patched",
  );
  // Testing and sid report the testing codename and no VERSION_ID.
  assertEquals(
    trackerVerdict(deb("debian", "", "forky", "2.44-5")).patch,
    "unpatched",
  );
  assertEquals(
    trackerVerdict(deb("debian", "", "forky", "2.44-7")).patch,
    "patched",
  );
});

Deno.test("Debian 11 has no tracker entry, so it is unknown", () => {
  const r = trackerVerdict(deb("debian", "11", "bullseye", "2.31-13+deb11u13"));
  assertEquals(r.patch, "unknown");
  assertStringIncludes(r.reason, "bullseye");
});

Deno.test("Ubuntu releases with a fix compare; older ones have none", () => {
  assertEquals(
    trackerVerdict(deb("ubuntu", "24.04", "noble", "2.39-0ubuntu8.12")).patch,
    "unpatched",
  );
  assertEquals(
    trackerVerdict(deb("ubuntu", "22.04", "jammy", "2.35-0ubuntu3.19")).patch,
    "patched",
  );
  assertEquals(
    trackerVerdict(deb("ubuntu", "20.04", "focal", "2.31-0ubuntu9.18")).patch,
    "unpatched",
  );
  // An Ubuntu Pro build may carry a fix the archive does not list.
  assertEquals(
    trackerVerdict(deb("ubuntu", "20.04", "focal", "2.31-0ubuntu9.18+esm1"))
      .patch,
    "unknown",
  );
  assertEquals(
    trackerVerdict(deb("ubuntu", "25.10", "questing", "2.42-0ubuntu3")).patch,
    "unknown",
  );
});

Deno.test("RHEL compares per major and leaves EUS streams unknown", () => {
  assertEquals(
    trackerVerdict(rpm("rhel", "9.9", "2.34-290.el9_9.2")).patch,
    "patched",
  );
  assertEquals(
    trackerVerdict(rpm("rhel", "9.9", "2.34-290.el9_9.1")).patch,
    "unpatched",
  );
  assertEquals(
    trackerVerdict(rpm("rhel", "8.10", "2.28-251.el8_10.40")).patch,
    "unpatched",
  );
  assertEquals(
    trackerVerdict(rpm("rhel", "10.3", "2.39-147.el10_3.2")).patch,
    "patched",
  );
  // A host pinned to 9.6 with a 9.6 build: Red Hat has no 9.6 fix listed.
  assertEquals(
    trackerVerdict(rpm("rhel", "9.6", "2.34-168.el9_6.20")).patch,
    "unknown",
  );
  // A 9.9 host still carrying a 9.6 build is simply behind.
  assertEquals(
    trackerVerdict(rpm("rhel", "9.9", "2.34-168.el9_6.20")).patch,
    "unpatched",
  );
  assertEquals(
    trackerVerdict(rpm("rhel", "7.9", "2.17-326.el7_9.3")).patch,
    "unpatched",
  );
  assertEquals(elMinor("2.34-290.el9_9.2"), 9);
  assertEquals(elMinor("2.34-300.el9"), null);
});

Deno.test("RHEL rebuilds are patched at Red Hat's release, else unknown", () => {
  assertEquals(
    trackerVerdict(rpm("rocky", "9.9", "2.34-290.el9_9.2")).patch,
    "patched",
  );
  assertEquals(
    trackerVerdict(rpm("almalinux", "8.10", "2.28-251.el8_10.55.alma.1")).patch,
    "patched",
  );
  assertEquals(
    trackerVerdict(rpm("rocky", "9.9", "2.34-290.el9_9.1")).patch,
    "unknown",
  );
  assertEquals(
    trackerVerdict(rpm("centos", "9", "2.34-300.el9")).patch,
    "unknown",
  );
  assertEquals(
    trackerVerdict(rpm("centos", "7", "2.17-326.el7_9.3")).patch,
    "unpatched",
  );
});

Deno.test("the lowest of several architectures is graded", () => {
  assertEquals(
    trackerVerdict(
      rpm("amzn", "2", "2.26-64.amzn2.0.9", "2.26-64.amzn2.0.8"),
    ).patch,
    "unpatched",
  );
  assertEquals(
    trackerVerdict(rpm("amzn", "2023", "2.34-231.amzn2023.0.8")).patch,
    "patched",
  );
});

Deno.test("SUSE releases compare against their advisories", () => {
  assertEquals(
    trackerVerdict(rpm("sles", "15.7", "2.38-150600.14.67.1")).patch,
    "patched",
  );
  assertEquals(
    trackerVerdict(rpm("sles", "15.6", "2.38-150600.14.64.1")).patch,
    "unpatched",
  );
  assertEquals(
    trackerVerdict(rpm("sles_sap", "15.6", "2.38-150600.14.67.1")).patch,
    "patched",
  );
  assertEquals(
    trackerVerdict(rpm("opensuse-leap", "15.6", "2.38-150600.14.67.1")).patch,
    "patched",
  );
  assertEquals(
    trackerVerdict(rpm("sle-micro", "5.5", "2.31-150300.116.1")).patch,
    "unpatched",
  );
  assertEquals(
    trackerVerdict(rpm("sl-micro", "6.1", "2.38-slfo.1.1_12.1")).patch,
    "patched",
  );
  assertEquals(
    trackerVerdict(rpm("sles", "16.0", "2.40-160000.3.1")).patch,
    "unpatched",
  );
});

Deno.test("an untracked distribution or unreadable package is unknown", () => {
  assertEquals(
    trackerVerdict(rpm("fedora", "45", "2.42-9.fc45")).patch,
    "unknown",
  );
  assertEquals(trackerVerdict(rpm("rhel", "9.9")).patch, "unknown");
  assertEquals(
    trackerVerdict({
      id: "arch",
      versionId: "",
      codename: "",
      pkgManager: "pacman",
      pkgVersions: ["2.42+r17-1"],
    }).patch,
    "unknown",
  );
});

Deno.test("Oracle Linux's inserted .0.N does not make an unfixed build patched", () => {
  // 2.28-251.0.1.el8_10.54 rebuilds Red Hat's unfixed 2.28-251.el8_10.54.
  assertEquals(
    trackerVerdict(rpm("ol", "8.10", "2.28-251.0.1.el8_10.54")).patch,
    "unknown",
  );
  assertEquals(
    trackerVerdict(rpm("ol", "8.10", "2.28-251.0.1.el8_10.55")).patch,
    "patched",
  );
  assertEquals(
    trackerVerdict(rpm("ol", "9.9", "2.34-290.0.1.el9_9.1")).patch,
    "unknown",
  );
  assertEquals(rebuildBase("2.28-251.0.1.el8_10.54"), "2.28-251.el8_10.54");
  assertEquals(
    rebuildBase("2.28-251.el8_10.55.alma.1"),
    "2.28-251.el8_10.55.alma.1",
  );
});
