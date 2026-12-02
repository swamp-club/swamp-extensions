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
  assertFalse,
  assertMatch,
  assertRejects,
  assertStringIncludes,
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import {
  assertDistinctDataNames,
  buildTransport,
  dataName,
  failureLog,
  model,
  parseOsDetection,
  runCommand,
  scriptCommand,
  withTargetLog,
} from "./emudhra_detect.ts";
import {
  AAA_ROOT,
  COMPROMISED_CERTS,
  DISTRUST_ANCHOR,
  EMSIGN_TLS_G3_CROSS,
} from "./_lib/emudhra_certs.ts";
import { certSpki, pemCertificates, sha256Hex } from "./_lib/x509.ts";
import { jks } from "./_lib/testing_keystores.ts";
import {
  analyzeStores,
  anchorMarker,
  assertSafeDockerRef,
  assertSafeSearchPaths,
  assertSafeSshTarget,
  assessHost,
  buildProbeScript,
  compareDebVersions,
  compareDottedVersions,
  distrustConfContent,
  fixedCaCertificates,
  isFixedOnBranches,
  p11kitBlocklistFile,
  parseHosts,
  parseProbe,
  parseSudoList,
  parseTrustSettings,
  planMitigation,
  privilegedArgv,
  refusedCommands,
  renderMitigationScript,
  renderStep,
  rootsToDistrust,
  runsWithoutPassword,
  runtimeStatus,
  settledPool,
  shQuote,
  splitList,
  STAGE_TEMPLATE,
  storeFamily,
  sudoCheckCommand,
  tlsVerdict,
  tool,
  verifyResults,
  wrapScript,
} from "./_lib/emudhra_logic.ts";

// --- helpers ---------------------------------------------------------------

const pemToDer = (pem: string) => pemCertificates(pem)[0];

type ProbeFixture = {
  uid?: string;
  os?: string[];
  tools?: string[];
  packages?: string[];
  bundle?: string;
  anchor?: string[];
  conf?: string[];
  blocklist?: string[];
  verify?: Record<"emsign-tls" | "aaa-tls" | "aaa-cs", string>;
  stores?: string[];
  electron?: string[];
  cargo?: string[];
  runtimes?: string[];
  agents?: string[];
  processes?: string[];
  live?: string[];
  truncated?: boolean;
};

const DEBIAN_12 = [
  'PRETTY_NAME="Debian GNU/Linux 12 (bookworm)"',
  "ID=debian",
  'VERSION_ID="12"',
  "VERSION_CODENAME=bookworm",
];
const FEDORA_43 = [
  'PRETTY_NAME="Fedora Linux 43 (Container Image)"',
  "ID=fedora",
  "VERSION_ID=43",
];
const ROOT_TOOLS = [
  "apt-get /usr/bin/apt-get",
  "dnf /usr/bin/dnf",
  "install /usr/bin/install",
  "update-ca-certificates /usr/sbin/update-ca-certificates",
  "update-ca-trust /usr/bin/update-ca-trust",
  "systemctl /usr/bin/systemctl",
  "sudo /usr/bin/sudo",
  "openssl /usr/bin/openssl",
];

/** Canned probe output, in the shape buildProbeScript prints. */
function probeText(f: ProbeFixture): string {
  const out: string[] = [];
  const sec = (name: string, lines: string[]) =>
    out.push(`@@ ${name}`, ...lines);
  sec("id", [`uid=${f.uid ?? "0"}`, "host=host-1"]);
  sec("os-release", f.os ?? DEBIAN_12);
  sec("tools", f.tools ?? ROOT_TOOLS);
  sec("packages", f.packages ?? ["ca-certificates 20230311+deb12u1"]);
  sec("bundle", [f.bundle ?? "/etc/ssl/certs/ca-certificates.crt"]);
  sec("anchor", f.anchor ?? ["/etc/ssl/certs/ca-certificates.crt"]);
  sec(
    "ca-certificates-conf",
    f.conf ?? [
      DISTRUST_ANCHOR.debianConfEntry,
      AAA_ROOT.debianConfEntry,
    ],
  );
  sec("p11-kit-blocklist", f.blocklist ?? []);
  const v = f.verify ?? { "emsign-tls": "OK", "aaa-tls": "OK", "aaa-cs": "OK" };
  const verify: string[] = [];
  for (const c of COMPROMISED_CERTS) {
    const key = c.path === "emsign"
      ? c.usage === "tls" ? "emsign-tls" : undefined
      : c.usage === "tls"
      ? "aaa-tls"
      : "aaa-cs";
    if (key) verify.push(`${c.sha256.slice(0, 16)} ${v[key]}`);
  }
  sec("verify", verify);
  sec("stores", f.stores ?? []);
  sec("cargo", f.cargo ?? []);
  sec("runtimes", f.runtimes ?? []);
  sec("agents", f.agents ?? []);
  sec("electron", f.electron ?? []);
  sec("processes", f.processes ?? []);
  sec("live", f.live ?? []);
  if (!f.truncated) out.push("@@ end");
  return out.join("\n") + "\n";
}

const NOW = new Date("2026-10-21T12:00:00Z");

/** A stores-section line for a file and its blob line, as the probe prints them. */
async function storeLines(
  kind: string,
  extra: string,
  path: string,
  content: string | Uint8Array<ArrayBuffer>,
): Promise<string[]> {
  const bytes = typeof content === "string"
    ? new TextEncoder().encode(content)
    : content;
  const sha = await sha256Hex(bytes);
  return [
    `${kind}|${sha}|${extra}|${path}`,
    `blob ${sha} ${btoa(String.fromCharCode(...bytes))}`,
  ];
}

/** Probe output assessed as the scan does, stores included. */
async function assess(text: string, target = "h") {
  const probe = parseProbe(text);
  return assessHost(probe, target, NOW, await analyzeStores(probe));
}

// --- model shape -----------------------------------------------------------

Deno.test("globalArguments accepts defaults-only config", () => {
  const g = model.globalArguments.parse({});
  assertEquals(g.targetHost, "localhost");
  assertEquals(g.sshUser, "root");
  assertEquals(g.searchPaths, "");
  assertEquals(g.liveCheck, false);
  assertEquals(g.dockerContainer, undefined);
});

Deno.test("mitigate defaults to dryRun=true", () => {
  const args = model.methods.mitigate.arguments.parse({});
  assertEquals(args.dryRun, true);
});

Deno.test("model exposes scan, scanFleet and mitigate", () => {
  assertEquals(Object.keys(model.methods).sort(), [
    "mitigate",
    "scan",
    "scanFleet",
  ]);
});

// --- embedded data ---------------------------------------------------------

Deno.test("compromised certificates: 16 certs, 8 keys, 12 TLS and 4 code-signing", () => {
  assertEquals(COMPROMISED_CERTS.length, 16);
  assertEquals(new Set(COMPROMISED_CERTS.map((c) => c.spkiSha256)).size, 8);
  assertEquals(new Set(COMPROMISED_CERTS.map((c) => c.name)).size, 8);
  assertEquals(COMPROMISED_CERTS.filter((c) => c.usage === "tls").length, 12);
  for (const name of new Set(COMPROMISED_CERTS.map((c) => c.name))) {
    const paths = COMPROMISED_CERTS.filter((c) => c.name === name).map((c) =>
      c.path
    ).sort();
    assertEquals(paths, ["aaa", "emsign"], name);
  }
});

Deno.test("embedded PEMs match their SHA-256 and SPKI SHA-256", async () => {
  for (const c of COMPROMISED_CERTS) {
    const der = pemToDer(c.pem);
    assertEquals(await sha256Hex(der), c.sha256, `${c.name} via ${c.path}`);
    assertEquals(
      await sha256Hex(certSpki(der)),
      c.spkiSha256,
      `${c.name} SPKI`,
    );
  }
  assertEquals(
    await sha256Hex(pemToDer(DISTRUST_ANCHOR.pem)),
    DISTRUST_ANCHOR.sha256,
  );
  assertEquals(
    DISTRUST_ANCHOR.sha256,
    "86A1ECBA089C4A8D3BBE2734C612BA341D813E043CF9E8A862CD5C57A36BBE6B",
  );
  assertEquals(await sha256Hex(pemToDer(AAA_ROOT.pem)), AAA_ROOT.sha256);
  assertEquals(
    await sha256Hex(pemToDer(EMSIGN_TLS_G3_CROSS.pem)),
    EMSIGN_TLS_G3_CROSS.sha256,
  );
});

// --- quoting and lists -----------------------------------------------------

Deno.test("shQuote keeps hostile input a single literal word", () => {
  assertEquals(shQuote("plain"), "'plain'");
  assertEquals(shQuote("it's"), `'it'\\''s'`);
  assertEquals(shQuote("$(rm -rf /)"), "'$(rm -rf /)'");
  assertEquals(shQuote("a\nb; `id`"), "'a\nb; `id`'");
});

Deno.test("splitList trims and drops empty entries", () => {
  assertEquals(splitList(" a, b ,,c "), ["a", "b", "c"]);
  assertEquals(splitList(""), []);
  assertEquals(splitList(undefined), []);
});

// --- version comparison ----------------------------------------------------

Deno.test("compareDebVersions orders Debian versions like dpkg", () => {
  assert(compareDebVersions("20230311+deb12u1", "20250419~deb12u2") < 0);
  assert(compareDebVersions("20250419~deb12u2", "20250419") < 0);
  assert(compareDebVersions("20250419+deb13u1", "20250419~deb12u2") > 0);
  assert(
    compareDebVersions("20260816ubuntu0.24.04.1", "20240203~22.04.1") > 0,
  );
  assert(compareDebVersions("1:1.0", "2.0") > 0);
  assertEquals(compareDebVersions("1.0-1", "1.0-1"), 0);
});

Deno.test("compareDottedVersions handles CalVer, rpm and apk forms", () => {
  assert(
    compareDottedVersions("2025.2.80_v9.0.304-1.2.fc43", "2026.2.92_v9.0.319") <
      0,
  );
  assert(compareDottedVersions("20261020-r0", "20261020-r0") === 0);
  assert(compareDottedVersions("2026.10.2", "2026.10.1") > 0);
  assert(compareDottedVersions("v22.23.4", "22.23.4") === 0);
});

Deno.test("isFixedOnBranches checks the matching branch", () => {
  const node = ["22.23.4", "24.22.1", "26.12.1"];
  assertEquals(isFixedOnBranches("22.23.3", node, 1), false);
  assertEquals(isFixedOnBranches("22.23.4", node, 1), true);
  assertEquals(isFixedOnBranches("20.19.0", node, 1), false);
  assertEquals(isFixedOnBranches("27.0.0", node, 1), true);
  assertEquals(isFixedOnBranches("1.26.9", ["1.26.10", "1.27.3"], 2), false);
  assertEquals(isFixedOnBranches("1.27.3", ["1.26.10", "1.27.3"], 2), true);
});

Deno.test("runtimeStatus: deno fixed in 2.9.8, swamp from its Deno 2.9.8 build, bun has no fixed release", () => {
  assertEquals(runtimeStatus("deno", "2.9.7").status, "exposed");
  assertEquals(runtimeStatus("deno", "2.9.8").status, "fixed");
  assertEquals(runtimeStatus("deno", "2.10.0").status, "fixed");
  assertEquals(
    runtimeStatus("swamp", "20261021.015131.0-sha.bfde0792").status,
    "exposed",
  );
  assertEquals(runtimeStatus("swamp", "20261021.223953.0").status, "fixed");
  assertEquals(
    runtimeStatus("swamp", "20261021.235412.0-sha.2f9b061b").status,
    "fixed",
  );
  assertEquals(
    runtimeStatus("swamp", "20261105.090000.0-sha.0badc0de").status,
    "fixed",
  );
  assertEquals(runtimeStatus("bun", "1.3.0").status, "no-fix-released");
  assertEquals(runtimeStatus("node", "24.22.0").status, "exposed");
  assertEquals(runtimeStatus("node", "").status, "unknown");
});

// --- probe script ----------------------------------------------------------

Deno.test("probe script is read-only and quotes search paths", () => {
  const script = buildProbeScript({
    searchPaths: ["/srv/it's here"],
    liveCheck: true,
  });
  assertStringIncludes(script, `'/srv/it'\\''s here'`);
  // No redirection writes to anything but /dev/null or a file descriptor.
  // rebar.lock's `<<"name">>` terms in the hex grep pattern are not redirects.
  const withoutErlangTerms = script.replace(/'[^']*<<[^']*'/g, "''");
  // The one exception: on macOS, security verify-cert reads certificates from
  // files, written to a private temporary directory that is removed after.
  for (const m of withoutErlangTerms.matchAll(/[^0-9&<]>\s*([^\s&|;)]+)/g)) {
    assert(
      m[1] === "/dev/null" || m[1].startsWith("&") ||
        m[1].startsWith('"$emudhra_d/'),
      `writes to ${m[1]}`,
    );
  }
  assertEquals(
    [...script.matchAll(/\bmktemp\b[^;\n]*/g)].map((m) => m[0]),
    ['mktemp -d "${TMPDIR:-/tmp}/emudhra.XXXXXX")'],
  );
  assertStringIncludes(script, 'rm -rf "$emudhra_d"');
  assert(!/\btee\b|\bcp\b|\binstall\b -m/.test(script));
  assert(!script.includes("sudo -n"), "scan never uses sudo");
});

