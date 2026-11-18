// Copyright (C) 2026 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version. See the LICENSE file.

import { assert, assertEquals, assertThrows } from "jsr:@std/assert@1.0.19";
import { assertSafePosixPaths, buildShProbe, shQuote } from "./probe_sh.ts";

Deno.test("shQuote leaves safe words alone and quotes the rest", () => {
  assertEquals(shQuote("/usr/lib/jvm/temurin-17"), "/usr/lib/jvm/temurin-17");
  assertEquals(shQuote("a b"), "'a b'");
  assertEquals(shQuote("it's"), "'it'\\''s'");
});

Deno.test("assertSafePosixPaths rejects relative paths and newlines", () => {
  assertSafePosixPaths(["/srv", "/opt/apps"]);
  assertThrows(
    () => assertSafePosixPaths(["relative"]),
    Error,
    "absolute path",
  );
  assertThrows(() => assertSafePosixPaths(["/a\nb"]), Error, "absolute path");
});

Deno.test("buildShProbe includes the CPU gate, the trust guard and the sections", () => {
  const p = buildShProbe(["/srv"]);
  // CPU detection on both Linux and macOS.
  assert(p.includes("/proc/cpuinfo"));
  assert(p.includes("machdep.cpu.leaf7_features"));
  assert(p.includes("avx512"));
  // Never runs an untrusted binary.
  assert(p.includes("trusted()"));
  assert(p.includes("if ! trusted"));
  // The sections the parser consumes.
  for (const tag of ["HOSTNAME|", "ARCH|", "CPUKNOWN|", "PROCSCOPE|", "END|"]) {
    assert(p.includes(tag), `probe should emit ${tag}`);
  }
  // It clears the option env vars so they cannot change java -version output.
  assert(p.includes("unset JAVA_TOOL_OPTIONS"));
  // The search path is quoted into the script.
  assert(p.includes("/srv"));
});

Deno.test("buildShProbe refuses an unsafe search path", () => {
  assertThrows(() => buildShProbe(["../etc"]), Error, "absolute path");
});
