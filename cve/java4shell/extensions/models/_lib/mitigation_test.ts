// Copyright (C) 2026 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version. See the LICENSE file.

import { assert, assertEquals } from "jsr:@std/assert@1.0.19";
import { analyze, parseProbe } from "./analysis.ts";
import {
  affectedUnits,
  buildScript,
  type FileWriter,
  mitigateTarget,
  planMitigation,
  stopgapFlag,
} from "./mitigation.ts";
import type { RunResult } from "./transport.ts";
import type { Status } from "./schemas.ts";

const LINUX_X86 = [
  "HOSTNAME|web01",
  "UID|0",
  "ARCH|x86_64",
  "CPUKNOWN|1",
  "CPUFLAGS|avx512bw avx512vbmi",
  "OS|ID=ubuntu",
  "OS|VERSION_ID=24.04",
  "PROCSCOPE|all",
  "JDK|/opt/temurin-17/bin/java|upstream||Eclipse Adoptium|Temurin-17.0.9+9|17.0.9|OpenJDK Runtime Environment Temurin-17.0.9+9",
  "PROC|4242|java|tomcat.service|0|/opt/temurin-17/bin/java|UseAVX=3 UseBASE64Intrinsics=true|",
  "END|1",
].join("\n");

function statusFrom(probe: string): Status {
  return analyze(parseProbe(probe), "web01", {
    inContainer: false,
    probe: "sh",
  });
}

const opts = { restartServices: true, inContainer: false, searchPaths: [] };

Deno.test("stopgapFlag carries IgnoreUnrecognizedVMOptions so Java 8 still starts", () => {
  assert(stopgapFlag().includes("-XX:+IgnoreUnrecognizedVMOptions"));
  assert(stopgapFlag().includes("-XX:-UseBASE64Intrinsics"));
});

Deno.test("affectedUnits lists only the affected running JVM units", () => {
  const s = statusFrom(LINUX_X86);
  assertEquals(affectedUnits(s), ["tomcat.service"]);
  // A patched Oracle JVM's unit is not restarted.
  const patched = statusFrom(
    LINUX_X86.replace(
      "JDK|/opt/temurin-17/bin/java|upstream||Eclipse Adoptium|Temurin-17.0.9+9|17.0.9|OpenJDK Runtime Environment Temurin-17.0.9+9",
      'JDK|/opt/oracle-17/bin/java|upstream||Oracle Corporation||17.0.21.1|java version "17.0.21.1" Java(TM) SE Runtime Environment',
    ).replace(
      "/opt/temurin-17/bin/java|UseAVX",
      "/opt/oracle-17/bin/java|UseAVX",
    ),
  );
  assertEquals(affectedUnits(patched), []);
});

Deno.test("planMitigation: affected Linux host plans a per-service systemd stopgap", () => {
  const plan = planMitigation(statusFrom(LINUX_X86), opts);
  assertEquals(plan.outcome, "no-automatic-fix");
  assert(
    plan.steps.some((s) =>
      s.command.includes("tomcat.service.d/java4shell.conf")
    ),
  );
  assert(
    plan.steps.some((s) =>
      s.command.includes("systemctl restart -- tomcat.service")
    ),
  );
});

Deno.test("planMitigation: restartServices=false omits the restart step", () => {
  const plan = planMitigation(statusFrom(LINUX_X86), {
    ...opts,
    restartServices: false,
  });
  assert(plan.steps.some((s) => s.command.includes("java4shell.conf")));
  assertEquals(plan.steps.some((s) => s.command.includes("restart")), false);
});

Deno.test("planMitigation: nothing affected needs no mitigation", () => {
  const clean = statusFrom(
    [
      "HOSTNAME|h",
      "UID|0",
      "ARCH|x86_64",
      "CPUKNOWN|1",
      "CPUFLAGS|avx512vbmi",
      "PROCSCOPE|all",
      "JDK|/opt/jdk/bin/java|upstream||Oracle Corporation||17.0.21.1|Java(TM) SE Runtime Environment",
      "END|1",
    ].join("\n"),
  );
  assertEquals(planMitigation(clean, opts).outcome, "not-needed");
});

