// Copyright (C) 2026 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version. See the LICENSE file.

import { assert } from "jsr:@std/assert@1.0.19";
import { buildWindowsProbe } from "./probe_windows.ts";

Deno.test("buildWindowsProbe emits the identity, CPU gate and java sections", () => {
  const p = buildWindowsProbe([]);
  // Identity and OS.
  assert(p.includes("HOSTNAME|"));
  assert(p.includes("OS|ID=windows"));
  assert(p.includes("ARCH|"));
  // The CPU gate uses the .NET AVX-512 VBMI intrinsic, with a PS 5.1 fallback.
  assert(p.includes("Avx512Vbmi"));
  assert(
    p.includes("CPUKNOWN|0"),
    "must fall back to unknown without the type",
  );
  // JDK discovery reads the release file and version resource, never runs java.
  assert(p.includes("IMPLEMENTOR"));
  assert(p.includes("JAVA_VERSION"));
  assert(p.includes("java.exe"));
  assert(!p.includes("-version"), "must not run java for a version");
  // Running JVMs and listeners and a terminator.
  assert(p.includes("PROC|"));
  assert(p.includes("LISTEN|"));
  assert(p.includes("PROCSCOPE|"));
  assert(p.includes("END|1"));
  // Vendor install roots are searched.
  assert(p.includes("Eclipse Adoptium"));
  assert(p.includes("Amazon Corretto"));
  // The JDK home must not clobber PowerShell's read-only $HOME.
  assert(p.includes("$jhome"));
  assert(!/\$home\b/i.test(p), "must not assign to the read-only $HOME");
  // Listeners match the *:0 foreign address, not the localized state string.
  assert(!p.includes("LISTENING"), "must not depend on a localized state word");
});
