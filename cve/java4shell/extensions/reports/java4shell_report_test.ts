// Copyright (C) 2026 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version. See the LICENSE file.

import {
  assert,
  assertEquals,
  assertStringIncludes,
} from "jsr:@std/assert@1.0.19";
import { analyze, parseProbe } from "../models/_lib/analysis.ts";
import { planMitigation } from "../models/_lib/mitigation.ts";
import type { Status } from "../models/_lib/schemas.ts";
import { report } from "./java4shell_report.ts";

const VULN = analyze(
  parseProbe(
    [
      "HOSTNAME|web01",
      "UID|0",
      "ARCH|x86_64",
      "CPUKNOWN|1",
      "CPUFLAGS|avx512bw avx512vbmi",
      "OS|ID=ubuntu",
      "PROCSCOPE|all",
      "JDK|/opt/temurin-17/bin/java|upstream||Eclipse Adoptium|Temurin-17.0.9+9|17.0.9|OpenJDK Runtime Environment Temurin-17.0.9+9",
      "LSOF|java|4242|*:8080",
      "END|1",
    ].join("\n"),
  ),
  "web01",
  { inContainer: false, probe: "sh" },
);

const CLEAN = analyze(
  parseProbe(
    [
      "HOSTNAME|arm01",
      "UID|0",
      "ARCH|arm64",
      "CPUKNOWN|1",
      "PROCSCOPE|all",
      "END|1",
    ].join("\n"),
  ),
  "arm01",
  { inContainer: false, probe: "sh" },
);

const CORRETTO_PATCHED = analyze(
  parseProbe(
    [
      "HOSTNAME|c01",
      "UID|0",
      "ARCH|x86_64",
      "CPUKNOWN|1",
      "CPUFLAGS|avx512bw avx512vbmi",
      "OS|ID=amzn",
      "PROCSCOPE|all",
      "JDK|/usr/lib/jvm/java-17-amazon-corretto/bin/java|distro|java-17-amazon-corretto|Amazon.com Inc.|Corretto-17.0.21.1.2|17.0.21.1|OpenJDK Runtime Environment Corretto-17.0.21.1.2",
      "END|1",
    ].join("\n"),
  ),
  "c01",
  { inContainer: false, probe: "sh" },
);

Deno.test("scan footer names the shipped vendors from the snapshot, never processes", async () => {
  // Footer is advisory-level (Oracle + Corretto shipped), independent of the
  // scan, so a running JVM finding can never be listed as a "vendor".
  const withProc = analyze(
    parseProbe(
      [
        "HOSTNAME|p01",
        "UID|0",
        "ARCH|x86_64",
        "CPUKNOWN|1",
        "CPUFLAGS|avx512vbmi",
        "PROCSCOPE|all",
        'JDK|/usr/java/jdk-17/bin/java|upstream||Oracle Corporation||17.0.21.1|java version "17.0.21.1" Java(TM) SE Runtime Environment',
        "PROC|4242|java|t.service|0|/usr/java/jdk-17/bin/java|UseAVX=3|0",
        "END|1",
      ].join("\n"),
    ),
    "p01",
    { inContainer: false, probe: "sh" },
  );
  const out = await report.execute(
    fakeContext([withProc, CORRETTO_PATCHED], "scanFleet"),
  );
  assertStringIncludes(
    out.markdown,
    "Amazon Corretto and Oracle JDK have shipped fixed CPU builds",
  );
  // A running process is never named as a vendor.
  assertEquals(out.markdown.includes("JVM pid 4242 have shipped"), false);
  // Even a scan with no patched finding still names the shipped vendors.
  const cleanOut = await report.execute(fakeContext([CLEAN], "scan"));
  assertStringIncludes(
    cleanOut.markdown,
    "Amazon Corretto and Oracle JDK have shipped",
  );
});

function fakeContext(results: Status[], methodName: string) {
  const handles = results.map((_r, i) => ({
    specName: "status",
    name: `h${i}`,
    version: "1",
  }));
  return {
    modelType: "@swamp/cve/java4shell",
    modelId: "m1",
    methodName,
    definition: { name: "java4shell" },
    dataHandles: handles,
    dataRepository: {
      getContent: (_t: string, _m: string, name: string) => {
        const i = Number(name.slice(1));
        return Promise.resolve(
          new TextEncoder().encode(JSON.stringify(results[i])),
        );
      },
    },
  };
}

Deno.test("report: ignores a foreign model type", async () => {
  const out = await report.execute({
    ...fakeContext([VULN], "scan"),
    modelType: "@swamp/cve/other",
  });
  assertEquals(out.markdown, "");
});

Deno.test("scan report foregrounds the CPU gate and the affected runtime", async () => {
  const out = await report.execute(fakeContext([VULN, CLEAN], "scanFleet"));
  assertStringIncludes(out.markdown, "Java4Shell Scan (CVE-2026-114938)");
  assertStringIncludes(out.markdown, "reachable");
  assertStringIncludes(out.markdown, "Affected runtimes");
  assertStringIncludes(out.markdown, "Eclipse Temurin 17.0.9");
  assertStringIncludes(out.markdown, "no-fix-released");
  // The CPU column shows the gate.
  assertStringIncludes(out.markdown, "affected");
  // JSON carries the exploitable flag.
  const json = out.json as Array<{ target: string; exploitable: boolean }>;
  assert(json.find((j) => j.target === "web01")?.exploitable);
  assertEquals(json.find((j) => j.target === "arm01")?.exploitable, false);
  // Stopgap bullets keep literal pipes so copied commands work (not table cells).
  assertStringIncludes(out.markdown, "VM.flags | grep");
  assertEquals(out.markdown.includes("\\|"), false);
});

Deno.test("mitigate report prints the plan and the verify command", async () => {
  const plan = planMitigation({ ...VULN, runAsRoot: true }, {
    restartServices: true,
    inContainer: false,
    searchPaths: [],
  });
  const withPlan: Status = {
    ...VULN,
    mitigation: {
      restartServices: true,
      outcome: plan.outcome,
      steps: plan.steps,
      script: { shell: "sh", text: "#!/bin/sh\n# systemd drop-in\n" },
      notes: ["a note"],
    },
  };
  const out = await report.execute(fakeContext([withPlan], "mitigate"));
  assertStringIncludes(out.markdown, "Remediation Plan");
  assertStringIncludes(out.markdown, "does not change the host");
  assertStringIncludes(out.markdown, "verify with");
});