Deno.test("planMitigation: a container is reported for a rebuild", () => {
  const s = analyze(
    parseProbe(
      [
        "HOSTNAME|api",
        "INCONTAINER|1",
        "ARCH|x86_64",
        "CPUKNOWN|0",
        "PROCSCOPE|none",
        "JDK|/opt/java/openjdk/bin/java|container||Eclipse Adoptium|Temurin-21.0.5|21.0.5|OpenJDK Runtime Environment",
        "END|1",
      ].join("\n"),
    ),
    "api",
    { inContainer: true, probe: "direct" },
  );
  const plan = planMitigation(s, { ...opts, inContainer: true });
  assertEquals(plan.outcome, "rebuild-image");
  assert(plan.notes.some((n) => /rebuild/i.test(n)));
});

Deno.test("buildScript uses a systemd drop-in, not /etc/profile.d, and quotes the unit", () => {
  const text = buildScript(statusFrom(LINUX_X86), true);
  assert(text.includes("/etc/systemd/system/tomcat.service.d/java4shell.conf"));
  assert(text.includes('Environment="JAVA_TOOL_OPTIONS='));
  assert(text.includes("-XX:+IgnoreUnrecognizedVMOptions"));
  assert(text.includes("systemctl daemon-reload"));
  assert(text.includes("systemctl restart -- tomcat.service"));
  // Verify checks the service JVM via jcmd, not a fresh shell JVM.
  assert(text.includes("MainPID"));
  assert(text.includes("VM.flags"));
  // The broken profile.d mechanism is gone.
  assertEquals(text.includes("/etc/profile.d"), false);
});

Deno.test("buildScript includes step 3 even when no systemd unit is found", () => {
  // An affected JDK on disk but no running JVM with a unit: affectedUnits empty.
  const noUnit = statusFrom(
    [
      "HOSTNAME|h",
      "UID|0",
      "ARCH|x86_64",
      "CPUKNOWN|1",
      "CPUFLAGS|avx512vbmi",
      "OS|ID=ubuntu",
      "PROCSCOPE|all",
      "JDK|/opt/temurin-17/bin/java|upstream||Eclipse Adoptium|Temurin-17.0.9+9|17.0.9|OpenJDK Runtime Environment Temurin-17.0.9+9",
      "END|1",
    ].join("\n"),
  );
  const text = buildScript(noUnit, true);
  assert(text.includes("# 2."));
  assert(text.includes("# 3."), "step 3 must not be skipped");
  assert(text.includes("# 4."));
});

// --- mitigateTarget never changes the host ----------------------------------

function fakeRunner(probe: string) {
  const calls: string[] = [];
  const run = (command: string): Promise<RunResult> => {
    calls.push(command);
    if (command.includes("CPUKNOWN")) {
      return Promise.resolve({ stdout: probe, stderr: "", exitCode: 0 });
    }
    return Promise.resolve({ stdout: "", stderr: "", exitCode: 0 });
  };
  return { run, calls };
}

function nullLog(): FileWriter {
  return {
    writeLine: () => Promise.resolve(),
    finalize: () => Promise.resolve(),
  };
}

Deno.test("mitigateTarget scans and plans but runs no mutation command", async () => {
  const { run, calls } = fakeRunner(LINUX_X86);
  const { status } = await mitigateTarget(run, null, "web01", opts, nullLog());
  assertEquals(status.mitigation?.outcome, "no-automatic-fix");
  // Only the probe ran; the host was never changed.
  assertEquals(calls.length, 1);
  assert(status.mitigation?.script?.text.includes("java4shell.conf"));
  assert((status.mitigation?.steps.length ?? 0) > 0);
});
