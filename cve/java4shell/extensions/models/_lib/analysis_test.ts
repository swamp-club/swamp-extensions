// Copyright (C) 2026 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version. See the LICENSE file.

import { assert, assertEquals } from "jsr:@std/assert@1.0.19";
import {
  analyze,
  detectVendor,
  intrinsicState,
  judgeCpu,
  judgeJava,
  parseProbe,
} from "./analysis.ts";
import { StatusSchema } from "./schemas.ts";

// --- Vendor detection --------------------------------------------------------

Deno.test("detectVendor: reads the distribution from release and version text", () => {
  assertEquals(
    detectVendor({
      impl: "Eclipse Adoptium",
      implVersion: "Temurin-17.0.9+9",
      vout: "",
      owner: "",
    }),
    "temurin",
  );
  assertEquals(
    detectVendor({
      impl: "Oracle Corporation",
      implVersion: "",
      vout: "Java(TM) SE Runtime Environment (build 17.0.9+11-LTS-201)",
      owner: "",
    }),
    "oracle",
  );
  // Upstream OpenJDK also carries the Oracle IMPLEMENTOR but prints OpenJDK.
  assertEquals(
    detectVendor({
      impl: "Oracle Corporation",
      implVersion: "",
      vout: "OpenJDK Runtime Environment (build 17.0.9+9)",
      owner: "",
    }),
    "openjdk",
  );
  assertEquals(
    detectVendor({
      impl: "",
      implVersion: "",
      vout: "Eclipse OpenJ9 VM",
      owner: "",
    }),
    "semeru",
  );
  assertEquals(
    detectVendor({
      impl: "Azul Systems, Inc.",
      implVersion: "Zulu17",
      vout: "",
      owner: "",
    }),
    "zulu",
  );
  assertEquals(
    detectVendor({
      impl: "Debian",
      implVersion: "",
      vout: "OpenJDK",
      owner: "openjdk-17-jre",
    }),
    "distro",
  );
});

// --- Verdict logic -----------------------------------------------------------

Deno.test("judgeJava: Oracle below the CPU fix is vulnerable, at it is patched", () => {
  assertEquals(judgeJava("oracle", "17.0.21").verdict, "vulnerable");
  assertEquals(judgeJava("oracle", "17.0.21").fixedVersion, "17.0.21.1");
  assertEquals(judgeJava("oracle", "17.0.21.1").verdict, "patched");
  assertEquals(judgeJava("oracle", "21.0.14").verdict, "patched");
});

Deno.test("judgeJava: vendors with no shipped fix are no-fix-released", () => {
  // Temurin, Microsoft, Liberica, Red Hat had not shipped at the snapshot.
  assertEquals(judgeJava("temurin", "17.0.9").verdict, "no-fix-released");
  assertEquals(judgeJava("microsoft", "21.0.5").verdict, "no-fix-released");
  assertEquals(judgeJava("distro", "17.0.10").verdict, "no-fix-released");
});

Deno.test("judgeJava: Corretto follows Oracle's CPU versioning and has shipped a fix", () => {
  // Corretto's JAVA_VERSION is …21.1 when fixed; below it is vulnerable.
  assertEquals(judgeJava("corretto", "17.0.21.1").verdict, "patched");
  assertEquals(judgeJava("corretto", "21.0.13.1").verdict, "patched");
  assertEquals(judgeJava("corretto", "17.0.21").verdict, "vulnerable");
  assertEquals(judgeJava("corretto", "17.0.21").fixedVersion, "17.0.21.1");
});

Deno.test("judgeJava: not-affected below 17.0.6, Java 8/11, Java 7, and OpenJ9", () => {
  assertEquals(judgeJava("temurin", "17.0.5").verdict, "not-affected");
  assertEquals(judgeJava("temurin", "17.0.6").verdict, "no-fix-released");
  assertEquals(judgeJava("oracle", "1.8.0_401").verdict, "not-affected");
  assertEquals(judgeJava("temurin", "11.0.21").verdict, "not-affected");
  // Java 7 and older must not fall through into the affected range.
  assertEquals(judgeJava("zulu", "1.7.0_80").verdict, "not-affected");
  assertEquals(judgeJava("oracle", "1.6.0_45").verdict, "not-affected");
  assertEquals(judgeJava("semeru", "21.0.5").verdict, "not-affected");
});