Deno.test("probe script verifies 14 certificates and skips the emSign code-signing pair", () => {
  const script = buildProbeScript({ searchPaths: [], liveCheck: false });
  assertEquals((script.match(/openssl verify/g) ?? []).length, 14);
  assert(
    !script.includes("@@ cargo\nfor d"),
    "no Cargo search without searchPaths",
  );
  assert(!script.includes("s_client"), "no live check unless asked");
});

// --- parsing and assessment ------------------------------------------------

Deno.test("unpatched Debian: trusted via both paths, critical, package exposed", () => {
  const probe = parseProbe(probeText({}));
  const s = assessHost(probe, "web-1", NOW);
  assertEquals(s.osStore.verdict, "trusted");
  assertEquals(s.osStore.trustedPaths.sort(), ["aaa", "emsign"]);
  assertEquals(s.osStore.verdictMethod, "openssl-verify");
  assertEquals(s.osStore.codeSigningTrusted, "trusted");
  assertEquals(s.osStore.caCertificates, {
    installed: "20230311+deb12u1",
    fixedIn: "20250419~deb12u2",
    patched: "exposed",
  });
  assertEquals(s.riskLevel, "critical");
  assert(s.exposed);
  assert(s.recommendations.some((r) => r.includes("20250419~deb12u2")));
  assert(s.recommendations.some((r) => r.includes(AAA_ROOT.name)));
});

Deno.test("patched Debian: every chain rejected, no risk", () => {
  const probe = parseProbe(probeText({
    packages: ["ca-certificates 20250419~deb12u2"],
    anchor: [],
    verify: {
      "emsign-tls": "error 20",
      "aaa-tls": "error 20",
      "aaa-cs": "error 20",
    },
  }));
  const s = assessHost(probe, "web-1", NOW);
  assertEquals(s.osStore.verdict, "not-trusted");
  assertEquals(s.osStore.caCertificates.patched, "fixed");
  assertEquals(s.riskLevel, "none");
  assertEquals(s.exposed, false);
});

Deno.test("no openssl: the anchor in the bundle still means trusted", () => {
  const probe = parseProbe(probeText({
    tools: [],
    verify: { "emsign-tls": "", "aaa-tls": "", "aaa-cs": "" },
  }));
  const s = assessHost(probe, "web-1", NOW);
  assertEquals(s.osStore.verdict, "trusted");
  assertEquals(s.osStore.verdictMethod, "anchor-presence");
  assert(s.unreadable.some((u) => u.includes("openssl")));
});

Deno.test("no openssl and no anchor: unknown, low risk, not called clean", () => {
  const probe = parseProbe(probeText({
    tools: [],
    anchor: [],
    verify: { "emsign-tls": "", "aaa-tls": "", "aaa-cs": "" },
  }));
  const s = assessHost(probe, "web-1", NOW);
  assertEquals(s.osStore.verdict, "unknown");
  assertEquals(s.riskLevel, "low");
  assert(!s.summary.includes("does not trust"));
});

Deno.test("distrustConfContent deselects entries with trailing space or CR", () => {
  const out = distrustConfContent(
    "mozilla/A.crt\n  mozilla/emSign_ECC_Root_CA_-_G3.crt \r\nmozilla/B.crt\n",
    [DISTRUST_ANCHOR],
  );
  assertEquals(
    out,
    "mozilla/A.crt\n!mozilla/emSign_ECC_Root_CA_-_G3.crt\nmozilla/B.crt\n",
  );
});

Deno.test("garbled verify output is not a rejection; a truncated probe is unknown", () => {
  const fixture: ProbeFixture = {
    anchor: [],
    verify: {
      "emsign-tls": "???",
      "aaa-tls": "error 2",
      "aaa-cs": "error 2",
    },
  };
  // Output that is neither OK nor a no-trust-path error proves nothing, so
  // the host is not called clean.
  const whole = assessHost(parseProbe(probeText(fixture)), "web-1", NOW);
  assertEquals(whole.osStore.verdict, "unknown");
  const cut = assessHost(
    parseProbe(probeText({ ...fixture, truncated: true })),
    "web-1",
    NOW,
  );
  assertEquals(cut.osStore.verdict, "unknown");
  assert(cut.unreadable.includes("probe output was truncated"));
  assert(!cut.summary.includes("does not trust"));
});

Deno.test("verifyResults: only no-trust-path errors reject; time errors are trusted; others are unknown", () => {
  const verdictFor = (raw: string, anchorPresent = false) =>
    tlsVerdict(
      verifyResults(parseProbe(probeText({
        verify: { "emsign-tls": raw, "aaa-tls": raw, "aaa-cs": raw },
      }))),
      anchorPresent,
    ).verdict;
  for (const raw of ["error 2", "error 19", "error 20", "error 21"]) {
    assertEquals(verdictFor(raw), "not-trusted", raw);
  }
  // A clock before the certificates' start, or after their end, still
  // means a chain was built to a trusted root.
  assertEquals(verdictFor("error 9"), "trusted");
  assertEquals(verdictFor("error 10"), "trusted");
  // An OpenSSL that cannot check the signature says nothing about trust, so
  // the verdict falls back to whether the anchor is in the bundle.
  assertEquals(verdictFor("error 7"), "unknown");
  assertEquals(verdictFor("error 7", true), "trusted");
});

Deno.test("tlsVerdict: rejections with unchecked TLS certificates are unknown", () => {
  const results = verifyResults(parseProbe(probeText({
    anchor: [],
    verify: {
      "emsign-tls": "error 20",
      "aaa-tls": "error 20",
      "aaa-cs": "error 20",
    },
  })));
  assertEquals(tlsVerdict(results, false).verdict, "not-trusted");
  const tls = results.filter((r) => r.usage === "tls");
  const partial = results.map((r) =>
    r === tls[tls.length - 1] ? { ...r, result: "not-checked" as const } : r
  );
  assertEquals(tlsVerdict(partial, false).verdict, "unknown");
  assertEquals(tlsVerdict(results, false, false).verdict, "unknown");
});

Deno.test("settledPool keeps order, isolates failures and caps concurrency", async () => {
  let running = 0;
  let peak = 0;
  const out = await settledPool([1, 2, 3, 4, 5, 6, 7], 3, async (n) => {
    running++;
    peak = Math.max(peak, running);
    await new Promise((r) => setTimeout(r, 5));
    running--;
    if (n === 4) throw new Error("four");
    return n * 10;
  });
  assertEquals(peak, 3);
  assertEquals(
    out.map((o) => o.status === "fulfilled" ? o.value : "x"),
    [10, 20, 30, "x", 50, 60, 70],
  );
});

Deno.test("components: runtimes, agents, java, certifi, electron and cargo", async () => {
  // The AAA-path copy of EM DV TLS CA - G3B, the one this store reaches.
  const blocked = `Algorithm=SHA-256\n${COMPROMISED_CERTS[1].sha256}\n`;
  const blockedSha = await sha256Hex(new TextEncoder().encode(blocked));
  const s = await assess(
    probeText({
      anchor: [],
      verify: {
        "emsign-tls": "error 20",
        "aaa-tls": "error 20",
        "aaa-cs": "error 20",
      },
      runtimes: [
        "deno|/usr/local/bin/deno|2.9.7",
        "swamp|/usr/local/bin/swamp|20261021.015131.0-sha.bfde0792",
        "node|/usr/bin/node|v24.22.1",
        "go|/usr/local/go/bin/go|1.26.9",
      ],
      agents: ["cloudflared|/usr/bin/cloudflared|2026.10.1"],
      stores: [
        ...(await storeLines(
          "java-blocked",
          "",
          "/usr/lib/jvm/x/lib/security/blocked.certs",
          blocked,
        )),
        ...(await storeLines(
          "java",
          blockedSha,
          "/usr/lib/jvm/x/lib/security/cacerts",
          jks([pemCertificates(AAA_ROOT.pem)[0]]),
        )),
        ...(await storeLines(
          "java",
          "",
          "/opt/jdk/lib/security/cacerts",
          new TextEncoder().encode("not a keystore"),
        )),
        ...(await storeLines(
          "certifi",
          "2026.7.22",
          "/srv/app/venv/lib/python3.12/site-packages/certifi/cacert.pem",
          DISTRUST_ANCHOR.pem,
        )),
        ...(await storeLines(
          "pip",
          "",
          "/usr/lib/python3/dist-packages/pip/_vendor/certifi/cacert.pem",
          "# empty\n",
        )),
      ],
      electron: ["43.6.0|/opt/Slack", "44.9.1|/opt/Code", "|/opt/Odd"],
      cargo: [
        "/srv/rs/Cargo.lock|rustls-webpki|0.103.15",
        "/srv/rs/Cargo.lock|webpki-roots|1.0.10",
        "/srv/rs/Cargo.lock|webpki-roots|0.26.11",
      ],
    }),
    "app-1",
  );
  const by = (name: string) => s.components.filter((c) => c.name === name);
  assertEquals(by("deno")[0].status, "exposed");
  assertEquals(by("swamp")[0].status, "exposed");
  assert(
    s.recommendations.some((r) =>
      r.includes("deno") && r.includes("2.9.8") && r.includes("deno upgrade")
    ),
  );
  assertEquals(by("node")[0].status, "fixed");
  assertEquals(by("go")[0].status, "exposed");
  assertEquals(by("cloudflared")[0].status, "exposed");
  assertEquals(by("java-cacerts").map((c) => c.status), ["exposed", "unknown"]);
  assertEquals(by("certifi")[0].status, "exposed");
  assertEquals(by("rustls-webpki")[0].status, "exposed");
  assertEquals(by("webpki-roots").map((c) => c.status), ["fixed", "fixed"]);
  assertEquals(s.riskLevel, "high");
  assert(
    s.recommendations.some((r) =>
      r.startsWith("Upgrade swamp") && r.includes("swamp update") &&
      r.includes("20261021.223953.0")
    ),
  );
  assert(!s.recommendations.some((r) => r.includes("DENO_TLS_CA_STORE")));
  assert(s.unreadable.some((u) => u.includes("/opt/jdk")));
  const java = by("java-cacerts")[0];
  assertStringIncludes(java.note, "trusts AAA Certificate Services");
  assertStringIncludes(java.note, "blocked.certs refuses EM DV TLS CA - G3B");
  assertEquals(by("pip vendored certifi")[0].status, "unknown");
  assertEquals(
    s.components.filter((c) => c.kind === "electron").map((c) => c.status),
    ["exposed", "fixed", "unknown"],
  );
});

Deno.test("live check: curl 60 is rejected, 0 accepted, 6 unreachable", () => {
  const probe = parseProbe(probeText({
    anchor: [],
    verify: {
      "emsign-tls": "error 20",
      "aaa-tls": "error 20",
      "aaa-cs": "error 20",
    },
    live: ["curl|emsign|60", "openssl|emsign|0", "curl|aaa|6"],
  }));
  const s = assessHost(probe, "web-1", NOW);
  assertEquals(s.liveCheck.map((l) => l.result), [
    "rejected",
    "accepted",
    "unreachable",
  ]);
  assertEquals(s.riskLevel, "critical");
});

Deno.test("storeFamily from os-release ID and ID_LIKE", () => {
  assertEquals(storeFamily({ ID: "ubuntu" }), "debian-conf");
  assertEquals(
    storeFamily({ ID: "linuxmint", ID_LIKE: "ubuntu debian" }),
    "debian-conf",
  );
  assertEquals(storeFamily({ ID: "amzn", ID_LIKE: "fedora" }), "p11-kit");
  assertEquals(
    storeFamily({ ID: "rocky", ID_LIKE: "rhel centos fedora" }),
    "p11-kit",
  );
  assertEquals(storeFamily({ ID: "alpine" }), "alpine");
  assertEquals(storeFamily({ ID: "nixos" }), "other");
});

// --- mitigation planning ---------------------------------------------------

const DEBIAN_CONF = [
  "# comment",
  "mozilla/Amazon_Root_CA_1.crt",
  DISTRUST_ANCHOR.debianConfEntry,
  AAA_ROOT.debianConfEntry,
  "",
].join("\n");

