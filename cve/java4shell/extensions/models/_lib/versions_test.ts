// Copyright (C) 2026 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version. See the LICENSE file.

import { assertEquals } from "jsr:@std/assert@1.0.19";
import {
  compareDebVersions,
  compareDotted,
  parseJavaVersion,
} from "./versions.ts";

Deno.test("parseJavaVersion: modern feature strings", () => {
  assertEquals(parseJavaVersion('"17.0.9"'), {
    raw: "17.0.9",
    major: 17,
    feature: "17.0.9",
    update: null,
  });
  assertEquals(parseJavaVersion("21.0.13")?.major, 21);
  assertEquals(parseJavaVersion("25.0.5+9")?.feature, "25.0.5");
  assertEquals(parseJavaVersion("27")?.major, 27);
  assertEquals(parseJavaVersion("17.0.21.1")?.feature, "17.0.21.1");
});

Deno.test("parseJavaVersion: legacy 1.x scheme maps to major and update", () => {
  const v = parseJavaVersion("1.8.0_401");
  assertEquals(v?.major, 8);
  assertEquals(v?.feature, "8u401");
  assertEquals(v?.update, 401);
  assertEquals(parseJavaVersion("1.7.0_80")?.major, 7);
});

Deno.test("parseJavaVersion: junk returns null", () => {
  assertEquals(parseJavaVersion(""), null);
  assertEquals(parseJavaVersion("not a version"), null);
});

Deno.test("compareDotted: orders Java builds, padding missing parts", () => {
  // The Oracle fix sits one component above the GA build.
  assertEquals(compareDotted("17.0.21", "17.0.21.1") < 0, true);
  assertEquals(compareDotted("17.0.21.1", "17.0.21.1"), 0);
  assertEquals(compareDotted("17.0.22", "17.0.21.1") > 0, true);
  assertEquals(compareDotted("17.0.5", "17.0.6") < 0, true);
  assertEquals(compareDotted("21.0.13.1", "21.0.13") > 0, true);
});

Deno.test("compareDebVersions: distro package ordering", () => {
  assertEquals(
    compareDebVersions("17.0.9+9-1ubuntu1", "17.0.21+9-1ubuntu1") < 0,
    true,
  );
  assertEquals(compareDebVersions("1:8u401-1", "1:8u402-1") < 0, true);
});