Deno.test("detectVendor: a bare 'ibm' substring does not force OpenJ9", () => {
  // "Thingibmx" contains ibm but is not IBM; must not become semeru.
  const v = detectVendor({
    impl: "Acme Thingibmx",
    implVersion: "",
    vout: "OpenJDK Runtime Environment",
    owner: "",
  });
  assertEquals(v === "semeru", false);
  // The real IBM implementor still resolves to semeru.
  assertEquals(
    detectVendor({
      impl: "IBM Corporation",
      implVersion: "",
      vout: "",
      owner: "",
    }),
    "semeru",
  );
});

Deno.test("intrinsicState: last setting wins and jcmd name=value is honored", () => {
  // A later +Use... overrides an earlier -Use...
  assertEquals(
    intrinsicState("-XX:-UseBASE64Intrinsics -XX:+UseBASE64Intrinsics"),
    false,
  );
  // jcmd VM.flags -all form: "bool UseBASE64Intrinsics = false".
  assertEquals(
    intrinsicState("bool UseBASE64Intrinsics=false intx UseAVX=3"),
    true,
  );
});

Deno.test("judgeJava: an unidentifiable affected runtime is unknown, not asserted", () => {
  // We don't claim no-fix-released for a runtime whose vendor we couldn't read.
  assertEquals(judgeJava("unknown", "17.0.9").verdict, "unknown");
});

Deno.test("judgeJava: an Oracle release line with no known fix is check-vendor", () => {
  // Major 24 is in the affected range but not in the snapshot's fix table.
  assertEquals(judgeJava("oracle", "24.0.1").verdict, "check-vendor");
});

// --- CPU gate ----------------------------------------------------------------

function cpuFacts(arch: string, flags: string[], known = true) {
  return parseProbe(
    [
      "HOSTNAME|h",
      `ARCH|${arch}`,
      `CPUKNOWN|${known ? 1 : 0}`,
      flags.length ? `CPUFLAGS|${flags.join(" ")}` : "",
      "END|1",
    ].filter(Boolean).join("\n"),
  );
}

Deno.test("judgeCpu: x86-64 with VBMI is affected", () => {
  const c = judgeCpu(cpuFacts("x86_64", ["avx512f", "avx512bw", "avx512vbmi"]));
  assertEquals(c.status, "affected");
  assertEquals(c.avx512vbmi, true);
});

Deno.test("judgeCpu: x86-64 without VBMI is not-affected", () => {
  assertEquals(
    judgeCpu(cpuFacts("x86_64", ["avx2", "avx512f"])).status,
    "not-affected",
  );
});

Deno.test("judgeCpu: underscore flag spelling also counts", () => {
  assertEquals(
    judgeCpu(cpuFacts("x86_64", ["avx512_vbmi", "avx512_bw"])).status,
    "affected",
  );
});

Deno.test("judgeCpu: ARM64 is not-affected regardless of flags", () => {
  assertEquals(judgeCpu(cpuFacts("aarch64", [])).status, "not-affected");
});

Deno.test("judgeCpu: x86-64 with unreadable flags is unknown, never safe", () => {
  assertEquals(judgeCpu(cpuFacts("x86_64", [], false)).status, "unknown");
});

Deno.test("judgeCpu: a recognized non-x86 arch is not-affected; an unknown arch is unknown", () => {
  assertEquals(judgeCpu(cpuFacts("ppc64le", [])).status, "not-affected");
  assertEquals(judgeCpu(cpuFacts("s390x", [])).status, "not-affected");
  // A no-sh container that could not report its arch must not read as safe.
  assertEquals(judgeCpu(cpuFacts("unknown", [], false)).status, "unknown");
  assertEquals(judgeCpu(cpuFacts("", [], false)).status, "unknown");
});

// --- Running JVM flag state --------------------------------------------------