Deno.test("distrustConfContent deselects entries and is idempotent", () => {
  const once = distrustConfContent(DEBIAN_CONF, [DISTRUST_ANCHOR, AAA_ROOT]);
  assertStringIncludes(once, `!${DISTRUST_ANCHOR.debianConfEntry}\n`);
  assertStringIncludes(once, `!${AAA_ROOT.debianConfEntry}\n`);
  assertStringIncludes(once, "\nmozilla/Amazon_Root_CA_1.crt\n");
  assertEquals(distrustConfContent(once, [DISTRUST_ANCHOR, AAA_ROOT]), once);
  const appended = distrustConfContent("mozilla/Amazon_Root_CA_1.crt\n", [
    DISTRUST_ANCHOR,
  ]);
  assertEquals(
    appended,
    `mozilla/Amazon_Root_CA_1.crt\n!${DISTRUST_ANCHOR.debianConfEntry}\n`,
  );
});

Deno.test("plan: unpatched Debian upgrades, then deselects both roots", () => {
  const probe = parseProbe(probeText({}));
  const status = assessHost(probe, "web-1", NOW);
  const plan = planMitigation(status, probe, {
    transport: "ssh",
    conf: DEBIAN_CONF,
  });
  assertEquals(plan.action, "apply");
  assertEquals(
    plan.upgrade.map((s) => s.kind === "run" ? s.argv.slice(0, 2) : []),
    [
      ["/usr/bin/apt-get", "update"],
      ["/usr/bin/apt-get", "install"],
    ],
  );
  const file = plan.distrust[0];
  assert(file.kind === "install-file");
  assertEquals(file.dest, "/etc/ca-certificates.conf");
  assertStringIncludes(file.content, `!${AAA_ROOT.debianConfEntry}`);
  // A fixed package exists, so the upgrade may be enough: only its commands
  // are required up front, and the distrust commands are listed apart.
  assertEquals(plan.privilegedCommands, [
    ["/usr/bin/apt-get", "update", "-q"],
    [
      "/usr/bin/apt-get",
      "install",
      "-y",
      "-q",
      "--only-upgrade",
      "-o",
      "Dpkg::Options::=--force-confold",
      "ca-certificates",
    ],
  ]);
  assertEquals(plan.distrustCommands, [
    ["/usr/bin/install"],
    ["/usr/sbin/update-ca-certificates"],
  ]);
});

Deno.test("plan: with no fixed package, the distrust commands are required up front", () => {
  const probe = parseProbe(probeText({
    os: ["ID=amzn", "VERSION_ID=2023", 'ID_LIKE="fedora"'],
    tools: [
      "dnf /usr/bin/dnf",
      "update-ca-trust /usr/bin/update-ca-trust",
      "install /usr/bin/install",
      "openssl /usr/bin/openssl",
    ],
    packages: ["ca-certificates 2025.2.80-1.0.amzn2023.0.1"],
    conf: [],
    verify: { "emsign-tls": "OK", "aaa-tls": "error 20", "aaa-cs": "error 20" },
  }));
  const status = assessHost(probe, "al2023", NOW);
  assertEquals(status.os.storeFamily, "p11-kit");
  assert(status.osStore.caCertificates.patched !== "exposed");
  const plan = planMitigation(status, probe, { transport: "ssh" });
  assert(plan.distrustCommands.length > 0);
  for (const c of plan.distrustCommands) {
    assert(plan.privilegedCommands.some((p) => p.join(" ") === c.join(" ")));
  }
});

Deno.test("plan: emSign-only Debian path deselects only the emSign anchor", () => {
  const probe = parseProbe(probeText({
    verify: { "emsign-tls": "OK", "aaa-tls": "error 20", "aaa-cs": "error 20" },
  }));
  const status = assessHost(probe, "web-1", NOW);
  const plan = planMitigation(status, probe, {
    transport: "local",
    conf: DEBIAN_CONF,
  });
  const file = plan.distrust[0];
  assert(file.kind === "install-file");
  assertStringIncludes(file.content, `!${DISTRUST_ANCHOR.debianConfEntry}`);
  assert(!file.content.includes(`!${AAA_ROOT.debianConfEntry}`));
});

Deno.test("plan: older p11-kit layouts get the blacklist directory", () => {
  const text = probeText({
    os: FEDORA_43,
    packages: ["ca-certificates 2025.2.80_v9.0.304-1.2.fc43"],
    conf: [],
    verify: { "emsign-tls": "OK", "aaa-tls": "error 20", "aaa-cs": "error 20" },
  }).replace(
    "@@ verify",
    "@@ p11-kit-dir\n/etc/pki/ca-trust/source/blacklist\n@@ verify",
  );
  const probe = parseProbe(text);
  const plan = planMitigation(assessHost(probe, "al2", NOW), probe, {
    transport: "ssh",
  });
  const file = plan.distrust[0];
  assert(file.kind === "install-file");
  assert(file.dest.startsWith("/etc/pki/ca-trust/source/blacklist/"));
});

Deno.test("Docker plan for bundle-only Alpine names ca-certificates-bundle", () => {
  const probe = parseProbe(probeText({
    os: ["ID=alpine", "VERSION_ID=3.22.6"],
    tools: ["apk /sbin/apk"],
    packages: ["ca-certificates-bundle 20250911-r0"],
    conf: [],
  }));
  const plan = planMitigation(assessHost(probe, "image-alpine", NOW), probe, {
    transport: "docker",
  });
  assert(
    plan.notes.some((n) =>
      n.includes("apk upgrade --no-cache ca-certificates-bundle") &&
      !n.includes("update-ca-certificates")
    ),
  );
});

Deno.test("plan: p11-kit blocklists the anchor and rebuilds with update-ca-trust", () => {
  const probe = parseProbe(probeText({
    os: FEDORA_43,
    packages: ["ca-certificates 2025.2.80_v9.0.304-1.2.fc43"],
    conf: [],
    verify: { "emsign-tls": "OK", "aaa-tls": "error 20", "aaa-cs": "error 20" },
  }));
  const status = assessHost(probe, "db-1", NOW);
  assertEquals(status.osStore.caCertificates.patched, "exposed");
  const plan = planMitigation(status, probe, { transport: "ssh" });
  assertEquals(plan.upgrade.length, 1);
  // The fixture has no blocklist directory, so it is created first (3765).
  const [mkdir, file, extract] = plan.distrust;
  assert(mkdir.kind === "run");
  assertEquals(mkdir.argv, [
    "/usr/bin/install",
    "-d",
    "-m",
    "0755",
    "/etc/pki/ca-trust/source/blocklist",
  ]);
  assert(file.kind === "install-file");
  assertEquals(
    file.dest,
    `/etc/pki/ca-trust/source/blocklist/${
      p11kitBlocklistFile(DISTRUST_ANCHOR)
    }`,
  );
  assertEquals(file.content.trim(), DISTRUST_ANCHOR.pem.trim());
  assert(extract.kind === "run");
  assertEquals(extract.argv, ["/usr/bin/update-ca-trust", "extract"]);
});

Deno.test("plan: Docker targets get rebuild-image and no steps", () => {
  const probe = parseProbe(probeText({}));
  const status = assessHost(probe, "docker-abc", NOW);
  const plan = planMitigation(status, probe, { transport: "docker" });
  assertEquals(plan.action, "rebuild-image");
  assertEquals(
    plan.upgrade.length + plan.distrust.length + plan.after.length,
    0,
  );
  assertStringIncludes(plan.notes[0], "update-ca-certificates");
});

Deno.test("plan: clean host is none; unknown distros are manual", () => {
  const clean = parseProbe(probeText({
    anchor: [],
    verify: {
      "emsign-tls": "error 20",
      "aaa-tls": "error 20",
      "aaa-cs": "error 20",
    },
  }));
  assertEquals(
    planMitigation(assessHost(clean, "a", NOW), clean, { transport: "ssh" })
      .action,
    "none",
  );
  const other = parseProbe(probeText({ os: ["ID=nixos"], conf: [] }));
  assertEquals(
    planMitigation(assessHost(other, "b", NOW), other, { transport: "ssh" })
      .action,
    "manual",
  );
});

Deno.test("plan: Arch blocks the root through p11-kit and leaves pacman -Syu to the operator", () => {
  const arch = parseProbe(probeText({
    os: ["ID=omarchy", "ID_LIKE=arch"],
    packages: ["ca-certificates 3.131-1"],
    conf: [],
  }));
  const status = assessHost(arch, "b", NOW);
  assertEquals(status.osStore.caCertificates.fixedIn, "3.131.1-1");
  assertEquals(status.osStore.caCertificates.patched, "exposed");
  assert(status.recommendations.some((r) => r.includes("pacman -Syu")));
  const plan = planMitigation(status, arch, { transport: "ssh" });
  assertEquals(plan.action, "apply");
  assertEquals(plan.upgrade.length, 0);
  // The fixture trusts both paths, so both roots are blocked, after the
  // missing blocklist directory is created.
  assertEquals(plan.distrust.length, 4);
  const [mkdir, file, , extract] = plan.distrust;
  assert(mkdir.kind === "run");
  assertEquals(mkdir.argv.slice(1), [
    "-d",
    "-m",
    "0755",
    "/etc/ca-certificates/trust-source/blocklist",
  ]);
  assert(file.kind === "install-file");
  assertEquals(
    file.dest,
    `/etc/ca-certificates/trust-source/blocklist/${
      p11kitBlocklistFile(DISTRUST_ANCHOR)
    }`,
  );
  assert(extract.kind === "run");
  assertEquals(extract.argv, ["/usr/bin/update-ca-trust", "extract"]);
  // No upgrade can fix the store first, so sudo is asked about the
  // distrust commands up front.
  assert(
    plan.privilegedCommands.some((c) => c[0] === "/usr/bin/update-ca-trust"),
  );
  assert(plan.manual.some((m) => m.includes("pacman -Syu")));
  const docker = planMitigation(status, arch, { transport: "docker" });
  assert(docker.notes.some((n) => n.includes("trust-source/blocklist")));
});

Deno.test("fixedCaCertificates: Arch, Debian and Ubuntu derivatives use the parent; RHEL clones do not", () => {
  assertEquals(
    fixedCaCertificates({ ID: "manjaro", ID_LIKE: "arch" }),
    "3.131.1-1",
  );
  assertEquals(
    fixedCaCertificates({
      ID: "raspbian",
      ID_LIKE: "debian",
      VERSION_ID: "12",
    }),
    "20250419~deb12u2",
  );
  assertEquals(
    fixedCaCertificates({
      ID: "pop",
      ID_LIKE: "ubuntu debian",
      VERSION_ID: "24.04",
    }),
    "20260816ubuntu0.24.04.1",
  );
  assertEquals(
    fixedCaCertificates({
      ID: "linuxmint",
      ID_LIKE: "ubuntu debian",
      VERSION_ID: "22.1",
    }),
    undefined,
  );
  assertEquals(
    fixedCaCertificates({
      ID: "rocky",
      ID_LIKE: "rhel centos fedora",
      VERSION_ID: "9.6",
    }),
    undefined,
  );
});

Deno.test("plan: bundled-store runtimes get no restart line", () => {
  const probe = parseProbe(probeText({
    processes: ["deno|2", "swamp|1", "python3|4"],
  }));
  const plan = planMitigation(assessHost(probe, "a", NOW), probe, {
    transport: "ssh",
  });
  assertEquals(plan.restart, [
    "python3 (4 running): restart so it reloads the CA store",
  ]);
});

Deno.test("plan: agent from a package is upgraded and restarted", () => {
  const probe = parseProbe(probeText({
    anchor: [],
    packages: ["ca-certificates 20250419~deb12u2", "cloudflared 2026.10.1"],
    verify: {
      "emsign-tls": "error 20",
      "aaa-tls": "error 20",
      "aaa-cs": "error 20",
    },
    agents: ["cloudflared|/usr/bin/cloudflared|2026.10.1"],
  }));
  const plan = planMitigation(assessHost(probe, "edge", NOW), probe, {
    transport: "ssh",
  });
  assertEquals(plan.action, "apply");
  assertEquals(
    plan.after.map((s) => s.kind === "run" ? s.argv.join(" ") : ""),
    [
      "/usr/bin/apt-get update -q",
      "/usr/bin/apt-get install -y -q --only-upgrade -o Dpkg::Options::=--force-confold cloudflared",
      "/usr/bin/systemctl try-restart cloudflared",
    ],
  );
  // The restart is best effort, so sudo is not required to allow it.
  assert(!plan.privilegedCommands.some((c) => c[0] === "/usr/bin/systemctl"));
});

// --- privilege -------------------------------------------------------------

