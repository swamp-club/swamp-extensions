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
import { assertEquals } from "@std/assert";
import {
  changeCounts,
  diffPackages,
  type ListedPackage,
  upgradeChanges,
} from "./package_changes.ts";
import type { Logger } from "./context.ts";

const p = (
  name: string,
  version: string,
  kind?: ListedPackage["kind"],
): ListedPackage => kind ? { name, version, kind } : { name, version };

Deno.test("diffPackages: one version to another is an upgrade, new and gone packages are installed and removed", () => {
  assertEquals(
    diffPackages(
      [p("zlib", "2"), p("acl", "1"), p("gone", "1"), p("same", "1")],
      [
        p("zlib", "1"),
        p("acl", "2"),
        p("new-b", "1"),
        p("new-a", "1"),
        p(
          "same",
          "1",
        ),
      ],
    ),
    {
      upgraded: [
        { name: "acl", from: "1", to: "2" },
        { name: "zlib", from: "2", to: "1" },
      ],
      installed: [
        { name: "new-a", version: "1" },
        { name: "new-b", version: "1" },
      ],
      removed: [{ name: "gone", version: "1" }],
    },
  );
});

Deno.test("diffPackages: identical listings change nothing", () => {
  const listing = [p("a", "1"), p("b", "2")];
  assertEquals(diffPackages(listing, [...listing].reverse()), {
    upgraded: [],
    installed: [],
    removed: [],
  });
});

Deno.test("diffPackages: a package keeping several versions is installed and removed, not guessed as upgraded", () => {
  assertEquals(
    diffPackages(
      [p("kernel-core.x86_64", "6.1-1"), p("kernel-core.x86_64", "6.2-1")],
      [p("kernel-core.x86_64", "6.2-1"), p("kernel-core.x86_64", "6.3-1")],
    ),
    {
      upgraded: [],
      installed: [{ name: "kernel-core.x86_64", version: "6.3-1" }],
      removed: [{ name: "kernel-core.x86_64", version: "6.1-1" }],
    },
  );
});

Deno.test("diffPackages: a kept keg reads as a new version installed", () => {
  assertEquals(
    diffPackages(
      [p("jq", "1.7", "formula")],
      [p("jq", "1.7", "formula"), p("jq", "1.7.1", "formula")],
    ),
    {
      upgraded: [],
      installed: [{ name: "jq", version: "1.7.1", kind: "formula" }],
      removed: [],
    },
  );
});

Deno.test("diffPackages: a formula and a cask with one name are separate packages", () => {
  assertEquals(
    diffPackages(
      [p("docker", "27.0", "formula"), p("docker", "4.30", "cask")],
      [p("docker", "27.1", "formula"), p("docker", "4.30", "cask")],
    ),
    {
      upgraded: [{ name: "docker", from: "27.0", to: "27.1", kind: "formula" }],
      installed: [],
      removed: [],
    },
  );
});

Deno.test("diffPackages: entries are sorted by name, then kind, then version", () => {
  const changes = diffPackages(
    [],
    [p("b", "1"), p("a", "2", "formula"), p("a", "1", "cask"), p("a", "1")],
  );
  assertEquals(changes.installed, [
    { name: "a", version: "1" },
    { name: "a", version: "1", kind: "cask" },
    { name: "a", version: "2", kind: "formula" },
    { name: "b", version: "1" },
  ]);
});

function logger(): Logger & { warnings: Record<string, unknown>[] } {
  const warnings: Record<string, unknown>[] = [];
  const none = () => {};
  return {
    warnings,
    debug: none,
    info: none,
    error: none,
    warn: (_m, props) => warnings.push(props ?? {}),
  };
}

Deno.test("upgradeChanges: a missing listing is null with a warning naming which", () => {
  const log = logger();
  assertEquals(upgradeChanges([], null, log, "apt", "web-1"), null);
  assertEquals(upgradeChanges(null, [], log, "apt", "web-1"), null);
  assertEquals(log.warnings.map((w) => w.when), ["after", "before"]);
  assertEquals(log.warnings[0].manager, "apt");
  assertEquals(changeCounts(null).upgraded, "unknown");
});

Deno.test("upgradeChanges: two listings give their difference and no warning", () => {
  const log = logger();
  const changes = upgradeChanges([p("a", "1")], [p("a", "2")], log, "apt", "h");
  assertEquals(changes?.upgraded, [{ name: "a", from: "1", to: "2" }]);
  assertEquals(log.warnings, []);
  assertEquals(changeCounts(changes), {
    upgraded: 1,
    installed: 0,
    removed: 0,
  });
});