Deno.test("intrinsicState: detects a closed path", () => {
  assertEquals(intrinsicState("-XX:-UseBASE64Intrinsics"), true);
  assertEquals(intrinsicState("UseBASE64Intrinsics = false"), true);
  assertEquals(intrinsicState("UseAVX = 2"), true);
  assertEquals(
    intrinsicState(
      "-XX:+UnlockDiagnosticVMOptions -XX:DisableIntrinsic=_base64_decodeBlock",
    ),
    true,
  );
});

Deno.test("intrinsicState: defaults-on JVM is not mitigated; no flags is null", () => {
  assertEquals(intrinsicState("UseAVX = 3 UseBASE64Intrinsics = true"), false);
  assertEquals(intrinsicState(""), null);
});

// --- Full analyze scenarios --------------------------------------------------

const VULN_X86 = [
  "HOSTNAME|web01",
  "UID|0",
  "ARCH|x86_64",
  "CPUKNOWN|1",
  "CPUFLAGS|avx512f avx512bw avx512vbmi",
  "OS|ID=ubuntu",
  "OS|VERSION_ID=24.04",
  "PROCSCOPE|all",
  'JDK|/opt/temurin-17/bin/java|upstream||Eclipse Adoptium|Temurin-17.0.9+9|17.0.9|openjdk version "17.0.9" OpenJDK Runtime Environment Temurin-17.0.9+9',
  "PROC|4242|java|tomcat.service|0|/opt/temurin-17/bin/java|UseAVX=3 UseBASE64Intrinsics=true|OpenJDK 64-Bit Server VM Temurin-17.0.9+9",
  "LSOF|java|4242|*:8080",
  "END|1",
].join("\n");

Deno.test("analyze: affected JDK on a VBMI CPU with public exposure is critical", () => {
  const s = analyze(parseProbe(VULN_X86), "web01", {
    inContainer: false,
    probe: "sh",
  });
  assertEquals(s.cpu.status, "affected");
  assertEquals(s.vulnerable, true);
  assertEquals(s.exploitable, true);
  assertEquals(s.riskLevel, "critical");
  assertEquals(s.exposure.exposedListeners.length, 1);
  assert(s.findings.some((f) => f.verdict === "no-fix-released"));
  // The result validates against the published schema.
  StatusSchema.parse(s);
});

Deno.test("analyze: same JDK on ARM64 is present but not reachable (low)", () => {
  const probe = VULN_X86.replace("ARCH|x86_64", "ARCH|aarch64")
    .replace("CPUFLAGS|avx512f avx512bw avx512vbmi", "")
    .replace("LSOF|java|4242|*:8080", "");
  const s = analyze(parseProbe(probe), "arm01", {
    inContainer: false,
    probe: "sh",
  });
  assertEquals(s.cpu.status, "not-affected");
  assertEquals(s.vulnerable, true);
  assertEquals(s.exploitable, false);
  assertEquals(s.riskLevel, "low");
});

Deno.test("analyze: x86-64 affected, no public exposure is high", () => {
  const s = analyze(
    parseProbe(VULN_X86.replace("LSOF|java|4242|*:8080", "")),
    "web01",
    { inContainer: false, probe: "sh" },
  );
  assertEquals(s.riskLevel, "high");
});

Deno.test("analyze: a public listener with no owner does not escalate to critical", () => {
  // Affected JDK on a VBMI CPU, but the only public listener is sshd (not a JVM)
  // and an owner-less socket; neither should read as an exposed JVM.
  const probe = [
    "HOSTNAME|web01",
    "UID|1000",
    "ARCH|x86_64",
    "CPUKNOWN|1",
    "CPUFLAGS|avx512bw avx512vbmi",
    "OS|ID=ubuntu",
    "PROCSCOPE|own",
    "JDK|/opt/temurin-17/bin/java|upstream||Eclipse Adoptium|Temurin-17.0.9+9|17.0.9|OpenJDK Runtime Environment Temurin-17.0.9+9",
    "LSOF|sshd|999|*:22",
    "LISTEN|LISTEN 0 128 0.0.0.0:5432 0.0.0.0:*",
    "END|1",
  ].join("\n");
  const s = analyze(parseProbe(probe), "web01", {
    inContainer: false,
    probe: "sh",
  });
  assertEquals(s.exposure.exposedListeners.length, 0);
  // sshd/owner-less sockets are not JVM exposure; with only an affected JDK on
  // disk and no running JVM, the host is medium (patch), not critical.
  assertEquals(s.riskLevel, "medium");
});