Deno.test("privileged commands are sudo -n -- <binary> with no sh -c", () => {
  assertEquals(privilegedArgv(["/usr/bin/apt-get", "update"], true), [
    "/usr/bin/apt-get",
    "update",
  ]);
  assertEquals(privilegedArgv(["/usr/bin/apt-get", "update"], false), [
    "sudo",
    "-n",
    "--",
    "/usr/bin/apt-get",
    "update",
  ]);
  const probe = parseProbe(probeText({}));
  const plan = planMitigation(assessHost(probe, "w", NOW), probe, {
    transport: "ssh",
    conf: DEBIAN_CONF,
  });
  for (const step of [...plan.upgrade, ...plan.distrust]) {
    const text = renderStep(step, {
      sudo: true,
      installPath: "/usr/bin/install",
      brief: true,
    });
    assert(!text.includes("sh -c"), text);
    assertMatch(
      text,
      /^(sudo -n -- '\/|tmp=)|sudo -n -- '\/usr\/bin\/install'/,
    );
  }
});

Deno.test("sudo check asks about full commands, so pinned rules match", () => {
  const commands = [
    ["/usr/bin/apt-get", "update", "-q"],
    [
      "/usr/bin/install",
      "-m",
      "0644",
      STAGE_TEMPLATE,
      "/etc/ca-certificates.conf",
    ],
  ];
  const cmd = sudoCheckCommand(commands);
  assertStringIncludes(cmd, "sudo -n -l '/usr/bin/apt-get' 'update' '-q'");
  assertStringIncludes(cmd, `'${STAGE_TEMPLATE}' '/etc/ca-certificates.conf'`);
  const nopasswdAll = [
    "@@ sudo-ll",
    "Sudoers entry: /etc/sudoers.d/90-cloud-init-users",
    "    RunAsUsers: ALL",
    "    Options: !authenticate",
    "    Commands:",
    "\tALL",
  ];
  assertEquals(
    refusedCommands(commands, ["0|0", "1|1", "junk", ...nopasswdAll]),
    [commands[1]],
  );
  assertEquals(refusedCommands(commands, []), commands);
  assertStringIncludes(cmd, "echo '@@ sudo-ll'; sudo -n -ll 2>/dev/null");
});

// `sudo -n -ll` from an Omarchy workstation: a password rule for ALL, plus
// NOPASSWD rules that let sudo list without a password.
const OMARCHY_SUDO_LL = [
  "Matching Defaults entries for seth on cypress:",
  "    secure_path=/usr/local/sbin\\:/usr/local/bin\\:/usr/bin, passwd_tries=10",
  "",
  "User seth may run the following commands on cypress:",
  "",
  "Sudoers entry: /etc/sudoers.d/04_seth",
  "    RunAsUsers: ALL",
  "    Commands:",
  "\tALL",
  "",
  "Sudoers entry: /etc/sudoers.d/omarchy-dns",
  "    RunAsUsers: root",
  "    Options: !authenticate",
  "    Commands:",
  "\t/usr/bin/omarchy-dns Cloudflare",
  "\t/usr/bin/omarchy-dns Google",
];

Deno.test("sudo pre-check refuses a command whose rule would ask for a password", () => {
  const commands = [["/usr/sbin/install"], [
    "/usr/sbin/update-ca-trust",
    "extract",
  ]];
  // sudo -n -l passes both: the ALL rule permits them, password or not.
  const lines = ["0|0", "1|0", "@@ sudo-ll", ...OMARCHY_SUDO_LL];
  assertEquals(refusedCommands(commands, lines), commands);

  // NOPASSWD: ALL, as on most cloud images.
  const cloud = [
    "User ubuntu may run the following commands on host:",
    "",
    "Sudoers entry: /etc/sudoers.d/90-cloud-init-users",
    "    RunAsUsers: ALL",
    "    Options: !authenticate",
    "    Commands:",
    "\tALL",
  ];
  assertEquals(
    refusedCommands(commands, ["0|0", "1|0", "@@ sudo-ll", ...cloud]),
    [],
  );

  // A drop-in after the password rule for exactly these binaries wins,
  // because sudoers uses the last matching entry.
  const dropIn = [
    ...OMARCHY_SUDO_LL,
    "",
    "Sudoers entry: /etc/sudoers.d/emudhra",
    "    RunAsUsers: root",
    "    Options: !authenticate",
    "    Commands:",
    "\t/usr/sbin/install",
  ];
  assertEquals(
    refusedCommands(commands, ["0|0", "1|0", "@@ sudo-ll", ...dropIn]),
    [
      commands[1],
    ],
  );

  // A NOPASSWD rule pinned to other arguments does not decide: sudo falls
  // back to the password rule before it.
  const apt = [
    "/usr/bin/apt-get",
    "install",
    "-y",
    "-q",
    "--only-upgrade",
    "-o",
    "Dpkg::Options::=--force-confold",
  ];
  const pinned = [
    ...OMARCHY_SUDO_LL,
    "",
    "Sudoers entry: /etc/sudoers.d/emudhra",
    "    RunAsUsers: root",
    "    Options: !authenticate",
    "    Commands:",
    "\t/usr/bin/apt-get install -y -q --only-upgrade -o Dpkg\\:\\:Options\\:\\:=--force-confold ca-certificates",
    "\t/usr/bin/apt-get update -q",
  ];
  const pinnedList = parseSudoList(pinned);
  assert(runsWithoutPassword([...apt, "ca-certificates"], pinnedList));
  assert(
    !runsWithoutPassword(
      [...apt, "ca-certificates", "ca-certificates-java"],
      pinnedList,
    ),
  );
  assert(runsWithoutPassword(["/usr/bin/apt-get", "update", "-q"], pinnedList));
  // "" allows no arguments; a wildcard spans spaces; ^...$ is a regex.
  const forms = parseSudoList([
    "Sudoers entry: /etc/sudoers.d/x",
    "    RunAsUsers: root",
    "    Options: !authenticate",
    "    Commands:",
    '\t/usr/sbin/update-ca-certificates ""',
    "\t/usr/bin/dnf -y upgrade *",
    "\t/usr/bin/apk ^(update|upgrade ca-certificates(-bundle)?)$",
  ]);
  assert(runsWithoutPassword(["/usr/sbin/update-ca-certificates"], forms));
  assert(
    !runsWithoutPassword(["/usr/sbin/update-ca-certificates", "-f"], forms),
  );
  assert(
    runsWithoutPassword(
      ["/usr/bin/dnf", "-y", "upgrade", "ca-certificates"],
      forms,
    ),
  );
  assert(runsWithoutPassword(["/usr/bin/apk", "update"], forms));
  assert(!runsWithoutPassword(["/usr/bin/apk", "add", "curl"], forms));

  // The staged install stands for any arguments, so an install rule that
  // allows none does not cover it.
  assert(
    !runsWithoutPassword(
      ["/usr/sbin/install"],
      parseSudoList([
        "Sudoers entry: /etc/sudoers.d/x",
        "    RunAsUsers: root",
        "    Options: !authenticate",
        "    Commands:",
        '\t/usr/sbin/install ""',
      ]),
    ),
  );

  // ...but `install *` allows any arguments, so it does.
  assert(
    runsWithoutPassword(
      ["/usr/sbin/install"],
      parseSudoList([
        "Sudoers entry: /etc/sudoers.d/x",
        "    RunAsUsers: root",
        "    Options: !authenticate",
        "    Commands:",
        "\t/usr/sbin/install *",
      ]),
    ),
  );
  // A listing this parser cannot read refuses rather than trusting sudo -l.
  assertEquals(
    refusedCommands(commands, ["0|0", "1|0", "@@ sudo-ll"]),
    commands,
  );

  // Defaults !authenticate makes every rule passwordless.
  const list = parseSudoList([
    "Matching Defaults entries for u on h:",
    "    !authenticate",
    "",
    "Sudoers entry: /etc/sudoers",
    "    RunAsUsers: ALL",
    "    Commands:",
    "\tALL",
  ]);
  assert(runsWithoutPassword(["/usr/sbin/install"], list));
  // A rule that only runs as another user does not count.
  assert(
    !runsWithoutPassword(
      ["/usr/sbin/install"],
      parseSudoList([
        "Sudoers entry: /etc/sudoers",
        "    RunAsUsers: backup",
        "    Options: !authenticate",
        "    Commands:",
        "\tALL",
      ]),
    ),
  );
});

Deno.test("mitigation script is self-contained and has no sudo", () => {
  const probe = parseProbe(probeText({
    os: FEDORA_43,
    conf: [],
    verify: { "emsign-tls": "OK", "aaa-tls": "error 20", "aaa-cs": "error 20" },
  }));
  const status = assessHost(probe, "db-1", NOW);
  const plan = planMitigation(status, probe, { transport: "ssh" });
  const script = renderMitigationScript("db-1", plan, "/usr/bin/install");
  assert(script.startsWith("#!/bin/sh\n"));
  assertStringIncludes(script, "set -eu");
  assertStringIncludes(script, DISTRUST_ANCHOR.pem.split("\n")[1]);
  assertStringIncludes(script, anchorMarker());
  assert(
    !script.includes("sudo -n"),
    "the user runs it with sudo; it does not call sudo itself",
  );
  // Here-document terminators must start at column 0 or sh never ends them,
  // and the installed file's content must not be indented.
  const lines = script.split("\n");
  const terminators = lines.filter((l) => l.trim() === "EMUDHRA_FILE");
  assert(terminators.length > 0);
  assert(terminators.every((l) => l === "EMUDHRA_FILE"));
  assert(lines.includes("-----BEGIN CERTIFICATE-----"));
});

// --- review fixes ----------------------------------------------------------

Deno.test("assertSafeSshTarget refuses option-like or odd hosts and users", () => {
  assertSafeSshTarget("ubuntu", "10.0.1.50");
  assertSafeSshTarget("deploy", "web-1.example.com");
  assertSafeSshTarget("root", "fe80::1%eth0");
  assertThrows(() => assertSafeSshTarget("root", "-oProxyCommand=id"));
  assertThrows(() => assertSafeSshTarget("-oProxyCommand=id", "host"));
  assertThrows(() => assertSafeSshTarget("root", "host name"));
  assertThrows(() => assertSafeSshTarget("root", "a@b"));
  assertThrows(() => assertSafeSshTarget("root", ""));
});

Deno.test("a Java store that cannot be read is unknown, not fixed", async () => {
  const s = await assess(probeText({
    anchor: [],
    verify: {
      "emsign-tls": "error 20",
      "aaa-tls": "error 20",
      "aaa-cs": "error 20",
    },
    stores: [
      ...(await storeLines(
        "java",
        "",
        "/usr/lib/jvm/x/lib/security/cacerts",
        new Uint8Array([0xfe, 0xed, 0xfe, 0xed, 0, 0, 0, 9]),
      )),
      "java|0000000000000000000000000000000000000000000000000000000000000000||/opt/big/cacerts",
      "blob 0000000000000000000000000000000000000000000000000000000000000000 TOOBIG",
    ],
  }));
  assertEquals(s.components.map((c) => c.status), ["unknown", "unknown"]);
  assert(s.unreadable.some((u) => u.includes("larger than")));
});

Deno.test("curl exit 35 is unreachable, not rejected", () => {
  const probe = parseProbe(probeText({ live: ["curl|emsign|35"] }));
  assertEquals(assessHost(probe, "w", NOW).liveCheck[0].result, "unreachable");
});

Deno.test("Alpine plan refreshes the package index before upgrading", () => {
  const probe = parseProbe(probeText({
    os: ["ID=alpine", "VERSION_ID=3.22.6"],
    tools: [
      "apk /sbin/apk",
      "update-ca-certificates /usr/sbin/update-ca-certificates",
    ],
    conf: [],
  }));
  const plan = planMitigation(assessHost(probe, "a", NOW), probe, {
    transport: "ssh",
  });
  assertEquals(
    plan.upgrade.map((s) => s.kind === "run" ? s.argv.slice(1).join(" ") : ""),
    ["update", "upgrade ca-certificates", ""],
  );
});

Deno.test("bundle-only Alpine upgrades ca-certificates-bundle and skips the rebuild", () => {
  const probe = parseProbe(probeText({
    os: ["ID=alpine", "VERSION_ID=3.22.6"],
    tools: ["apk /sbin/apk"],
    packages: ["ca-certificates-bundle 20250911-r0"],
    conf: [],
  }));
  const status = assessHost(probe, "a", NOW);
  assertEquals(status.osStore.caCertificates.installed, "20250911-r0");
  const plan = planMitigation(status, probe, { transport: "ssh" });
  assertEquals(
    plan.upgrade.map((s) => s.kind === "run" ? s.argv.slice(1).join(" ") : ""),
    ["update", "upgrade ca-certificates-bundle"],
  );
});

Deno.test("privileged steps use system tool paths, never a user's own", () => {
  const probe = parseProbe(probeText({
    tools: [
      "apt-get /home/deploy/bin/apt-get",
      "update-ca-certificates /usr/sbin/update-ca-certificates",
      "install /usr/bin/install",
      "openssl /usr/bin/openssl",
    ],
  }));
  assertEquals(tool(probe, "apt-get"), "apt-get");
  assertEquals(
    tool(probe, "update-ca-certificates"),
    "/usr/sbin/update-ca-certificates",
  );
  const plan = planMitigation(assessHost(probe, "w", NOW), probe, {
    transport: "ssh",
    conf: DEBIAN_CONF,
  });
  const argvs = [...plan.upgrade, ...plan.distrust].flatMap((st) =>
    st.kind === "run" ? [st.argv[0]] : []
  );
  assert(argvs.length > 0);
  assert(argvs.every((a) => !a.startsWith("/home/")));
});

Deno.test("id section: a missing uid line does not shift the hostname", () => {
  const text = probeText({}).replace("uid=0\n", "");
  const probe = parseProbe(text);
  assertEquals(probe.uid, undefined);
  assertEquals(probe.hostname, "host-1");
});

Deno.test("a missing trailing zero compares equal; swamp's sha suffix still counts as fixed", () => {
  assertEquals(
    compareDottedVersions("20261021.223953", "20261021.223953.0"),
    0,
  );
  assertEquals(runtimeStatus("swamp", "20261021.223953").status, "fixed");
  assertEquals(
    runtimeStatus("swamp", "20261021.223953.0-sha.ea2a36f5").status,
    "fixed",
  );
  assert(compareDottedVersions("1.0.1", "1.0") > 0);
});

Deno.test("script upgrades and agent restarts are best effort under set -e", () => {
  const probe = parseProbe(probeText({
    tools: [
      "apt-get /usr/bin/apt-get",
      "update-ca-certificates /usr/sbin/update-ca-certificates",
      "install /usr/bin/install",
      "openssl /usr/bin/openssl",
      "systemctl /usr/bin/systemctl",
    ],
    packages: [
      "ca-certificates 20230311+deb12u1",
      "cloudflared 2026.10.1",
    ],
    agents: ["cloudflared|/usr/bin/cloudflared|2026.10.1"],
  }));
  const plan = planMitigation(assessHost(probe, "w", NOW), probe, {
    transport: "ssh",
    conf: DEBIAN_CONF,
  });
  const restart = plan.after.find((s) =>
    s.kind === "run" && s.argv.includes("try-restart")
  );
  assert(restart && restart.kind === "run" && restart.bestEffort);
  const script = renderMitigationScript("w", plan, "/usr/bin/install");
  assertStringIncludes(
    script,
    "'/usr/bin/apt-get' 'update' '-q' || echo 'emudhra: refresh package lists failed; continuing' >&2",
  );
  assertStringIncludes(script, "'try-restart' 'cloudflared' || echo");
});

Deno.test("no openssl: AAA in the bundle is trusted through the AAA path and distrusted", () => {
  const probe = parseProbe(probeText({
    tools: [],
    anchor: ["aaa /etc/ssl/certs/ca-certificates.crt"],
    verify: { "emsign-tls": "", "aaa-tls": "", "aaa-cs": "" },
  }));
  assertEquals(probe.anchorInBundles, []);
  assertEquals(probe.aaaInBundles, ["/etc/ssl/certs/ca-certificates.crt"]);
  const s = assessHost(probe, "old-1", NOW);
  assertEquals(s.osStore.verdict, "trusted");
  assertEquals(s.osStore.trustedPaths, ["aaa"]);
  assertEquals(s.riskLevel, "critical");
  assertEquals(rootsToDistrust(s).map((r) => r.name), [
    DISTRUST_ANCHOR.name,
    AAA_ROOT.name,
  ]);
});

Deno.test("probe greps both the emSign and AAA anchors", () => {
  const script = buildProbeScript({ searchPaths: [], liveCheck: false });
  assertStringIncludes(script, shQuote(anchorMarker(AAA_ROOT)));
  assertStringIncludes(script, 'echo "aaa $b"');
});

Deno.test("pre-release tags sort below the release numbers they precede", () => {
  assert(compareDottedVersions("1.27rc1", "1.27.3") < 0);
  assert(compareDottedVersions("1.27.3", "1.27rc1") > 0);
  assertEquals(isFixedOnBranches("1.27rc1", ["1.26.10", "1.27.3"], 2), false);
});

Deno.test("Debian script edits ca-certificates.conf in place, never with a stale copy", () => {
  const probe = parseProbe(probeText({}));
  const status = assessHost(probe, "w", NOW);
  const plan = planMitigation(status, probe, {
    transport: "ssh",
    conf: DEBIAN_CONF,
  });
  const script = renderMitigationScript("w", plan, "/usr/bin/install", [
    DISTRUST_ANCHOR,
    AAA_ROOT,
  ]);
  assertStringIncludes(
    script,
    "sed -i -e 's|^[[:space:]]*mozilla/emSign_ECC_Root_CA_-_G3\\.crt[[:space:]]*$|!mozilla/emSign_ECC_Root_CA_-_G3.crt|' -e 's|^[[:space:]]*mozilla/Comodo_AAA_Services_root\\.crt[[:space:]]*$|!mozilla/Comodo_AAA_Services_root.crt|' /etc/ca-certificates.conf",
  );
  assert(
    !script.includes("mozilla/Amazon_Root_CA_1.crt"),
    "no inlined conf copy",
  );
  assertStringIncludes(
    script,
    `[ -z "$(tail -c1 /etc/ca-certificates.conf)" ] || echo >> /etc/ca-certificates.conf`,
  );
  assertStringIncludes(
    script,
    "grep -qxF '!mozilla/Comodo_AAA_Services_root.crt' /etc/ca-certificates.conf || echo '!mozilla/Comodo_AAA_Services_root.crt' >> /etc/ca-certificates.conf",
  );
});

Deno.test("webpki-roots 0.26.x alone is exposed; unknown components are not clean", () => {
  const probe = parseProbe(probeText({
    packages: ["ca-certificates 20250419~deb12u2"],
    anchor: [],
    verify: {
      "emsign-tls": "error 20",
      "aaa-tls": "error 20",
      "aaa-cs": "error 20",
    },
    cargo: ["/srv/rs/Cargo.lock|webpki-roots|0.26.3"],
    agents: ["cloudflared|/usr/bin/cloudflared|"],
  }));
  const s = assessHost(probe, "rs-1", NOW);
  assertEquals(
    s.components.find((c) => c.name === "webpki-roots")?.status,
    "exposed",
  );
  assert(s.unreadable.some((u) => u.startsWith("cloudflared")));
  assert(s.riskLevel !== "none");
});

Deno.test("wrapScript keeps the script's own exit status", () => {
  // The target's own locale would translate the messages mitigate matches.
  assert(wrapScript("true").startsWith("LC_ALL=C; export LC_ALL\n"));
  const wrapped = wrapScript("false");
  assertEquals(
    wrapped,
    "LC_ALL=C; export LC_ALL\nemudhra_main() {\nfalse\n}\nemudhra_main </dev/null\n",
  );
});

Deno.test("staged install passes along install's failure", () => {
  const text = renderStep(
    {
      kind: "install-file",
      dest: "/etc/x",
      content: "a\n",
      mode: "0644",
      why: "w",
    },
    { sudo: true, installPath: "/usr/bin/install" },
  );
  assertStringIncludes(text, `tmp=$(mktemp ${STAGE_TEMPLATE}) || exit "$?"`);
  // A failed write must stop before install copies a partial file into place.
  assertStringIncludes(
    text,
    `cat > "$tmp" <<'EMUDHRA_FILE' || { rc=$?; rm -f "$tmp"; exit "$rc"; }\na\nEMUDHRA_FILE`,
  );
  assertStringIncludes(
    text,
    `"$tmp" '/etc/x' || { rc=$?; rm -f "$tmp"; exit "$rc"; }`,
  );
});

Deno.test("staged heredoc terminator never matches a content line", () => {
  const text = renderStep(
    {
      kind: "install-file",
      dest: "/etc/x",
      content: "a\nEMUDHRA_FILE\nEMUDHRA_FILE_\nb\n",
      mode: "0644",
      why: "w",
    },
    { sudo: false, installPath: "/usr/bin/install" },
  );
  assertStringIncludes(text, `<<'EMUDHRA_FILE__'`);
  assertStringIncludes(text, "\nb\nEMUDHRA_FILE__\n");
});

Deno.test("fixed package but still trusted: says so instead of 'no fix known'", () => {
  const probe = parseProbe(probeText({
    packages: ["ca-certificates 20250419~deb12u2"],
  }));
  const s = assessHost(probe, "web-1", NOW);
  assertEquals(s.osStore.verdict, "trusted");
  assertEquals(s.osStore.caCertificates.patched, "fixed");
  assert(s.recommendations.some((r) => r.includes("at a fixed version")));
  assert(
    !s.recommendations.some((r) => r.includes("no fixed ca-certificates")),
  );
});

Deno.test("splitList drops blanks and duplicate hosts", () => {
  assertEquals(splitList(" a, b,,a ,c,b"), ["a", "b", "c"]);
});

Deno.test("an old Go alone is medium risk on a clean store", () => {
  const probe = parseProbe(probeText({
    packages: ["ca-certificates 20250419~deb12u2"],
    anchor: [],
    verify: {
      "emsign-tls": "error 20",
      "aaa-tls": "error 20",
      "aaa-cs": "error 20",
    },
    runtimes: ["go|/usr/local/go/bin/go|1.26.9"],
  }));
  const s = assessHost(probe, "build-1", NOW);
  assertEquals(s.components.find((c) => c.name === "go")?.status, "exposed");
  assertEquals(s.riskLevel, "medium");
});

Deno.test("apk revisions compare numerically", () => {
  assert(compareDottedVersions("20260909-r10", "20260909-r3") > 0);
  assert(compareDottedVersions("20261020-r0", "20260909-r3") > 0);
});

Deno.test("assertSafeDockerRef refuses option-like names", () => {
  assertSafeDockerRef("dockerImage", "alpine:3.22");
  assertSafeDockerRef("dockerImage", "ghcr.io/org/app@sha256:abc");
  assertThrows(() => assertSafeDockerRef("dockerContainer", "--privileged"));
  assertThrows(() => assertSafeDockerRef("dockerImage", "a b"));
});

Deno.test("webpki-roots before 0.26 and certifi with AAA are exposed", async () => {
  const s = await assess(probeText({
    anchor: [],
    verify: {
      "emsign-tls": "error 20",
      "aaa-tls": "error 20",
      "aaa-cs": "error 20",
    },
    cargo: ["/srv/rs/Cargo.lock|webpki-roots|0.25.4"],
    stores: await storeLines(
      "certifi",
      "2024.2.2",
      "/srv/py/certifi/cacert.pem",
      AAA_ROOT.pem,
    ),
  }));
  assertEquals(s.components.map((c) => [c.name, c.status]), [
    ["certifi", "exposed"],
    ["webpki-roots", "exposed"],
  ]);
});

Deno.test("hex lockfiles: Erlang certifi has no fix, castore and tls_certificate_check by version", () => {
  const out = [
    "@@ hex",
    "/srv/ex/mix.lock|castore|1.0.21",
    "/srv/ex/mix.lock|certifi|2.17.0",
    "/srv/erl/rebar.lock|tls_certificate_check|1.36.0",
    "/srv/ex2/mix.lock|castore|1.0.22",
    "@@ end",
  ].join("\n");
  const probe = parseProbe(
    probeText({ anchor: [] }).replace("@@ end\n", out + "\n"),
  );
  const s = assessHost(probe, "x", NOW);
  const hex = s.components.filter((c) => c.kind === "hex");
  assertEquals(hex.map((c) => [c.name, c.version, c.status]), [
    ["hex castore", "1.0.21", "exposed"],
    ["hex certifi", "2.17.0", "no-fix-released"],
    ["hex tls_certificate_check", "1.36.0", "fixed"],
    ["hex castore", "1.0.22", "fixed"],
  ]);
});

Deno.test("probe searches mix.lock and rebar.lock only under searchPaths", () => {
  assert(
    !buildProbeScript({ searchPaths: [], liveCheck: false }).includes(
      "mix.lock",
    ),
  );
  const script = buildProbeScript({ searchPaths: ["/srv"], liveCheck: false });
  assertStringIncludes(script, "-name mix.lock -o -name rebar.lock");
});

Deno.test("searchPaths must be absolute so find never reads one as an option", () => {
  assertSafeSearchPaths(["/srv", "/opt/apps"]);
  assertThrows(() => assertSafeSearchPaths(["-delete"]));
  assertThrows(() => assertSafeSearchPaths(["srv"]));
  assertThrows(() =>
    buildProbeScript({ searchPaths: ["-delete"], liveCheck: false })
  );
});

Deno.test("a target that throws still writes and finalizes its log", async () => {
  const lines: string[] = [];
  let finalized = 0;
  const log = {
    writeLine: (l: string) => {
      lines.push(l);
      return Promise.resolve();
    },
    writeText: () => Promise.resolve(),
    finalize: () => {
      finalized++;
      return Promise.resolve({ name: "web-1-log" });
    },
  };
  let caught: unknown;
  try {
    await withTargetLog(log, () => {
      lines.push("Checking SSH connectivity...");
      return Promise.reject(new Error("Permission denied (publickey)"));
    });
  } catch (e) {
    caught = e;
  }
  assert(caught instanceof Error);
  assertEquals(caught.message, "Permission denied (publickey)");
  assertEquals(finalized, 1);
  assert(lines.some((l) => l.includes("ERROR: Permission denied")));
  assertEquals(failureLog(caught), [{ name: "web-1-log" }]);
  assertEquals(failureLog(new Error("no log")), []);
  // On success the caller finalizes, so the wrapper must not.
  assertEquals(await withTargetLog(log, () => Promise.resolve(7)), 7);
  assertEquals(finalized, 1);
});

Deno.test("no openssl: the OS bundle is judged by public key", async () => {
  const noOpenssl = ROOT_TOOLS.filter((t) => !t.startsWith("openssl "));
  const exposed = await assess(probeText({
    tools: noOpenssl,
    verify: { "emsign-tls": "", "aaa-tls": "", "aaa-cs": "" },
    stores: await storeLines(
      "os-bundle",
      "",
      "/etc/ssl/certs/ca-certificates.crt",
      `${DISTRUST_ANCHOR.pem}\n${AAA_ROOT.pem}\n`,
    ),
  }));
  assertEquals(exposed.osStore.verdict, "trusted");
  assertEquals(exposed.osStore.verdictMethod, "public-key");
  assertEquals(exposed.osStore.trustedPaths, ["emsign", "aaa"]);
  assert(!exposed.unreadable.some((u) => u.includes("openssl")));

  const clean = await assess(probeText({
    tools: noOpenssl,
    anchor: [],
    verify: { "emsign-tls": "", "aaa-tls": "", "aaa-cs": "" },
    stores: await storeLines(
      "os-bundle",
      "",
      "/etc/ssl/certs/ca-certificates.crt",
      "# no CAs\n",
    ),
  }));
  // A bundle with no certificates can't be judged: unreadable, not clean.
  assertEquals(clean.osStore.verdict, "unknown");
});

Deno.test("probe script splits PATH without globbing and skips relative entries", () => {
  const script = buildProbeScript({ searchPaths: [], liveCheck: false });
  assertStringIncludes(
    script,
    "set -f; IFS=:; set -- $PATH; unset IFS; set +f",
  );
  assertStringIncludes(script, 'case "$d" in /*) ;; *) continue;; esac');
  assertStringIncludes(script, "@@ stores");
  assertStringIncludes(script, "@@ electron");
});

Deno.test("parseProbe keeps pipes in store and electron paths", () => {
  const sha = "A".repeat(64);
  const probe = parseProbe(
    `@@ stores\nbundle|${sha}||/srv/a|b/ca.pem\nblob ${sha} TOOBIG\n@@ electron\n44.9.1|/opt/x|y\n@@ end\n`,
  );
  assertEquals(probe.stores[0].path, "/srv/a|b/ca.pem");
  assertEquals(probe.blobs.get(sha), undefined);
  assert(probe.blobs.has(sha));
  assertEquals(probe.electron[0].path, "/opt/x|y");
});

// --- macOS -----------------------------------------------------------------

const MACOS = [
  "ID=macos",
  "VERSION_ID=15.7",
  'PRETTY_NAME="macOS 15.7"',
];

/** Probe output from a Mac, with one security verify-cert line per certificate. */
function macProbe(
  verdict: (c: (typeof COMPROMISED_CERTS)[number]) => string,
  trust: string[] = [],
): string {
  const text = probeText({
    uid: "501",
    os: MACOS,
    tools: [
      "sudo /usr/bin/sudo",
      "openssl /usr/bin/openssl",
      "curl /usr/bin/curl",
    ],
    packages: [],
    bundle: "",
    anchor: [],
    conf: [],
  });
  const verify = COMPROMISED_CERTS.map((c) =>
    `${c.sha256.slice(0, 16)} ${verdict(c)}`
  );
  return text.replace(
    /@@ verify\n[\s\S]*?(?=@@ stores)/,
    ["@@ macos-trust", ...trust, "@@ verify", ...verify, ""].join("\n"),
  );
}

Deno.test("macOS: Apple's block list rejects the TLS intermediates; AAA code-signing cross-signs still verify", () => {
  const s = assessHost(
    parseProbe(
      macProbe((c) =>
        c.usage === "code-signing" && c.path === "aaa"
          ? "OK"
          : "rejected revoked"
      ),
    ),
    "mac-1",
    NOW,
  );
  assertEquals(s.os.storeFamily, "macos");
  assertEquals(s.osStore.verdict, "not-trusted");
  assertEquals(s.osStore.verdictMethod, "security-verify-cert");
  assertEquals(s.osStore.codeSigningTrusted, "trusted");
  assertEquals(s.osStore.certificates.length, 16);
  assert(
    !s.unreadable.some((u) => u.includes("bundle") || u.includes("openssl")),
  );
  assertEquals(s.osStore.macos, { denyTrust: [] });
});

Deno.test("macOS: an unpatched Mac is trusted and pointed at the update or mitigate", () => {
  const s = assessHost(parseProbe(macProbe(() => "OK")), "mac-2", NOW);
  assertEquals(s.osStore.verdict, "trusted");
  assertEquals(s.riskLevel, "critical");
  assert(s.recommendations.some((r) => r.includes("Apple blocked")));
  assert(!s.recommendations.some((r) => r.includes("ca-certificates")));
});

Deno.test("macOS: a certificate security could not read is unknown, not rejected", () => {
  const s = assessHost(
    parseProbe(macProbe(() => "error unreadable")),
    "mac-3",
    NOW,
  );
  assertEquals(s.osStore.verdict, "unknown");
});

Deno.test("parseTrustSettings lists certificates with a deny result", () => {
  const dump = [
    "Number of trusted certs = 2",
    "Cert 0: EM DV TLS CA - G3B",
    "   Number of trust settings : 1",
    "   Trust Setting 0:",
    "      Policy OID            : Basic X.509",
    "      Result Type           : kSecTrustSettingsResultDeny",
    "Cert 1: Corp Root",
    "   Trust Setting 0:",
    "      Result Type           : kSecTrustSettingsResultTrustRoot",
  ];
  assertEquals(parseTrustSettings(dump), ["EM DV TLS CA - G3B"]);
  const s = assessHost(
    parseProbe(macProbe(() => "rejected untrusted", dump)),
    "mac-4",
    NOW,
  );
  assertEquals(s.osStore.macos, { denyTrust: ["EM DV TLS CA - G3B"] });
});

// --- transport -------------------------------------------------------------

Deno.test("parseOsDetection: uname answers and Windows shells", () => {
  const r = (stdout: string, stderr = "", exitCode = 0) => ({
    stdout,
    stderr,
    exitCode,
  });
  assertEquals(parseOsDetection(r("Linux\n")), "linux");
  assertEquals(parseOsDetection(r("Darwin\n")), "macos");
  assertEquals(parseOsDetection(r("FreeBSD\n")), "linux");
  assertEquals(parseOsDetection(r("MINGW64_NT-10.0-26200\n")), "windows");
  assertEquals(parseOsDetection(r("MSYS_NT-10.0\n")), "windows");
  assertEquals(parseOsDetection(r("CYGWIN_NT-10.0\n")), "windows");
  // cmd.exe, Windows PowerShell 5.1 and pwsh 7 word it differently.
  assertEquals(
    parseOsDetection(
      r(
        "",
        "'uname' is not recognized as an internal or external command,\r\noperable program or batch file.",
        1,
      ),
    ),
    "windows",
  );
  assertEquals(
    parseOsDetection(
      r(
        "",
        "uname : The term 'uname' is not recognized as the name of a cmdlet, function, script file, or operable program.",
        1,
      ),
    ),
    "windows",
  );
  assertEquals(
    parseOsDetection(
      r(
        "",
        "uname: The term 'uname' is not recognized as a name of a cmdlet",
        1,
      ),
    ),
    "windows",
  );
  assertThrows(
    () => parseOsDetection(r("", "Permission denied", 1)),
    Error,
    "set targetOs",
  );
});

Deno.test("scriptCommand: sh over each transport, PowerShell through the launcher", () => {
  const sh = { shell: "sh" as const, text: "echo hi" };
  const ps = { shell: "powershell" as const, text: "Say 'hi'" };
  const ssh = scriptCommand(
    { kind: "ssh", args: ["--", "u@h"], os: "linux" },
    sh,
  );
  assertEquals(ssh.cmd, ["ssh", "--", "u@h", "sh -s"]);
  assertStringIncludes(ssh.input, "emudhra_main()");
  const win = scriptCommand(
    { kind: "ssh", args: ["--", "u@h"], os: "windows" },
    ps,
  );
  assertMatch(
    win.cmd[3],
    /^powershell\.exe -NoProfile -NonInteractive -ExecutionPolicy Bypass -EncodedCommand [A-Za-z0-9+/=]+$/,
  );
  assert(win.input.endsWith("# emudhra-probe-end\n"));
  assertEquals(
    scriptCommand({ kind: "docker", container: "c1", os: "linux" }, sh).cmd,
    ["docker", "exec", "-i", "c1", "sh", "-s"],
  );
  assertEquals(
    scriptCommand({ kind: "local", os: "windows" }, ps).cmd[0],
    "powershell.exe",
  );
});

const QUIET = { info: () => {}, debug: () => {} };

Deno.test({
  name: "runCommand returns when a background child keeps the pipes open",
  ignore: Deno.build.os === "windows",
  fn: async () => {
    const t0 = Date.now();
    const r = await runCommand(
      ["sh", "-c", "sleep 20 & echo hi"],
      undefined,
      QUIET,
      60_000,
      // The grace after a normal exit, shortened from 30 s for the test.
      1_000,
    );
    assertEquals(r.stdout.trim(), "hi");
    assert(Date.now() - t0 < 10_000, "waited for the background child");
  },
  // The background sleep outlives the test by design.
  sanitizeOps: false,
  sanitizeResources: false,
});

Deno.test({
  name: "runCommand stops a command at its timeout",
  ignore: Deno.build.os === "windows",
  fn: async () => {
    await assertRejects(
      () => runCommand(["sh", "-c", "sleep 30"], "", QUIET, 300),
      Error,
      "did not finish",
    );
  },
});

Deno.test("macOS mitigation: a manual script with deny trust settings, nothing applied remotely", () => {
  const probe = parseProbe(
    macProbe((c) =>
      c.usage === "tls" && c.path === "aaa" ? "OK" : "rejected revoked"
    ),
  );
  const status = assessHost(probe, "mac", NOW);
  const plan = planMitigation(status, probe, { transport: "ssh" });
  assertEquals(plan.action, "manual");
  assertEquals([...plan.upgrade, ...plan.distrust, ...plan.after], []);
  assert(plan.manualScript);
  assertEquals(
    (plan.manualScript.match(
      /security add-trusted-cert -d -r deny -k \/Library\/Keychains\/System\.keychain/g,
    ) ?? []).length,
    6,
  );
  assertStringIncludes(plan.manualScript, "trap 'rm -rf \"$d\"' EXIT");
  assert(plan.manual.some((m) => m.includes("MDM")));
});

// --- review findings carried from 3765 -------------------------------------

Deno.test("sudoers: a negated item after ALL refuses; a bare command never passes", () => {
  const list = {
    defaults: [],
    entries: [{
      runAs: ["root"],
      options: ["!authenticate"],
      commands: ["ALL", "!/usr/bin/apt-get"],
    }],
  };
  assertEquals(
    runsWithoutPassword(["/usr/bin/apt-get", "update"], list),
    false,
  );
  assertEquals(runsWithoutPassword(["/usr/bin/dnf", "upgrade"], list), true);
  assertEquals(runsWithoutPassword(["apt-get", "update"], list), false);
  // The last matching entry decides even when an earlier one allows.
  const later = {
    defaults: [],
    entries: [
      { runAs: ["root"], options: ["!authenticate"], commands: ["ALL"] },
      { runAs: ["root"], options: [], commands: ["!/usr/bin/apt-get"] },
    ],
  };
  assertEquals(runsWithoutPassword(["/usr/bin/apt-get"], later), false);
});

Deno.test("compareDottedVersions: a pre-release on a newer line is newer than the older fix", () => {
  assert(compareDottedVersions("1.28rc1", "1.27.3") > 0);
  assert(compareDottedVersions("1.27rc1", "1.27.3") < 0);
  assert(compareDottedVersions("3.20.1-r10", "3.20.1-r3") > 0);
});

Deno.test("buildTransport: localhost in a hosts list is refused; mitigate requires a known host key", () => {
  assertThrows(
    () =>
      buildTransport({ targetHost: "localhost", sshUser: "u", listed: true }),
    Error,
    "hosts list",
  );
  assertEquals(
    buildTransport({ targetHost: "localhost", sshUser: "u" }).kind,
    "local",
  );
  const scan = buildTransport({ targetHost: "h1", sshUser: "u" });
  const mit = buildTransport({
    targetHost: "h1",
    sshUser: "u",
    strictHostKeys: true,
  });
  assert(scan.kind === "ssh" && mit.kind === "ssh");
  assert(scan.args.includes("StrictHostKeyChecking=accept-new"));
  assert(mit.args.includes("StrictHostKeyChecking=yes"));
});

Deno.test("dataName makes IPv6 and odd hosts safe data names", () => {
  assertEquals(dataName("fe80::1%eth0"), "fe80-1-eth0");
  assertEquals(dataName("web-1.example.com"), "web-1.example.com");
});

Deno.test("parseProbe keeps pipes in runtime, agent and lockfile paths", () => {
  const probe = parseProbe(
    "@@ runtimes\nnode|/opt/a|b/node|v24.22.1\n@@ agents\ncloudflared|/x|y/cf|2026.10.2\n@@ cargo\n/srv/a|b/Cargo.lock|webpki-roots|1.0.10\n@@ end\n",
  );
  assertEquals(probe.runtimes[0], {
    name: "node",
    path: "/opt/a|b/node",
    version: "24.22.1",
  });
  assertEquals(probe.agents[0].path, "/x|y/cf");
  assertEquals(probe.cargo[0], {
    file: "/srv/a|b/Cargo.lock",
    crate: "webpki-roots",
    version: "1.0.10",
  });
});

Deno.test("live check ignores proxies and needs no timeout(1)", () => {
  const script = buildProbeScript({ searchPaths: [], liveCheck: true });
  assertStringIncludes(script, "curl --noproxy '*'");
  assert(!script.includes("timeout 15"));
  assertStringIncludes(script, "( sleep 15; kill $p ) >/dev/null 2>&1 &");
});

Deno.test("assertDistinctDataNames refuses hosts that would share a data name", () => {
  assertThrows(
    () => assertDistinctDataNames(["a:b", "a-b"]),
    Error,
    "share the data name a-b",
  );
  assertDistinctDataNames(["a", "b", "a"]); // splitList drops repeats anyway
});

Deno.test("an empty blob (no base64 on the target) is reported as not sent", async () => {
  const sha = "B".repeat(64);
  const s = await assess(
    probeText({
      stores: [
        `certifi|${sha}|2024.2.2|/srv/py/certifi/cacert.pem`,
        `blob ${sha} `,
      ],
    }),
  );
  assertEquals(
    s.components.find((c) => c.kind === "certifi")?.status,
    "unknown",
  );
  assert(s.unreadable.some((u) => u.includes("no base64 or openssl")));
});

Deno.test("macOS probe: only security's not-trusted and revoked results reject", () => {
  const script = buildProbeScript({ searchPaths: [], liveCheck: false });
  assertStringIncludes(script, 'echo "rejected revoked"');
  assertStringIncludes(script, 'echo "rejected untrusted"');
  assertStringIncludes(script, 'else echo "error $(');
  assertStringIncludes(
    script,
    `trap 'rm -rf "$emudhra_d"; exit 129' HUP INT TERM`,
  );
  // Every certificate security could not judge leaves the verdict unknown.
  const s = assessHost(
    parseProbe(macProbe(() => "error User interaction is not allowed")),
    "mac",
    NOW,
  );
  assertEquals(s.osStore.verdict, "unknown");
});

Deno.test("macOS probe: the classifier rejects only on not-trusted and revoked, and the traps are cleared", async () => {
  const script = buildProbeScript({ searchPaths: [], liveCheck: false });
  assertStringIncludes(
    script,
    'rm -rf "$emudhra_d"\ntrap - EXIT HUP INT TERM\nfi',
  );
  // Run the real classifier against a stub security that prints `out` and
  // exits with `code`, and check the arguments it got. The stub reports
  // them on fd 3: the classifier captures its stderr.
  const mv = script.split("\n").find((l) => l.startsWith("emudhra_mv() {"));
  assert(mv);
  const classify = async (out: string, code: number) => {
    const r = await new Deno.Command("sh", {
      args: [
        "-c",
        `exec 3>&2\nsecurity() { echo "$*" >&3; printf '%s\\n' "$OUT"; return ${code}; }\n${mv}\nemudhra_mv -c /tmp/x.pem`,
      ],
      env: { OUT: out },
      stdout: "piped",
      stderr: "piped",
    }).output();
    assertStringIncludes(
      new TextDecoder().decode(r.stderr),
      "verify-cert -c /tmp/x.pem -l -L -p basic -v",
    );
    return new TextDecoder().decode(r.stdout).trim();
  };
  assertEquals(
    await classify("...certificate verification successful.", 0),
    "OK",
  );
  assertEquals(
    await classify("Cert Verify Result: CSSMERR_TP_CERT_REVOKED", 1),
    "rejected revoked",
  );
  assertEquals(
    await classify("Cert Verify Result: CSSMERR_TP_NOT_TRUSTED", 1),
    "rejected untrusted",
  );
  // Anything else leaves the copy unjudged, never rejected.
  assertEquals(
    await classify("Cert Verify Result: Invalid Key Usage for policy", 1),
    "error Cert Verify Result: Invalid Key Usage for policy",
  );
});

Deno.test("compareDottedVersions: a tag after an equal prefix is a pre-release", () => {
  assert(compareDottedVersions("2026.10.2rc1", "2026.10.2") < 0);
  assert(compareDottedVersions("2026.10.2", "2026.10.2rc1") > 0);
  assertEquals(
    compareDottedVersions("20261021.223953", "20261021.223953.0"),
    0,
  );
  // swamp's -sha.<hash> and apk's -r10 after the full version are newer.
  assert(
    compareDottedVersions(
      "20261021.223953.0-sha.bfde0792",
      "20261021.223953.0",
    ) > 0,
  );
  assert(compareDottedVersions("3.20.1-r10", "3.20.1") > 0);
  assert(compareDottedVersions("1.27-beta.2", "1.27") < 0);
});

Deno.test("a garbled blob makes its store unreadable, not the host fail", async () => {
  const sha = "C".repeat(64);
  const s = await assess(
    probeText({
      stores: [
        `certifi|${sha}|2024.2.2|/srv/py/certifi/cacert.pem`,
        `blob ${sha} !!notbase64`,
      ],
    }),
  );
  assertEquals(
    s.components.find((c) => c.kind === "certifi")?.status,
    "unknown",
  );
});

Deno.test("compareDottedVersions: a bare letter suffix is a later release", () => {
  assert(compareDottedVersions("1.0.2a", "1.0.2") > 0);
});

Deno.test("macOS with no verifier results says why under unreadable", () => {
  const s = assessHost(parseProbe(macProbe(() => "")), "mac", NOW);
  assertEquals(s.osStore.verdict, "unknown");
  assert(s.unreadable.some((u) => u.includes("Security framework")));
});

Deno.test("probe lists a shared Java store once per JDK blocklist", () => {
  const script = buildProbeScript({ searchPaths: [], liveCheck: false });
  assertStringIncludes(
    script,
    'case "$jseen" in *"|$r:$bh|"*) continue;; esac',
  );
});

Deno.test("parseHosts: user@host carries its user; plain hosts carry none", () => {
  assertEquals(
    parseHosts(
      " ops@10.0.0.5, 10.0.0.6,ops@10.0.0.5,root@fe80::1%eth0",
      "root",
    ),
    [
      { host: "10.0.0.5", sshUser: "ops" },
      { host: "10.0.0.6" },
      { host: "fe80::1%eth0", sshUser: "root" },
    ],
  );
  assertEquals(parseHosts(undefined, "root"), []);
});

Deno.test("parseHosts: refuses an unsafe user or host, and one host with two users", () => {
  assertThrows(() => parseHosts("@h", "root"), Error, "unsafe sshUser");
  assertThrows(
    () => parseHosts("-oProxyCommand=id@h", "root"),
    Error,
    "unsafe sshUser",
  );
  assertThrows(() => parseHosts("a@", "root"), Error, "unsafe host");
  assertThrows(() => parseHosts("a@b@h", "root"), Error, "unsafe host");
  assertThrows(() => parseHosts("a@h,b@h", "root"), Error, "both a@h and b@h");
  assertThrows(() => parseHosts("h,a@h", "root"), Error, "both root@h and a@h");
  // The model's own user given explicitly is the same login: one host.
  assertEquals(parseHosts("h,root@h", "root"), [{ host: "h" }]);
});

// --- pip patched to read the OS store (swamp-club #4336) --------------------

/**
 * pip/_vendor/certifi/core.py as python3-pip 25.1.1+dfsg-1ubuntu2 ships it,
 * cut to the lines that matter: Debian's patch defines DEBIAN_CA_CERTS_PATH
 * and ends the module with a where() that returns it. Debian's 26.2.2+dfsg-1
 * carries the same patch.
 */
const UBUNTU_PIP_CORE_PY = `"""
certifi.py
~~~~~~~~~~

This module returns the installation location of cacert.pem or its contents.
"""
import sys
import atexit

def exit_cacert_ctx() -> None:
    _CACERT_CTX.__exit__(None, None, None)  # type: ignore[union-attr]

DEBIAN_CA_CERTS_PATH = '/etc/ssl/certs/ca-certificates.crt'

if sys.version_info >= (3, 11):

    from importlib.resources import as_file, files

    _CACERT_CTX = None
    _CACERT_PATH = None

    def where() -> str:
        global _CACERT_CTX
        global _CACERT_PATH
        if _CACERT_PATH is None:
            _CACERT_CTX = as_file(files("pip._vendor.certifi").joinpath("cacert.pem"))
            _CACERT_PATH = str(_CACERT_CTX.__enter__())
            atexit.register(exit_cacert_ctx)

        return _CACERT_PATH


# Debian: Use system CA certs:
def where() -> str:
    return DEBIAN_CA_CERTS_PATH


def contents() -> str:
    with open(where(), "r", encoding="ascii") as data:
        return data.read()
`;

/** The same module as pip ships it upstream: where() returns cacert.pem. */
const UPSTREAM_PIP_CORE_PY = UBUNTU_PIP_CORE_PY
  .replace("DEBIAN_CA_CERTS_PATH = '/etc/ssl/certs/ca-certificates.crt'\n", "")
  .replace(/\n# Debian: Use system CA certs:[\s\S]*$/, "\n");

const UBUNTU_PIP_CACERT =
  "/usr/lib/python3/dist-packages/pip/_vendor/certifi/cacert.pem";

Deno.test("probe script reads the OS bundle a Debian-patched pip uses, and stores an unpatched pip's file", async () => {
  const script = buildProbeScript({ searchPaths: [], liveCheck: false });
  // The loop and its here-document: the loop line, $emudhra_list, the end.
  const lines = script.split("\n");
  const at = lines.findIndex((l) =>
    l.startsWith("while IFS= read -r f;") && l.includes("*/pip/_vendor/")
  );
  assert(at >= 0, "no certifi loop in the probe");
  const loop = lines.slice(at, at + 3).join("\n");
  const dir = await Deno.makeTempDir({ prefix: "emudhra-pip-" });
  try {
    const files: string[] = [];
    for (
      const [name, core] of [
        ["patched", UBUNTU_PIP_CORE_PY],
        ["upstream", UPSTREAM_PIP_CORE_PY],
      ]
    ) {
      const certifi = `${dir}/${name}/pip/_vendor/certifi`;
      await Deno.mkdir(certifi, { recursive: true });
      await Deno.writeTextFile(`${certifi}/core.py`, core);
      await Deno.writeTextFile(`${certifi}/cacert.pem`, "# bundled\n");
      files.push(`${certifi}/cacert.pem`);
    }
    // emudhra_store is stubbed: only the branch the loop takes matters here.
    const sh = [
      'emudhra_store() { echo "store|$1|$2|$3"; }',
      `emudhra_list='${files.join("\n")}'`,
      loop,
    ].join("\n");
    const out = await new Deno.Command("sh", {
      args: ["-c", sh],
      stdout: "piped",
      stderr: "piped",
    }).output();
    assertEquals(new TextDecoder().decode(out.stderr), "");
    assertEquals(new TextDecoder().decode(out.stdout).trim().split("\n"), [
      `pip-os|-|/etc/ssl/certs/ca-certificates.crt|${files[0]}`,
      `store|pip||${files[1]}`,
    ]);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("a Debian-patched pip on a fixed host is fixed, not a High (#4336)", async () => {
  const s = await assess(probeText({
    os: ["ID=ubuntu", "VERSION_ID=26.04"],
    packages: ["ca-certificates 20260816ubuntu0.26.04.1"],
    anchor: [],
    verify: {
      "emsign-tls": "error 20",
      "aaa-tls": "error 20",
      "aaa-cs": "error 20",
    },
    stores: [
      `pip-os|-|/etc/ssl/certs/ca-certificates.crt|${UBUNTU_PIP_CACERT}`,
    ],
  }));
  assertEquals(s.osStore.verdict, "not-trusted");
  const pip = s.components.filter((c) => c.name === "pip vendored certifi");
  assertEquals(pip.length, 1);
  assertEquals(pip[0].path, UBUNTU_PIP_CACERT);
  assertEquals(pip[0].status, "fixed");
  assertStringIncludes(
    pip[0].note,
    "patched to read the OS store (/etc/ssl/certs/ca-certificates.crt)",
  );
  assertEquals(s.riskLevel, "none");
  assertEquals(s.unreadable, []);
});

Deno.test("a Debian-patched pip on an exposed host follows the OS store", async () => {
  const s = await assess(probeText({
    stores: [
      `pip-os|-|/etc/ssl/certs/ca-certificates.crt|${UBUNTU_PIP_CACERT}`,
    ],
  }));
  assertEquals(s.osStore.verdict, "trusted");
  const pip = s.components.find((c) => c.name === "pip vendored certifi");
  assertEquals(pip?.status, "exposed");
  assertEquals(pip?.fixedIn, undefined);
  assertFalse(
    s.recommendations.some((r) => r.startsWith("Upgrade pip vendored certifi")),
  );
});

// --- distribution certifi patched to read the OS store (swamp-club #5328) ---

/**
 * certifi/core.py as python3-certifi 2023.11.17-1 ships it on Ubuntu 24.04
 * (noble), whole and unchanged. Debian's patch replaces the module with a
 * where() that returns DEBIAN_CA_CERTS_PATH, yet the package still ships
 * certifi/cacert.pem.
 */
const UBUNTU_CERTIFI_CORE_PY = `"""
certifi.py
~~~~~~~~~~

This module returns the installation location of
/etc/ssl/certs/ca-certificates.crt or its contents.
"""

DEBIAN_CA_CERTS_PATH = '/etc/ssl/certs/ca-certificates.crt'


def where() -> str:
    return DEBIAN_CA_CERTS_PATH


def contents() -> str:
    with open(where(), "r", encoding="ascii") as data:
        return data.read()
`;

/**
 * certifi/core.py as python3-certifi 2022.9.24-1 ships it on Debian 12
 * (bookworm). The same patch: the file is byte for byte the noble one, but it
 * is kept as its own fixture so a change to either release shows up here.
 */
const DEBIAN_CERTIFI_CORE_PY = `"""
certifi.py
~~~~~~~~~~

This module returns the installation location of
/etc/ssl/certs/ca-certificates.crt or its contents.
"""

DEBIAN_CA_CERTS_PATH = '/etc/ssl/certs/ca-certificates.crt'


def where() -> str:
    return DEBIAN_CA_CERTS_PATH


def contents() -> str:
    with open(where(), "r", encoding="ascii") as data:
        return data.read()
`;

/**
 * Upstream certifi 2022.9.24's core.py (Debian's patch reversed), cut to the
 * lines that matter: where() is defined per Python version and returns the
 * path of its own cacert.pem, computed at run time.
 */
const UPSTREAM_CERTIFI_CORE_PY = `"""
certifi.py
~~~~~~~~~~

This module returns the installation location of cacert.pem or its contents.
"""
import sys


if sys.version_info >= (3, 11):

    from importlib.resources import as_file, files

    _CACERT_CTX = None
    _CACERT_PATH = None

    def where() -> str:
        global _CACERT_CTX
        global _CACERT_PATH
        if _CACERT_PATH is None:
            _CACERT_CTX = as_file(files("certifi").joinpath("cacert.pem"))
            _CACERT_PATH = str(_CACERT_CTX.__enter__())

        return _CACERT_PATH

    def contents() -> str:
        return files("certifi").joinpath("cacert.pem").read_text(encoding="ascii")

else:

    import os

    def where() -> str:
        f = os.path.dirname(__file__)

        return os.path.join(f, "cacert.pem")

    def contents() -> str:
        return read_text("certifi", "cacert.pem", encoding="ascii")
`;

const UBUNTU_CERTIFI_CACERT =
  "/usr/lib/python3/dist-packages/certifi/cacert.pem";

Deno.test("parseProbe reads a certifi-os line: the OS bundle it reads, and the unused file", () => {
  const probe = parseProbe(probeText({
    stores: [
      `certifi-os|-|/etc/ssl/certs/ca-certificates.crt|${UBUNTU_CERTIFI_CACERT}`,
    ],
  }));
  assertEquals(probe.stores, [{
    kind: "certifi-os",
    sha256: "",
    extra: "/etc/ssl/certs/ca-certificates.crt",
    path: UBUNTU_CERTIFI_CACERT,
  }]);
});

Deno.test("probe script reads the OS bundle a distribution certifi uses; others keep the present rule (#5328)", async () => {
  const script = buildProbeScript({ searchPaths: [], liveCheck: false });
  const lines = script.split("\n");
  const at = lines.findIndex((l) =>
    l.startsWith("while IFS= read -r f;") && l.includes("*/pip/_vendor/")
  );
  assert(at >= 0, "no certifi loop in the probe");
  const loop = lines.slice(at, at + 3).join("\n");
  const dir = await Deno.makeTempDir({ prefix: "emudhra-certifi-" });
  try {
    const cases: [string, string, string][] = [
      ["noble/dist-packages", UBUNTU_CERTIFI_CORE_PY, ""],
      ["bookworm/dist-packages", DEBIAN_CERTIFI_CORE_PY, ""],
      // The same patched module outside dist-packages is not the distro's.
      [
        "venv/lib/python3.12/site-packages",
        UBUNTU_CERTIFI_CORE_PY,
        "2023.11.17",
      ],
      // pip install into /usr/local/lib/python3/dist-packages: upstream code.
      ["local/dist-packages", UPSTREAM_CERTIFI_CORE_PY, "2026.10.19"],
      // where() at the top level, but its path is computed.
      [
        "computed/dist-packages",
        UBUNTU_CERTIFI_CORE_PY.replace(
          "    return DEBIAN_CA_CERTS_PATH",
          "    return os.environ.get('SSL_CERT_FILE', DEBIAN_CA_CERTS_PATH)",
        ),
        "",
      ],
      // A literal that names the module's own bundle.
      ["own/dist-packages", "", ""],
    ];
    const files: string[] = [];
    for (const [root, core, version] of cases) {
      const certifi = `${dir}/${root}/certifi`;
      await Deno.mkdir(certifi, { recursive: true });
      await Deno.writeTextFile(
        `${certifi}/core.py`,
        core ||
          `def where() -> str:\n    return '${certifi}/cacert.pem'  # bundled\n`,
      );
      await Deno.writeTextFile(`${certifi}/cacert.pem`, "# bundled\n");
      if (version) {
        await Deno.mkdir(`${dir}/${root}/certifi-${version}.dist-info`);
      }
      files.push(`${certifi}/cacert.pem`);
    }
    const sh = [
      'emudhra_store() { echo "store|$1|$2|$3"; }',
      `emudhra_list='${files.join("\n")}'`,
      loop,
    ].join("\n");
    const out = await new Deno.Command("sh", {
      args: ["-c", sh],
      stdout: "piped",
      stderr: "piped",
    }).output();
    assertEquals(new TextDecoder().decode(out.stderr), "");
    assertEquals(new TextDecoder().decode(out.stdout).trim().split("\n"), [
      `certifi-os|-|/etc/ssl/certs/ca-certificates.crt|${files[0]}`,
      `certifi-os|-|/etc/ssl/certs/ca-certificates.crt|${files[1]}`,
      `store|certifi|2023.11.17|${files[2]}`,
      `store|certifi|2026.10.19|${files[3]}`,
      `store|certifi||${files[4]}`,
      `store|certifi||${files[5]}`,
    ]);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

/** Ubuntu 24.04 with a fixed, an unpatched or an unreadable OS store. */
function nobleProbe(
  os: "not-trusted" | "trusted" | "unknown",
  stores: string[],
): string {
  const os2404 = ["ID=ubuntu", "VERSION_ID=24.04"];
  return os === "trusted"
    ? probeText({ os: os2404, stores })
    : os === "not-trusted"
    ? probeText({
      os: os2404,
      packages: ["ca-certificates 20260816ubuntu0.24.04.1"],
      anchor: [],
      verify: {
        "emsign-tls": "error 20",
        "aaa-tls": "error 20",
        "aaa-cs": "error 20",
      },
      stores,
    })
    : probeText({
      os: os2404,
      tools: [],
      anchor: [],
      verify: { "emsign-tls": "", "aaa-tls": "", "aaa-cs": "" },
      stores,
    });
}

Deno.test("a distribution certifi follows the OS store's verdict, with no certifi upgrade advised (#5328)", async () => {
  const line =
    `certifi-os|-|/etc/ssl/certs/ca-certificates.crt|${UBUNTU_CERTIFI_CACERT}`;
  for (
    const [os, want] of [
      ["not-trusted", "fixed"],
      ["trusted", "exposed"],
      ["unknown", "unknown"],
    ] as const
  ) {
    const s = await assess(nobleProbe(os, [line]));
    assertEquals(s.osStore.verdict, os);
    const c = s.components.filter((c) => c.name === "distribution certifi");
    assertEquals(c.length, 1);
    assertEquals(c[0].kind, "bundle");
    assertEquals(c[0].path, UBUNTU_CERTIFI_CACERT);
    assertEquals(c[0].status, want, os);
    assertEquals(c[0].fixedIn, undefined);
    assertStringIncludes(
      c[0].note,
      "patched to read the OS store (/etc/ssl/certs/ca-certificates.crt)",
    );
    assertStringIncludes(c[0].note, "unused");
    assertFalse(s.recommendations.some((r) => r.includes("Upgrade certifi")));
    assertFalse(s.recommendations.some((r) => r.includes("2026.10.19")));
    if (os === "not-trusted") {
      assertEquals(s.riskLevel, "none");
      assertEquals(s.unreadable, []);
    }
  }
});

Deno.test("certifi in site-packages, or under dist-packages unpatched, is still judged by its file", async () => {
  for (
    const path of [
      "/usr/lib/python3.12/site-packages/certifi/cacert.pem",
      "/usr/local/lib/python3.12/dist-packages/certifi/cacert.pem",
    ]
  ) {
    const s = await assess(nobleProbe(
      "not-trusted",
      await storeLines("certifi", "2023.11.17", path, DISTRUST_ANCHOR.pem),
    ));
    assertEquals(s.osStore.verdict, "not-trusted");
    const c = s.components.filter((c) => c.name === "certifi");
    assertEquals(c.map((x) => [x.path, x.status]), [[path, "exposed"]]);
    assertEquals(
      s.components.filter((c) => c.name === "distribution certifi"),
      [],
    );
    assert(
      s.recommendations.some((r) => r.startsWith(`Upgrade certifi at ${path}`)),
    );
  }
});

Deno.test("mitigate does not tell you to upgrade a pip or certifi that follows the OS store (#5336)", async () => {
  const sitePackages = "/usr/lib/python3.12/site-packages/certifi/cacert.pem";
  const unpatchedPip =
    "/usr/local/lib/python3.12/dist-packages/pip/_vendor/certifi/cacert.pem";
  const probe = parseProbe(nobleProbe("trusted", [
    `pip-os|-|/etc/ssl/certs/ca-certificates.crt|${UBUNTU_PIP_CACERT}`,
    `certifi-os|-|/etc/ssl/certs/ca-certificates.crt|${UBUNTU_CERTIFI_CACERT}`,
    ...await storeLines(
      "certifi",
      "2023.11.17",
      sitePackages,
      DISTRUST_ANCHOR.pem,
    ),
    ...await storeLines("pip", "", unpatchedPip, DISTRUST_ANCHOR.pem),
  ]));
  const status = assessHost(probe, "u", NOW, await analyzeStores(probe));
  // All four are exposed: two follow the exposed OS store, two hold the root.
  assertEquals(
    status.components
      .filter((c) =>
        [UBUNTU_PIP_CACERT, UBUNTU_CERTIFI_CACERT, sitePackages, unpatchedPip]
          .includes(c.path)
      )
      .map((c) => c.status),
    ["exposed", "exposed", "exposed", "exposed"],
  );
  const plan = planMitigation(status, probe, { transport: "ssh" });
  // The OS store fix is still planned; it is what fixes the two followers.
  assertEquals(plan.action, "apply");
  // No upgrade line for either follower, and a note for each instead.
  for (const path of [UBUNTU_PIP_CACERT, UBUNTU_CERTIFI_CACERT]) {
    assertEquals(plan.manual.filter((m) => m.includes(`(${path}`)), []);
    const notes = plan.notes.filter((n) => n.includes(`(${path})`));
    assertEquals(notes.length, 1, path);
    assertStringIncludes(
      notes[0],
      "reads the OS store (/etc/ssl/certs/ca-certificates.crt), not this file, so it is fixed when the OS store is",
    );
  }
  // A certifi or pip judged by its own file still gets its upgrade line.
  for (const path of [sitePackages, unpatchedPip]) {
    assertEquals(
      plan.manual.filter((m) =>
        m.includes(`(${path}`) && m.includes("upgrade to")
      ).length,
      1,
      path,
    );
  }
});
