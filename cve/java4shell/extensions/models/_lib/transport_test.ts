// Copyright (C) 2026 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version. See the LICENSE file.

import { assert, assertEquals } from "jsr:@std/assert@1.0.19";
import { directProbe, type Exec, type RunResult } from "./transport.ts";
import { analyze, parseProbe } from "./analysis.ts";

/** A fake container java: -version prints the banner, -XshowSettings the props. */
function fakeJava(vendor: string, version: string, osArch: string): Exec {
  return (argv: string[]): Promise<RunResult> => {
    const bin = argv[0];
    if (!/java$/.test(bin)) {
      return Promise.resolve({ stdout: "", stderr: "", exitCode: 127 });
    }
    if (argv.includes("-XshowSettings:properties")) {
      return Promise.resolve({
        stdout: "",
        stderr:
          `Property settings:\n    java.vendor = ${vendor}\n    java.version = ${version}\n    os.arch = ${osArch}\n    java.vm.name = OpenJDK 64-Bit Server VM\n`,
        exitCode: 0,
      });
    }
    return Promise.resolve({
      stdout: "",
      stderr: `openjdk version "${version}" 2026-01-20\n`,
      exitCode: 0,
    });
  };
}

Deno.test("directProbe emits ARCH before the JDK line so parseProbe keeps it", async () => {
  const out = await directProbe(
    fakeJava("Eclipse Adoptium", "21.0.5", "aarch64"),
    "img",
    ["/opt/java/openjdk/bin/java"],
  );
  // The anti-forgery rule drops an identity tag after the first non-identity
  // line, so ARCH must precede JDK in the output.
  assert(out.indexOf("ARCH|") < out.indexOf("JDK|"), "ARCH must precede JDK");
  const f = parseProbe(out);
  assertEquals(f.arch, "aarch64");
  assertEquals(f.cpuKnown, false);
  assertEquals(f.jdks.length, 1);
  assertEquals(f.jdks[0].javaVersion, "21.0.5");
});

Deno.test("directProbe result: an affected JDK on an unknown-flag arm container", async () => {
  const out = await directProbe(
    fakeJava("Eclipse Adoptium", "21.0.5", "aarch64"),
    "img",
    ["java"],
  );
  const s = analyze(parseProbe(out), "img", {
    inContainer: true,
    probe: "direct",
  });
  // arm64 → CPU not-affected even though flags are unreadable in a no-sh image.
  assertEquals(s.cpu.status, "not-affected");
  assertEquals(s.findings[0].verdict, "no-fix-released");
  assertEquals(s.findings[0].action, "rebuild-image");
});

Deno.test("directProbe on x86_64 with unreadable flags leaves the CPU unknown", async () => {
  const out = await directProbe(
    fakeJava("Eclipse Adoptium", "21.0.5", "amd64"),
    "img",
    ["java"],
  );
  const s = analyze(parseProbe(out), "img", {
    inContainer: true,
    probe: "direct",
  });
  assertEquals(s.cpu.status, "unknown");
  assertEquals(s.riskLevel, "medium");
});