Deno.test("analyze: a running Oracle JVM is judged from the inventory, not left unknown", () => {
  const probe = [
    "HOSTNAME|ora01",
    "UID|0",
    "ARCH|x86_64",
    "CPUKNOWN|1",
    "CPUFLAGS|avx512bw avx512vbmi",
    "OS|ID=rhel",
    "PROCSCOPE|all",
    'JDK|/usr/java/jdk-17/bin/java|upstream||Oracle Corporation||17.0.21|java version "17.0.21" Java(TM) SE Runtime Environment',
    "PROC|700|java|app.service|0|/usr/java/jdk-17/bin/java|UseAVX=3 UseBASE64Intrinsics=true|",
    "END|1",
  ].join("\n");
  const s = analyze(parseProbe(probe), "ora01", {
    inContainer: false,
    probe: "sh",
  });
  const proc = s.findings.find((f) => f.kind === "process");
  // Matched to the Oracle JDK on disk: vulnerable with the fixed build, not unknown.
  assertEquals(proc?.vendor, "oracle");
  assertEquals(proc?.verdict, "vulnerable");
  assertEquals(proc?.fixedVersion, "17.0.21.1");
});

Deno.test("analyze: a JVM running a replaced (patched-on-disk) binary is restart-required", () => {
  // Oracle JDK upgraded in place to the fixed build, but the JVM not restarted:
  // /proc/<pid>/exe is " (deleted)" (the 7th PROC field is 1).
  const probe = [
    "HOSTNAME|ora01",
    "UID|0",
    "ARCH|x86_64",
    "CPUKNOWN|1",
    "CPUFLAGS|avx512bw avx512vbmi",
    "OS|ID=rhel",
    "PROCSCOPE|all",
    'JDK|/usr/lib/jvm/jdk-17/bin/java|distro|java-17-oracle|Oracle Corporation||17.0.21.1|java version "17.0.21.1" Java(TM) SE Runtime Environment',
    "PROC|700|java|tomcat.service|0|/usr/lib/jvm/jdk-17/bin/java|UseAVX=3 UseBASE64Intrinsics=true|1",
    "LSOF|java|700|*:8443",
    "END|1",
  ].join("\n");
  const s = analyze(parseProbe(probe), "ora01", {
    inContainer: false,
    probe: "sh",
  });
  const jdk = s.findings.find((f) => f.kind === "jdk");
  const proc = s.findings.find((f) => f.kind === "process");
  assertEquals(jdk?.verdict, "patched");
  // The process still runs old code: restart-required, not patched.
  assertEquals(proc?.verdict, "restart-required");
  assertEquals(s.staleProcesses.length, 1);
  assertEquals(s.staleProcesses[0].pid, 700);
  // It is reachable (old code on a VBMI CPU with a public listener): critical.
  assertEquals(s.riskLevel, "critical");
});

Deno.test("analyze: a replaced not-affected runtime (Java 11 upgrade) stays not-affected", () => {
  // apt upgrade of openjdk-11 swaps the binary (exe reads deleted), but Java 11
  // has no intrinsic: the running process must not become restart-required.
  const probe = [
    "HOSTNAME|j11",
    "UID|0",
    "ARCH|x86_64",
    "CPUKNOWN|1",
    "CPUFLAGS|avx512bw avx512vbmi",
    "OS|ID=ubuntu",
    "PROCSCOPE|all",
    "JDK|/usr/lib/jvm/jdk-11/bin/java|distro|openjdk-11|Ubuntu||11.0.25|OpenJDK Runtime Environment",
    "PROC|400|java|svc.service|0|/usr/lib/jvm/jdk-11/bin/java|UseAVX=3 UseBASE64Intrinsics=true|1",
    "LSOF|java|400|*:9000",
    "END|1",
  ].join("\n");
  const s = analyze(parseProbe(probe), "j11", {
    inContainer: false,
    probe: "sh",
  });
  const proc = s.findings.find((f) => f.kind === "process");
  assertEquals(proc?.verdict, "not-affected");
  assertEquals(s.vulnerable, false);
  assertEquals(s.riskLevel, "none");
});

Deno.test("analyze: exposure requires the public listener's pid to be an affected JVM", () => {
  // Affected Temurin 21 running as pid 500, but the only public listener is a
  // not-affected Java 11 service (pid 900). The affected JVM is not exposed.
  const probe = [
    "HOSTNAME|mix01",
    "UID|0",
    "ARCH|x86_64",
    "CPUKNOWN|1",
    "CPUFLAGS|avx512bw avx512vbmi",
    "OS|ID=ubuntu",
    "PROCSCOPE|all",
    "JDK|/opt/temurin-21/bin/java|upstream||Eclipse Adoptium|Temurin-21.0.5+11|21.0.5|OpenJDK Runtime Environment Temurin-21.0.5+11",
    "JDK|/opt/temurin-11/bin/java|upstream||Eclipse Adoptium|Temurin-11.0.25+9|11.0.25|OpenJDK Runtime Environment Temurin-11.0.25+9",
    "PROC|500|java|batch.service|0|/opt/temurin-21/bin/java|UseAVX=3 UseBASE64Intrinsics=true|0",
    "PROC|900|java|jenkins.service|0|/opt/temurin-11/bin/java|UseAVX=3 UseBASE64Intrinsics=true|0",
    "LSOF|java|900|*:8080",
    "END|1",
  ].join("\n");
  const s = analyze(parseProbe(probe), "mix01", {
    inContainer: false,
    probe: "sh",
  });
  assertEquals(s.exposure.exposedListeners.length, 0);
  // Affected JVM present and reachable, but not exposed: high, not critical.
  assertEquals(s.riskLevel, "high");
});

Deno.test("analyze: a running JVM with the intrinsic disabled is mitigated", () => {
  const probe = VULN_X86.replace(
    "UseAVX=3 UseBASE64Intrinsics=true",
    "UseBASE64Intrinsics=false",
  );
  const s = analyze(parseProbe(probe), "web01", {
    inContainer: false,
    probe: "sh",
  });
  const proc = s.findings.find((f) => f.kind === "process");
  assertEquals(proc?.verdict, "mitigated");
  assertEquals(proc?.intrinsicDisabled, true);
});

Deno.test("analyze: Oracle at the fix on a VBMI CPU is clean", () => {
  const probe = [
    "HOSTNAME|ora01",
    "UID|0",
    "ARCH|x86_64",
    "CPUKNOWN|1",
    "CPUFLAGS|avx512bw avx512vbmi",
    "OS|ID=rhel",
    "PROCSCOPE|all",
    'JDK|/usr/java/jdk-17/bin/java|upstream||Oracle Corporation||17.0.21.1|java version "17.0.21.1" Java(TM) SE Runtime Environment',
    "END|1",
  ].join("\n");
  const s = analyze(parseProbe(probe), "ora01", {
    inContainer: false,
    probe: "sh",
  });
  assertEquals(s.vulnerable, false);
  assertEquals(s.riskLevel, "none");
  assertEquals(s.findings[0].verdict, "patched");
});

Deno.test("analyze: container with an affected runtime wants a rebuild", () => {
  const probe = [
    "HOSTNAME|api",
    "KERNEL|Linux",
    "INCONTAINER|1",
    "ARCH|x86_64",
    "CPUKNOWN|0",
    "PROCSCOPE|none",
    "JDK|/opt/java/openjdk/bin/java|container||Eclipse Adoptium|Temurin-21.0.5+11|21.0.5|OpenJDK Runtime Environment Temurin-21.0.5+11",
    "END|1",
  ].join("\n");
  const s = analyze(parseProbe(probe), "api", {
    inContainer: true,
    probe: "direct",
  });
  assertEquals(s.inContainer, true);
  assertEquals(s.findings[0].action, "rebuild-image");
  // x86-64 with flags unreadable: exploitability unknown, so medium.
  assertEquals(s.cpu.status, "unknown");
  assertEquals(s.riskLevel, "medium");
});

Deno.test("analyze: a Windows probe's output is parsed into the right verdict", () => {
  // What buildWindowsProbe emits for an affected Temurin on a VBMI Xeon host
  // with a running, exposed JVM.
  const win = [
    "HOSTNAME|WINBOX",
    "KERNEL|Windows",
    "HOME|C:\\Users\\ops",
    "OS|ID=windows",
    "OS|VERSION_ID=10.0.20348",
    "UID|0",
    "NOW|123",
    "ARCH|x86_64",
    "CPUKNOWN|1",
    "CPUMODEL|Intel Xeon Gold 6338",
    "CPUFLAGS|avx512vbmi avx512bw",
    "PROCSCOPE|all",
    "JDK|C:\\Program Files\\Eclipse Adoptium\\jdk-17\\bin\\java.exe|vendor||Eclipse Adoptium|Temurin-17.0.9+9|17.0.9|Eclipse Adoptium Eclipse Temurin 17.0.9.0",
    "PROC|4242|java.exe|||C:\\Program Files\\Eclipse Adoptium\\jdk-17\\bin\\java.exe|UseAVX=3 UseBASE64Intrinsics=true|0",
    'LISTEN|LISTEN 0 0 0.0.0.0:8080 0.0.0.0:0 users:(("java.exe",pid=4242))',
    "END|1",
  ].join("\n");
  const s = analyze(parseProbe(win), "WINBOX", {
    inContainer: false,
    probe: "powershell",
  });
  assertEquals(s.os.id, "windows");
  assertEquals(s.cpu.status, "affected");
  assertEquals(s.probe, "powershell");
  const jdk = s.findings.find((f) => f.kind === "jdk");
  assertEquals(jdk?.vendor, "temurin");
  assertEquals(jdk?.verdict, "no-fix-released");
  // The running JVM is matched to the inventoried JDK and exposed publicly.
  assertEquals(s.exposure.exposedListeners.length, 1);
  assertEquals(s.exploitable, true);
  assertEquals(s.riskLevel, "critical");
  StatusSchema.parse(s);
});

Deno.test("parseProbe: CRLF line endings (Windows) do not leave a trailing CR", () => {
  // The PowerShell probe writes CRLF; exact-match values must still match.
  const f = parseProbe(
    ["HOSTNAME|WINBOX", "UID|0", "CPUKNOWN|1", "PROCSCOPE|all", "END|1"].join(
      "\r\n",
    ),
  );
  assertEquals(f.hostname, "WINBOX");
  assertEquals(f.uid, 0);
  assertEquals(f.processScope, "all");
  assertEquals(f.cpuKnown, true);
  assertEquals(f.complete, true);
});

Deno.test("analyze: a Windows host whose CPU gate is unknown (PS 5.1) is medium", () => {
  const win = [
    "HOSTNAME|WIN51",
    "KERNEL|Windows",
    "OS|ID=windows",
    "UID|1",
    "ARCH|x86_64",
    "CPUKNOWN|0",
    "PROCSCOPE|own",
    "JDK|C:\\corretto\\bin\\java.exe|vendor||Amazon.com Inc.|Corretto-17.0.9|17.0.9|Amazon Corretto 17.0.9",
    "END|1",
  ].join("\n");
  const s = analyze(parseProbe(win), "WIN51", {
    inContainer: false,
    probe: "powershell",
  });
  // x86-64 with flags unreadable (Windows PowerShell 5.1): never assumed safe.
  assertEquals(s.cpu.status, "unknown");
  assertEquals(s.riskLevel, "medium");
});

Deno.test("parseProbe: a forged identity line after the first is ignored", () => {
  const f = parseProbe(
    ["HOSTNAME|real", "PROCSCOPE|all", "ARCH|evil", "END|1"].join("\n"),
  );
  assertEquals(f.hostname, "real");
  // ARCH after PROCSCOPE (a non-identity tag) is dropped.
  assertEquals(f.arch, "");
});
