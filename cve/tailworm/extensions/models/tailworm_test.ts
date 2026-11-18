import {
  assert,
  assertEquals,
  assertFalse,
  assertRejects,
  assertStringIncludes,
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import {
  allowedSteps,
  analyze,
  AUDIT_FILE,
  auditRules,
  compareVersions,
  decodeProbeOutput,
  defenseReads,
  defensesScript,
  failedMitigation,
  goBoolTrue,
  gradeOutput,
  HEADSCALE_DROP_IN,
  hostList,
  inboundReachability,
  isPublicListen,
  listenerPath,
  listenHost,
  mitigateTarget,
  type MitigationOptions,
  model,
  NFT_CGROUP_FILE,
  NFT_FILE,
  NFT_TAGS_SH,
  nftCgroupRules,
  nftTableRules,
  ownServiceUnit,
  parsePacketFilter,
  parseProbe,
  parseResolves,
  parseSshPolicy,
  parseVersion,
  planMitigation,
  preflightScript,
  PROBE_FORMAT,
  PROBE_SCRIPT,
  probeBundle,
  REACH_SCRIPT,
  renderStep,
  resolveScript,
  ROOTPROC_SH,
  type RunResult,
  scanTarget,
  serveCapabilityMounts,
  serveForwards,
  serveUnixProxies,
  serveWebProxies,
  shown,
  shQuote,
  SSH_FORWARDING_DROP_IN,
  type Status,
  summarizeSshPolicy,
} from "./tailworm.ts";
import * as naming from "./tailworm.ts";
import { admits, coversTailnet, parsePrefix } from "./_lib/prefix.ts";

// --- Fixtures ----------------------------------------------------------------

/** Probe output for a Linux host, built from tagged lines and JSON sections. */
function probe(opts: {
  lines?: string[];
  prefs?: unknown;
  serve?: unknown;
  status?: unknown;
  end?: boolean;
}): string {
  const out = [
    "HOSTNAME|ts-01",
    "UID|0",
    "KERNEL|Linux",
    "ARCH|x86_64",
    "TOOL|sudo|/usr/bin/sudo",
    "TOOL|tailscale|/usr/bin/tailscale",
    "TOOL|tailscaled|/usr/sbin/tailscaled",
    "TOOL|nft|/usr/sbin/nft",
    "TOOL|auditctl|/usr/sbin/auditctl",
    "TOOL|augenrules|/usr/sbin/augenrules",
    "TOOL|systemctl|/usr/bin/systemctl",
    "TOOL|tee|/usr/bin/tee",
    "TOOL|mkdir|/usr/bin/mkdir",
    "TSVERSION|1.104.2",
    "@@ prefs",
    JSON.stringify(opts.prefs ?? { ControlURL: "", RunSSH: false }, null, 2),
    "",
    "@@ serve",
    // The real CLI prints no trailing newline; the probe adds one.
    JSON.stringify(opts.serve ?? {}),
    "",
    "@@ status",
    JSON.stringify(
      opts.status ??
        {
          BackendState: "Running",
          Self: { KeyExpiry: "2027-04-01T00:00:00Z", CapMap: {} },
        },
    ),
    "",
    "@@ end",
    "TSROOTPID|812",
    "TSDPID|812",
    "CGROUP|/system.slice/tailscaled.service",
    "TSDEXE|/usr/sbin/tailscaled",
    "TUNIF|tailscale0",
    "TSSOCK|666|0|/run/tailscale/tailscaled.sock",
    "SSCHECKED|1",
    'TSLISTEN|u_str LISTEN 0 4096 /run/tailscale/tailscaled.sock 22831 * 0 users:(("tailscaled",pid=812,fd=9))',
    "HSUNIT|LoadState=not-found",
    "HSUNIT|ActiveState=inactive",
    "NFT|0",
    "AUDIT|0",
    ...(opts.lines ?? []),
  ];
  if (opts.end !== false) out.push("END|1");
  return out.join("\n");
}

/**
 * With NFT|n: the egress rule is bound to tailscaled's current cgroup and
 * reloads after every start.
 */
const EGRESS_DONE = [
  'NFTCGROUP|"system.slice/tailscaled.service"',
  "NFTDROPIN|/etc/systemd/system/tailscaled.service.d/50-tailworm.conf",
].join("\n");

const DEFAULT_OPTS: MitigationOptions = {
  removeLocalapiForwards: true,
  applyEgressRules: true,
  applyAuditRules: true,
  hardenHeadscale: true,
  headscaleMemoryMax: "2G",
  disableTailscaleSsh: false,
  disableAppConnector: false,
  disableSshForwarding: false,
};

function scan(text: string, opts: { fixedVersion?: string } = {}) {
  const facts = parseProbe(text);
  return {
    facts,
    status: analyze(facts, "10.0.0.5", { inContainer: false, ...opts }),
  };
}

function ids(s: { exposures: { id: string }[] }): string[] {
  return s.exposures.map((e) => e.id);
}

const LOCALAPI_SERVE = {
  TCP: {
    "8443": { TCPForward: "unix:/run/tailscale/tailscaled.sock" },
    "5432": { TCPForward: "127.0.0.1:5432" },
  },
};

// --- Model shape -------------------------------------------------------------

Deno.test("model export has expected shape", () => {
  assertEquals(model.type, "@swamp/cve/tailworm");
  assertEquals(typeof model.version, "string");
  assertEquals(
    new Set(Object.keys(model.methods)),
    new Set([
      "scan",
      "scanFleet",
      "grade",
      "gradeFleet",
      "probeScript",
      "mitigate",
    ]),
  );
  assertEquals(Object.keys(model.resources), ["status", "probe"]);
  assertEquals(model.reports, ["@swamp/cve/tailworm-report"]);
});

Deno.test("globalArguments accepts defaults and a fixed version", () => {
  const d = model.globalArguments.parse({});
  assertEquals(d.targetHost, "localhost");
  assertEquals(d.sshUser, "root");
  assertEquals(d.fixedVersion, undefined);
  assertEquals(
    model.globalArguments.parse({ fixedVersion: "1.104.4" }).fixedVersion,
    "1.104.4",
  );
  assertFalse(
    model.globalArguments.safeParse({ fixedVersion: "latest" }).success,
  );
});

Deno.test("mitigate defaults to a dry run that changes no access", () => {
  const args = model.methods.mitigate.arguments.parse({});
  assertEquals(args.dryRun, true);
  assertEquals(args.disableTailscaleSsh, false);
  assertEquals(args.disableAppConnector, false);
  assertEquals(args.headscaleMemoryMax, "2G");
  assertFalse(
    model.methods.mitigate.arguments.safeParse({ headscaleMemoryMax: "0" })
      .success,
  );
});

Deno.test("status from analyze validates against the resource schema", () => {
  const { status } = scan(probe({
    prefs: { RunSSH: true, AppConnector: { Advertise: true } },
    serve: LOCALAPI_SERVE,
  }));
  model.resources.status.schema.parse(status);
  model.resources.status.schema.parse(
    failedMitigation(status, { ...DEFAULT_OPTS, dryRun: true }),
  );
});

// --- Helpers -----------------------------------------------------------------

Deno.test("parseVersion and compareVersions handle Tailscale and headscale forms", () => {
  assertEquals(parseVersion("1.104.2-te26db7a57"), [1, 104, 2]);
  assertEquals(parseVersion("v0.29.5"), [0, 29, 5]);
  assertEquals(parseVersion("unknown"), null);
  assert(compareVersions("1.98.10", "1.98.9") > 0);
  assert(compareVersions("1.102.4", "1.104.2") < 0);
  assertEquals(compareVersions("1.104.2", "1.104.2"), 0);
});

Deno.test("listenerPath takes the socket path from ss -xlp output", () => {
  assertEquals(
    listenerPath(
      'u_str LISTEN 0 4096 /tmp/relay.sock 4471 * 0 users:(("tailscaled",pid=1,fd=30))',
    ),
    "/tmp/relay.sock",
  );
  assertEquals(listenerPath("u_str LISTEN 0 1 @abstract 1 * 0"), "@abstract");
  assertEquals(listenerPath("garbage"), null);
});

Deno.test("shQuote leaves plain words and quotes the rest", () => {
  assertEquals(shQuote("--tcp=8443"), "--tcp=8443");
  assertEquals(shQuote("a b"), "'a b'");
  assertEquals(shQuote("it's"), `'it'\\''s'`);
});

Deno.test("hostList dedupes and merges local aliases", () => {
  assertEquals(
    hostList(" a, b,a,,localhost,127.0.0.1", "root").map((e) => e.host),
    ["a", "b", "localhost"],
  );
});

Deno.test("PROBE_SCRIPT reads only the TS_ variables the findings concern", () => {
  assertStringIncludes(PROBE_SCRIPT, "TS_SERVE_ALLOW_ALL_INTERFACES");
  // No auth key or other daemon environment leaves the host.
  assertFalse(PROBE_SCRIPT.includes("TS_AUTHKEY"));
  assertStringIncludes(PROBE_SCRIPT, 'grep -E "^$names="');
  assertStringIncludes(PROBE_SCRIPT, 'echo; echo "@@ end"');
});

// --- Parsing -----------------------------------------------------------------

Deno.test("parseProbe reads tags and JSON sections", () => {
  const facts = parseProbe(probe({
    prefs: { RunSSH: true },
    serve: LOCALAPI_SERVE,
    lines: [
      "TSENV|systemd|TS_SERVE_ALLOW_ALL_INTERFACES=1",
      "TSENV|file|TS_SERVE_ALLOW_ALL_INTERFACES=0",
      "ROOTSOCK|755|/tmp/x|y.sock",
      "TSSOCK|666|0|/run/tailscale/tailscaled.sock",
    ],
  }));
  assert(facts.complete);
  assertEquals(facts.uid, 0);
  assertEquals(facts.tsVersion, "1.104.2");
  assertEquals(facts.prefs?.RunSSH, true);
  assertEquals(
    serveForwards(facts.serve).map((f) => f.port).sort(),
    [5432, 8443],
  );
  assertEquals(facts.status?.BackendState, "Running");
  assertEquals(facts.cgroup, "/system.slice/tailscaled.service");
  // The unit's value is kept over the defaults file.
  assertEquals(facts.env.TS_SERVE_ALLOW_ALL_INTERFACES, "1");
  assertEquals(facts.rootSockets, [{ mode: "755", path: "/tmp/x|y.sock" }]);
  // Duplicate socket lines collapse.
  assertEquals(facts.tsSockets.length, 1);
  assertEquals(facts.tsListeners, ["/run/tailscale/tailscaled.sock"]);
  assertEquals(facts.hsUnit.LoadState, "not-found");
});

Deno.test("parseProbe: the process environment wins over the unit", () => {
  const facts = parseProbe(probe({
    lines: [
      "TSENV|systemd|TS_SERVE_ALLOW_ALL_INTERFACES=1",
      "TSENV|process|TS_SERVE_ALLOW_ALL_INTERFACES=0",
    ],
  }));
  assertEquals(facts.env.TS_SERVE_ALLOW_ALL_INTERFACES, "0");
});

Deno.test("parseProbe marks a probe without END incomplete", () => {
  assertFalse(parseProbe(probe({ end: false })).complete);
});

Deno.test("parseProbe tolerates a daemon that answered nothing", () => {
  const facts = parseProbe(
    "HOSTNAME|h\nUID|1000\nKERNEL|Linux\nTSVERSION|1.104.2\n@@ prefs\n\n@@ serve\n\n@@ status\n\n@@ end\nEND|1",
  );
  assertEquals(facts.prefs, null);
  assertEquals(facts.serve, null);
  assert(facts.complete);
});

Deno.test("serveForwards and serveUnixProxies cover services and foreground", () => {
  const serve = {
    TCP: { "1": { TCPForward: "unix:/a.sock" } },
    Services: {
      "svc:db": { TCP: { "2": { TCPForward: "unix:/b.sock" } } },
      "svc:web": {
        Web: {
          "web.ts.net:443": {
            Handlers: { "/": { Proxy: "unix:/run/docker.sock" } },
          },
        },
      },
    },
    Foreground: {
      "abc": { TCP: { "3": { TCPForward: "unix:/c.sock" } } },
    },
    Web: {
      "n.ts.net:443": {
        Handlers: {
          "/": { Proxy: "http://127.0.0.1:3000" },
          "/x": { Proxy: "unix:/x.sock" },
        },
      },
    },
  };
  assertEquals(serveForwards(serve), [
    { port: 1, target: "unix:/a.sock", service: null, foreground: false },
    { port: 2, target: "unix:/b.sock", service: "svc:db", foreground: false },
    { port: 3, target: "unix:/c.sock", service: null, foreground: true },
  ]);
  assertEquals(
    serveUnixProxies(serve).sort(),
    ["unix:/run/docker.sock", "unix:/x.sock"],
  );
  assertEquals(serveForwards(null), []);
});

// --- Analysis ----------------------------------------------------------------

Deno.test("no Tailscale or headscale is risk none", () => {
  const facts = parseProbe("HOSTNAME|db\nUID|0\nKERNEL|Linux\nEND|1");
  const s = analyze(facts, "db", { inContainer: false });
  assertEquals(s.riskLevel, "none");
  assertFalse(s.vulnerable);
  assertFalse(s.tailscale.installed);
});

Deno.test("Tailscale with no affected feature is low risk", () => {
  const { status } = scan(
    probe({}).replace("TSVERSION|1.104.2", "TSVERSION|1.104.4"),
  );
  assertEquals(status.riskLevel, "low");
  assertFalse(status.vulnerable);
  assertEquals(ids(status), []);
  assertStringIncludes(status.recommendations.join(" "), "No action required");
});

Deno.test("a build without the Tailworm fix is told to upgrade even when nothing is exposed", () => {
  const { status } = scan(probe({}));
  assertEquals(status.riskLevel, "low");
  assertEquals(ids(status), []);
  assertEquals(status.tailscale.missingBulletins, [
    "TS-2026-014",
    "TS-2026-015",
    "TS-2026-016",
    "TS-2026-017",
  ]);
  const recs = status.recommendations.join(" ");
  assertStringIncludes(recs, "Upgrade Tailscale to 1.104.4 or later");
  assertFalse(recs.includes("No action required"));
  assertFalse(recs.includes("No fixed Tailscale release"));
});

Deno.test("SSH on the SaaS control plane is high, on headscale critical", () => {
  const saas = scan(probe({
    prefs: { RunSSH: true, ControlURL: "https://controlplane.tailscale.com" },
  })).status;
  assertEquals(saas.riskLevel, "high");
  assertEquals(ids(saas), ["ssh-forwarding"]);
  assertFalse(saas.tailscale.selfHostedControl);

  const hs = scan(probe({
    prefs: { RunSSH: true, ControlURL: "https://hs.example.com" },
  })).status;
  assertEquals(hs.riskLevel, "critical");
  assert(hs.tailscale.selfHostedControl);
  assertStringIncludes(hs.exposures[0].detail, "root-equivalent");
});

Deno.test("a serve forward to tailscaled.sock is critical", () => {
  const { status } = scan(probe({ serve: LOCALAPI_SERVE }));
  assertEquals(status.riskLevel, "critical");
  assertEquals(ids(status), ["serve-localapi-forward"]);
  const f = status.tailscale.tcpForwards.find((f) => f.port === 8443)!;
  assert(f.localapi);
  assertFalse(
    status.tailscale.tcpForwards.find((f) => f.port === 5432)!.localapi,
  );
});

Deno.test("a serve forward through a symlink to tailscaled.sock is caught once resolved", () => {
  const facts = parseProbe(probe({
    serve: { TCP: { "9000": { TCPForward: "unix:/srv/api.sock" } } },
  }));
  assertEquals(
    ids(analyze(facts, "h", { inContainer: false })),
    ["serve-unix-forward"],
  );
  facts.resolved["/srv/api.sock"] = "/run/tailscale/tailscaled.sock";
  const s = analyze(facts, "h", { inContainer: false });
  assertEquals(ids(s), ["serve-localapi-forward"]);
  assertEquals(
    s.tailscale.tcpForwards[0].resolved,
    "/run/tailscale/tailscaled.sock",
  );
});

Deno.test("app connector, funnel, all-interfaces and key expiry are reported", () => {
  const { status } = scan(probe({
    prefs: { AppConnector: { Advertise: true } },
    serve: { AllowFunnel: { "n.ts.net:443": true } },
    status: { BackendState: "Running", Self: { CapMap: {} } },
    lines: ["TSENV|systemd|TS_SERVE_ALLOW_ALL_INTERFACES=true"],
  }));
  assertEquals(ids(status).sort(), [
    "app-connector",
    "funnel",
    "key-expiry-disabled",
    "serve-all-interfaces",
  ]);
  assertEquals(status.riskLevel, "high");
  assert(status.tailscale.keyExpiryDisabled);
});

Deno.test("a conn25 capability alone is medium", () => {
  const { status } = scan(probe({
    status: {
      BackendState: "Running",
      Self: {
        KeyExpiry: "2027-01-01T00:00:00Z",
        CapMap: { "tailscale.com/cap/conn25/billing": null },
      },
    },
  }));
  assert(status.tailscale.conn25);
  assertEquals(status.exposures[0].severity, "medium");
});

Deno.test("old builds list the published bulletins they miss", () => {
  const old = scan(
    probe({ lines: [] }).replace(
      "TSVERSION|1.104.2",
      "TSVERSION|1.98.8",
    ),
  ).status;
  assertEquals(old.riskLevel, "critical");
  assertEquals(old.tailscale.missingBulletins[0], "TS-2026-004");
  assert(old.tailscale.missingBulletins.includes("TS-2026-013"));
  assert(old.tailscale.missingBulletins.includes("TS-2026-017"));
  // The Tailworm bulletins are graded by the code checks, not counted here.
  const older = old.exposures.find((e) => e.id === "older-bulletins")!;
  assertFalse(older.findings.some((f) => f >= "TS-2026-014"));

  const recent =
    scan(probe({}).replace("TSVERSION|1.104.2", "TSVERSION|1.102.4"))
      .status;
  assertEquals(recent.tailscale.missingBulletins, [
    "TS-2026-013",
    "TS-2026-014",
    "TS-2026-015",
    "TS-2026-016",
    "TS-2026-017",
  ]);
  assertEquals(
    recent.exposures.find((e) => e.id === "older-bulletins")?.findings,
    ["TS-2026-013"],
  );
  const recs = recent.recommendations.join(" ");
  assertStringIncludes(recs, "this build also misses TS-2026-013.");
});

const EVERY_FINDING = {
  prefs: { RunSSH: true, AppConnector: { Advertise: true } },
  serve: {
    ...LOCALAPI_SERVE,
    AllowFunnel: { "node.example.ts.net:443": true },
  },
  lines: ["TSENV|systemd|TS_SERVE_ALLOW_ALL_INTERFACES=1"],
};

Deno.test("1.104.4 clears only the findings Tailscale fixed (swamp-club#4456)", () => {
  const text = probe(EVERY_FINDING).replace(
    "TSVERSION|1.104.2",
    "TSVERSION|1.104.4",
  );
  // With and without the argument: the issue's repro set fixedVersion=1.104.4.
  for (const opts of [{}, { fixedVersion: "1.104.4" }]) {
    const s = scan(text, opts).status;
    assert(s.tailscale.patched);
    assertEquals(ids(s), ["app-connector", "funnel", "serve-all-interfaces"]);
    assertEquals(s.riskLevel, "high");
    assertEquals(s.tailscale.unfixedFindings, ["4", "9", "10"]);
    assertEquals(s.advisory.fixedVersion, "1.104.4");
    const recs = s.recommendations.join(" ");
    assertStringIncludes(
      recs,
      "No Tailscale release fixes findings 4 (app connector) and 9 (funnel)",
    );
    assertFalse(recs.includes("Upgrade Tailscale to"));
    assertFalse(recs.includes("No fixed Tailscale release yet"));
  }
});

Deno.test("1.104.2 is graded for every finding", () => {
  const s = scan(probe(EVERY_FINDING)).status;
  assertFalse(s.tailscale.patched);
  assertEquals(ids(s), [
    "ssh-forwarding",
    "serve-localapi-forward",
    "app-connector",
    "funnel",
    "serve-all-interfaces",
  ]);
  assertEquals(s.tailscale.unfixedFindings, [
    "1",
    "2",
    "3",
    "5",
    "7",
    "8",
    "11",
    "4",
    "9",
    "10",
  ]);
  assertStringIncludes(
    s.recommendations.join(" "),
    "Upgrade Tailscale to 1.104.4 or later: it fixes findings 1-3, 5, 7, 8 and 11",
  );
});

Deno.test("fixedVersion can move the fix later, never earlier", () => {
  const text = probe(EVERY_FINDING);
  // A lower value does not mark 1.104.2 fixed.
  const low = scan(text, { fixedVersion: "1.104.2" }).status;
  assertFalse(low.tailscale.patched);
  assert(ids(low).includes("ssh-forwarding"));
  assertEquals(low.advisory.fixedVersion, "1.104.4");
  // A higher one (a re-issued fix) keeps 1.104.4 flagged.
  const high = scan(
    text.replace("TSVERSION|1.104.2", "TSVERSION|1.104.4"),
    { fixedVersion: "1.106.0" },
  ).status;
  assertFalse(high.tailscale.patched);
  assert(ids(high).includes("ssh-forwarding"));
  assertEquals(high.advisory.fixedVersion, "1.106.0");
});

Deno.test("headscale exposure depends on listen address and limits", () => {
  const unit = [
    "HSVERSION|v0.29.5",
    "HSUNIT|LoadState=loaded",
    "HSUNIT|MemoryMax=infinity",
    "HSUNIT|Restart=no",
  ];
  const pub = scan(
    probe({ lines: [...unit, "HSLISTEN|0.0.0.0:8080 # all"] }).replace(
      "HSUNIT|LoadState=not-found\n",
      "",
    ),
  ).status;
  assertEquals(pub.headscale.listenAddr, "0.0.0.0:8080");
  assert(pub.headscale.publicListen);
  assertEquals(
    pub.exposures.find((e) => e.id === "headscale-dos")!.severity,
    "high",
  );

  const local = scan(
    probe({ lines: [...unit, "HSLISTEN|127.0.0.1:8080"] }).replace(
      "HSUNIT|LoadState=not-found\n",
      "",
    ),
  ).status;
  assertEquals(
    local.exposures.find((e) => e.id === "headscale-dos")!.severity,
    "medium",
  );
});

Deno.test("indicators: socket mode, privileged listeners and 0755 sockets", () => {
  const { status } = scan(probe({
    prefs: { RunSSH: true },
    lines: [
      "TSSOCK|600|0|/var/lib/x/tailscaled.sock",
      'TSLISTEN|u_str LISTEN 0 1 /run/docker.sock 9 * 0 users:(("tailscaled",pid=812,fd=31))',
      'TSLISTEN|u_str LISTEN 0 1 /tmp/relay.sock 10 * 0 users:(("tailscaled",pid=812,fd=32))',
      "ROOTSOCK|755|/tmp/relay.sock",
      "ROOTSOCK|777|/tmp/.X11-unix/X0",
    ],
  }));
  const byId = status.indicators.details.map((i) => `${i.id}:${i.severity}`);
  assertEquals(byId, [
    "tailscaled-socket-mode:critical",
    "tailscaled-unix-listener:critical",
    "tailscaled-unix-listener:medium",
    "root-socket-0755:high",
  ]);
  assertEquals(status.riskLevel, "critical");
  assertStringIncludes(status.summary, "POSSIBLE COMPROMISE");
  assertStringIncludes(status.recommendations[0], "delete the device");
});

Deno.test("indicators are not checked on macOS", () => {
  const { status } = scan(
    probe({ lines: ["ROOTSOCK|755|/tmp/a.sock"] }).replace(
      "KERNEL|Linux",
      "KERNEL|Darwin",
    ),
  );
  assertFalse(status.indicators.socketsChecked);
  assertEquals(status.indicators.details, []);
});

Deno.test("defenses are unknown without root and read with it", () => {
  const root = scan(probe({
    lines: [
      "NFT|2",
      "AUDIT|3",
      EGRESS_DONE,
    ],
  })).status;
  // The later lines win, as the probe prints each once.
  assertEquals(root.defenses, { egressRule: true, auditRules: true });
  // Without root the probe prints no NFT or AUDIT line.
  const user = scan(
    probe({}).replace("UID|0", "UID|1000").replace("NFT|0\nAUDIT|0\n", ""),
  ).status;
  assertEquals(user.defenses, { egressRule: null, auditRules: null });
});

// --- Mitigation planning -----------------------------------------------------

Deno.test("nftTableRules replace the table and drop forwarded metadata traffic", () => {
  const rules = nftTableRules(["tailscale0"]);
  assertStringIncludes(
    rules,
    'iifname { "tailscale0" } ip daddr 169.254.0.0/16 drop',
  );
  // Reloading replaces the table rather than adding to it.
  assertStringIncludes(
    rules,
    "table inet tailworm {}\ndelete table inet tailworm\n",
  );
  assertFalse(nftTableRules([]).includes("chain forward"));
});

Deno.test("nftCgroupRules add the tailscaled cgroup chain to the table", () => {
  const rules = nftCgroupRules("/system.slice/tailscaled.service")!;
  assertStringIncludes(
    rules,
    'add rule inet tailworm output socket cgroupv2 level 2 "system.slice/tailscaled.service" ip daddr 169.254.0.0/16 tcp dport != 53 reject with tcp reset',
  );
  assertStringIncludes(rules, "add chain inet tailworm output {");
  assertEquals(nftCgroupRules("/"), null);
});

Deno.test("auditRules use only *at syscalls off x86_64", () => {
  const x86 = auditRules("/usr/sbin/tailscaled", "x86_64")!;
  assertStringIncludes(
    x86,
    "-S unlink,unlinkat,rename,renameat,chmod,fchmodat,bind",
  );
  assertStringIncludes(x86, "-F exe=/usr/sbin/tailscaled -k tailworm");
  const arm = auditRules("/usr/sbin/tailscaled", "aarch64")!;
  assertStringIncludes(arm, "-S unlinkat,renameat,fchmodat,bind ");
  assertFalse(arm.includes("unlink,"));
});

Deno.test("planMitigation for an exposed host", () => {
  const { facts, status } = scan(probe({
    prefs: { RunSSH: true },
    serve: {
      ...LOCALAPI_SERVE,
      Services: {
        "svc:admin": {
          TCP: {
            "9443": { TCPForward: "unix:/run/tailscale/tailscaled.sock" },
          },
        },
      },
    },
  }));
  const { steps, notes } = planMitigation(status, facts, DEFAULT_OPTS);
  assertEquals(steps.map((s) => s.argv.join(" ")), [
    "tailscale serve --tcp=8443 off",
    "tailscale serve --service=svc:admin --tcp=9443 off",
    `tee ${NFT_FILE}`,
    `nft -f ${NFT_FILE}`,
    `tee ${NFT_CGROUP_FILE}`,
    "mkdir -p /etc/systemd/system/tailscaled.service.d",
    "tee /etc/systemd/system/tailscaled.service.d/50-tailworm.conf",
    "systemctl daemon-reload",
    // Loaded last, so a kernel that refuses it still keeps the drop-in.
    `nft -f ${NFT_CGROUP_FILE}`,
    `tee ${AUDIT_FILE}`,
    "augenrules --load",
  ]);
  assertStringIncludes(steps[2].content!, "chain forward");
  assertStringIncludes(steps[4].content!, "tailscaled.service");
  assertStringIncludes(
    steps[6].content!,
    `ExecStartPost=-/usr/sbin/nft -f ${NFT_CGROUP_FILE}`,
  );
  assertStringIncludes(steps[9].content!, "exe=/usr/sbin/tailscaled");
  assertStringIncludes(notes.join(" "), "workload identity");
  assertStringIncludes(notes.join(" "), "per-pair grants");
});

Deno.test("planMitigation honours the opt-in and opt-out switches", () => {
  const { facts, status } = scan(probe({
    prefs: { RunSSH: true, AppConnector: { Advertise: true } },
    serve: LOCALAPI_SERVE,
  }));
  const none = planMitigation(status, facts, {
    ...DEFAULT_OPTS,
    removeLocalapiForwards: false,
    applyEgressRules: false,
    applyAuditRules: false,
  });
  assertEquals(none.steps, []);
  const off = planMitigation(status, facts, {
    ...DEFAULT_OPTS,
    removeLocalapiForwards: false,
    applyEgressRules: false,
    applyAuditRules: false,
    disableTailscaleSsh: true,
    disableAppConnector: true,
  });
  assertEquals(off.steps.map((s) => s.argv.join(" ")), [
    "tailscale set --advertise-connector=false",
    "tailscale set --ssh=false",
  ]);
});

Deno.test("planMitigation skips what is already in place or impossible", () => {
  const { facts, status } = scan(probe({
    prefs: { RunSSH: true },
    lines: [
      "NFT|1",
      "AUDIT|2",
      EGRESS_DONE,
    ],
  }));
  const plan = planMitigation(status, facts, DEFAULT_OPTS);
  assertEquals(plan.steps, []);
  assertStringIncludes(plan.notes.join(" "), "reloads after every start");
  assertStringIncludes(plan.notes.join(" "), "already has rules");

  const bare = scan(
    probe({ prefs: { RunSSH: true } }).replace("TOOL|nft|/usr/sbin/nft\n", "")
      .replace("TOOL|auditctl|/usr/sbin/auditctl\n", "")
      .replace("TOOL|augenrules|/usr/sbin/augenrules\n", ""),
  );
  const p2 = planMitigation(bare.status, bare.facts, DEFAULT_OPTS);
  assertEquals(p2.steps, []);
  assertStringIncludes(p2.notes.join(" "), "nft is not installed");
  assertStringIncludes(p2.notes.join(" "), "auditd is not installed");
});

Deno.test("planMitigation falls back to auditctl -R without augenrules", () => {
  const { facts, status } = scan(
    probe({ prefs: { RunSSH: true }, lines: ["NFT|1", EGRESS_DONE] }).replace(
      "TOOL|augenrules|/usr/sbin/augenrules\n",
      "",
    ),
  );
  const { steps } = planMitigation(status, facts, DEFAULT_OPTS);
  assertEquals(steps.at(-1)!.argv, ["auditctl", "-R", AUDIT_FILE]);
});

Deno.test("planMitigation leaves foreground serve sessions to the operator", () => {
  const { facts, status } = scan(probe({
    serve: {
      Foreground: {
        "s1": {
          TCP: {
            "7000": { TCPForward: "unix:/run/tailscale/tailscaled.sock" },
          },
        },
      },
    },
  }));
  const { steps, notes } = planMitigation(status, facts, DEFAULT_OPTS);
  assertEquals(steps, []);
  assertStringIncludes(notes.join(" "), "foreground tailscale serve session");
});

Deno.test("planMitigation hardens headscale with a drop-in and runtime cap", () => {
  const { facts, status } = scan(
    probe({
      lines: [
        "HSVERSION|v0.29.5",
        "HSUNIT|LoadState=loaded",
        "HSUNIT|MemoryMax=infinity",
        "HSUNIT|Restart=on-failure",
        "HSLISTEN|0.0.0.0:443",
      ],
    }).replace("HSUNIT|LoadState=not-found\n", ""),
  );
  const { steps, notes } = planMitigation(status, facts, {
    ...DEFAULT_OPTS,
    headscaleMemoryMax: "1G",
  });
  assertEquals(steps.map((s) => s.argv.join(" ")), [
    "mkdir -p /etc/systemd/system/headscale.service.d",
    `tee ${HEADSCALE_DROP_IN}`,
    "systemctl daemon-reload",
    "systemctl set-property --runtime headscale.service MemoryMax=1G",
  ]);
  assertStringIncludes(steps[1].content!, "MemoryMax=1G\nRestart=always");
  assertStringIncludes(notes.join(" "), "listens on 0.0.0.0:443");
});

Deno.test("planMitigation in a container changes only Tailscale itself", () => {
  const facts = parseProbe(
    probe({ prefs: { RunSSH: true }, serve: LOCALAPI_SERVE }),
  );
  const status = analyze(facts, "c", { inContainer: true });
  const { steps, notes } = planMitigation(status, facts, DEFAULT_OPTS);
  assertEquals(steps.map((s) => s.phase), ["serve"]);
  assertStringIncludes(notes.join(" "), "host that runs it");
});

Deno.test("renderStep uses resolved binaries and sudo -n for non-root", () => {
  const step = {
    phase: "serve" as const,
    argv: ["tailscale", "serve", "--tcp=8443", "off"],
    privileged: true,
    purpose: "",
  };
  const tools = { tailscale: "/usr/bin/tailscale" };
  assertEquals(
    renderStep(step, tools, false),
    "LC_ALL=C sudo -n -- /usr/bin/tailscale serve --tcp=8443 off",
  );
  assertEquals(
    renderStep(step, tools, true),
    "/usr/bin/tailscale serve --tcp=8443 off",
  );
});

Deno.test("allowedSteps requires a passwordless sudoers match", () => {
  const steps = [
    {
      phase: "serve" as const,
      argv: ["tailscale", "set", "--ssh=false"],
      privileged: true,
      purpose: "",
    },
    {
      phase: "egress" as const,
      argv: ["nft", "-f", NFT_FILE],
      privileged: true,
      purpose: "",
    },
  ];
  const tools = { tailscale: "/usr/bin/tailscale", nft: "/usr/sbin/nft" };
  const script = preflightScript(steps, tools);
  assertStringIncludes(script, "sudo -n -l /usr/bin/tailscale set --ssh=false");
  const out = [
    "OK|0",
    "OK|1",
    "@@ sudo-ll",
    "Sudoers entry: /etc/sudoers.d/ops",
    "    RunAsUsers: root",
    "    Options: !authenticate",
    "    Commands:",
    "\t/usr/bin/tailscale",
    "Sudoers entry: /etc/sudoers",
    "    RunAsUsers: ALL",
    "    Commands:",
    "\t/usr/sbin/nft",
  ];
  assertEquals([...allowedSteps(steps, tools, out.join("\n"))], [0]);
});

Deno.test("resolveScript quotes each path", () => {
  assertEquals(
    resolveScript(["/srv/a b.sock"]),
    `cr=$(printf '\\r'); nl='\n'\nprintf 'RESOLVEPATH|%s\\n' '/srv/a b.sock'; r=$(readlink -f -- '/srv/a b.sock' 2>/dev/null) && [ -n "$r" ] && case $r in *"$nl"*|*"$cr"*) ;; *) printf 'RESOLVED|%s\\n' "$r" ;; esac`,
  );
});

// --- Scanning and mitigating through a fake runner ---------------------------

type Call = { command: string; input?: string };

function fakeRunner(
  probes: string[],
  respond: (command: string) => RunResult = () => ({
    stdout: "",
    stderr: "",
    exitCode: 0,
  }),
) {
  const calls: Call[] = [];
  let n = 0;
  const run = (command: string, _timeout?: number, input?: string) => {
    calls.push({ command, input });
    if (command.includes('echo "END|1"')) {
      const out = probes[Math.min(n++, probes.length - 1)];
      return Promise.resolve({ stdout: out, stderr: "", exitCode: 0 });
    }
    return Promise.resolve(respond(command));
  };
  return { run, calls };
}

function memLog() {
  const lines: string[] = [];
  return {
    lines,
    writeLine: (l: string) => {
      lines.push(l);
      return Promise.resolve();
    },
    finalize: () => Promise.resolve(),
  };
}

Deno.test("scanTarget resolves unix serve targets before analysing", async () => {
  const text = probe({
    serve: { TCP: { "9000": { TCPForward: "unix:/srv/api.sock" } } },
  });
  const { run, calls } = fakeRunner([text], (cmd) => ({
    stdout: cmd.includes("printf 'RESOLVEPATH")
      ? "RESOLVEPATH|/srv/api.sock\nRESOLVED|/run/tailscale/tailscaled.sock"
      : "",
    stderr: "",
    exitCode: 0,
  }));
  const { status } = await scanTarget(run, "h", { inContainer: false });
  assertEquals(calls.length, 2);
  assertEquals(ids(status), ["serve-localapi-forward"]);
});

Deno.test("scanTarget fails on no output or an incomplete probe", async () => {
  const empty = () =>
    Promise.resolve({ stdout: "", stderr: "Permission denied", exitCode: 255 });
  await assertRejects(
    () => scanTarget(empty, "h", { inContainer: false }),
    Error,
    "Cannot execute commands on h: Permission denied",
  );
  const { run } = fakeRunner([probe({ end: false })]);
  await assertRejects(
    () => scanTarget(run, "h", { inContainer: false }),
    Error,
    "Incomplete scan",
  );
});

Deno.test("mitigateTarget dry run plans but runs nothing", async () => {
  const { run, calls } = fakeRunner([probe({ serve: LOCALAPI_SERVE })]);
  const log = memLog();
  const { mitigation } = await mitigateTarget(run, "h", {
    ...DEFAULT_OPTS,
    dryRun: true,
    inContainer: false,
  }, log);
  assertEquals(mitigation.outcome, "dry-run");
  assertEquals(mitigation.privilege, "root");
  assertEquals(mitigation.steps.map((s) => s.status), ["planned"]);
  assertEquals(
    mitigation.steps[0].command,
    "/usr/bin/tailscale serve --tcp=8443 off",
  );
  assertFalse(calls.some((c) => c.command.includes("serve --tcp=8443 off")));
  assertStringIncludes(log.lines.join(""), "[DRY RUN] Would execute");
});

Deno.test("mitigateTarget applies, writes files from stdin, and rescans", async () => {
  const before = probe({ prefs: { RunSSH: true }, serve: LOCALAPI_SERVE });
  const after = probe({ prefs: { RunSSH: true }, lines: ["NFT|1", "AUDIT|1"] });
  const { run, calls } = fakeRunner([before, after]);
  const { status, mitigation } = await mitigateTarget(run, "h", {
    ...DEFAULT_OPTS,
    dryRun: false,
    inContainer: false,
  }, memLog());
  assertEquals(mitigation.outcome, "applied");
  assert(mitigation.steps.every((s) => s.status === "ok"));
  const tee = calls.find((c) =>
    c.command.startsWith("/usr/bin/tee /etc/tailworm")
  )!;
  assertEquals(tee.command, `/usr/bin/tee ${NFT_FILE} >/dev/null`);
  assertStringIncludes(tee.input!, "table inet tailworm");
  // The status is the rescan's: the forward is gone.
  assertFalse(ids(status).includes("serve-localapi-forward"));
  assertEquals(status.mitigation?.outcome, "applied");
  assertEquals(status.mitigation?.options.removeLocalapiForwards, true);
});

Deno.test("mitigateTarget skips the rest of a phase after a failure", async () => {
  const before = probe({ prefs: { RunSSH: true }, lines: ["AUDIT|1"] });
  const { run } = fakeRunner([before, before], (cmd) => ({
    stdout: "",
    stderr: cmd.includes("tee") ? "read-only file system" : "",
    exitCode: cmd.includes("tee") ? 1 : 0,
  }));
  const { mitigation } = await mitigateTarget(run, "h", {
    ...DEFAULT_OPTS,
    dryRun: false,
    inContainer: false,
  }, memLog());
  assertEquals(mitigation.outcome, "partial");
  assertEquals(mitigation.steps.map((s) => s.status), [
    "failed",
    "skipped",
    "skipped",
    "skipped",
    "skipped",
    "skipped",
    "skipped",
  ]);
});

Deno.test("mitigateTarget without passwordless sudo runs nothing", async () => {
  const text = probe({ serve: LOCALAPI_SERVE }).replace("UID|0", "UID|1000");
  const { run, calls } = fakeRunner([text], () => ({
    stdout: "NO|0\n@@ sudo-ll\n",
    stderr: "",
    exitCode: 0,
  }));
  const { mitigation } = await mitigateTarget(run, "h", {
    ...DEFAULT_OPTS,
    dryRun: false,
    inContainer: false,
  }, memLog());
  assertEquals(mitigation.outcome, "needs-privilege");
  assertEquals(mitigation.missingPrivileges, [
    "LC_ALL=C sudo -n -- /usr/bin/tailscale serve --tcp=8443 off",
  ]);
  // Probe, target resolution and the sudo preflight; no step ran.
  assertFalse(calls.some((c) => c.command.startsWith("LC_ALL=C sudo -n -- ")));
});

Deno.test("mitigateTarget on an unaffected host has nothing to do", async () => {
  const { run } = fakeRunner([probe({})]);
  const { mitigation } = await mitigateTarget(run, "h", {
    ...DEFAULT_OPTS,
    dryRun: false,
    inContainer: false,
  }, memLog());
  assertEquals(mitigation.outcome, "not-needed");
  assertEquals(mitigation.steps, []);
});

Deno.test("planMitigation on macOS points at the host firewall", () => {
  const { facts, status } = scan(
    probe({ prefs: { RunSSH: true } }).replace("KERNEL|Linux", "KERNEL|Darwin"),
  );
  const { steps, notes } = planMitigation(status, facts, DEFAULT_OPTS);
  assertEquals(steps, []);
  assertStringIncludes(
    notes.join(" "),
    "Darwin: the egress and audit mitigations are Linux-only",
  );
  assertFalse(notes.join(" ").includes("nft is not installed"));
});

Deno.test("the macOS daemon's tailscaled.socket counts as the localapi", () => {
  const { status } = scan(probe({
    serve: {
      TCP: { "8443": { TCPForward: "unix:/var/run/tailscaled.socket" } },
    },
  }));
  assertEquals(ids(status), ["serve-localapi-forward"]);
});

Deno.test("a 0755 socket alone asks for investigation, not incident response", () => {
  const { status } = scan(probe({
    prefs: { RunSSH: true },
    lines: ["ROOTSOCK|755|/tmp/app.sock"],
  }));
  assertEquals(status.riskLevel, "high");
  const recs = status.recommendations.join(" ");
  assertStringIncludes(recs, "Investigate the forensic signatures");
  assertFalse(recs.includes("Treat this host as compromised"));
  assertFalse(status.summary.includes("POSSIBLE COMPROMISE"));
});

Deno.test("parseProbe takes the version from headscale's version line", () => {
  assertEquals(
    parseProbe("HSVERSION|headscale version v0.29.5\nEND|1").hsVersion,
    "v0.29.5",
  );
  assertEquals(parseProbe("HSVERSION|v0.28.0\nEND|1").hsVersion, "v0.28.0");
});

Deno.test("a kernel without nft_socket gets only the forward chain", () => {
  const { facts, status } = scan(probe({
    prefs: { RunSSH: true },
    lines: ["NFTSOCKET|absent", "AUDIT|1"],
  }));
  assertEquals(facts.nftSocket, "absent");
  const { steps, notes } = planMitigation(status, facts, DEFAULT_OPTS);
  assertEquals(steps.map((s) => s.argv.join(" ")), [
    `tee ${NFT_FILE}`,
    `nft -f ${NFT_FILE}`,
    "mkdir -p /etc/systemd/system/tailscaled.service.d",
    "tee /etc/systemd/system/tailscaled.service.d/50-tailworm.conf",
    "systemctl daemon-reload",
  ]);
  // The drop-in reloads only the table file: there is no cgroup file.
  assertFalse(steps[3].content!.includes(NFT_CGROUP_FILE));
  assertStringIncludes(notes.join(" "), "no nft_socket");
});

Deno.test("egressRule needs the cgroup rule unless the kernel cannot run it", () => {
  const tableOnly = scan(probe({ lines: ["NFTTABLE|1", "NFTSOCKET|module"] }))
    .status;
  assertEquals(tableOnly.defenses.egressRule, false);
  const noSocket =
    scan(probe({ lines: ["NFTTABLE|1", "NFTSOCKET|absent", EGRESS_DONE] }))
      .status;
  assertEquals(noSocket.defenses.egressRule, true);
});

Deno.test("a failed serve step does not skip the next forward", async () => {
  const before = probe({
    serve: {
      TCP: {
        "1": { TCPForward: "unix:/run/tailscale/tailscaled.sock" },
        "2": { TCPForward: "unix:/run/tailscale/tailscaled.sock" },
      },
    },
  });
  const { run } = fakeRunner([before, before], (cmd) => ({
    stdout: "",
    stderr: "",
    exitCode: cmd.includes("--tcp=1 ") ? 1 : 0,
  }));
  const { mitigation } = await mitigateTarget(run, "h", {
    ...DEFAULT_OPTS,
    dryRun: false,
    inContainer: false,
  }, memLog());
  assertEquals(mitigation.steps.map((s) => s.status), ["failed", "ok"]);
});

Deno.test("PROBE_SCRIPT finds sbin tools for non-root users", () => {
  assertStringIncludes(
    PROBE_SCRIPT.split("\n").slice(0, 6).join("\n"),
    'PATH="$PATH:/usr/local/sbin:/usr/sbin:/sbin"; export PATH',
  );
});

// --- SSH policy and daemon version -------------------------------------------

/** A probe whose netmap SSHPolicy block holds these rules. */
function withPolicy(rules: unknown[] | null, opts: { prefs?: unknown } = {}) {
  const block = rules === null
    ? '\t"SSHPolicy": null,'
    : `\t"SSHPolicy": ${JSON.stringify({ rules }, null, "\t")},`;
  return probe({ prefs: { RunSSH: true, ...obj(opts.prefs) } }).replace(
    "@@ end",
    `@@ sshpolicy\n${block}\n\n@@ end`,
  );
}

function obj(v: unknown): Record<string, unknown> {
  return v && typeof v === "object" ? v as Record<string, unknown> : {};
}

const ACCEPT_FWD = {
  principals: [{ nodeIP: "100.64.0.2" }],
  sshUsers: { ops: "ops" },
  action: {
    accept: true,
    allowLocalPortForwarding: true,
    allowRemotePortForwarding: true,
  },
};

Deno.test("parseSshPolicy reads the netmap block, null, or nothing", () => {
  assertEquals(
    parseSshPolicy('\t"SSHPolicy": {\n\t\t"rules": []\n\t},'),
    { rules: [] },
  );
  assertEquals(parseSshPolicy('\t"SSHPolicy": null,'), null);
  assertEquals(parseSshPolicy(""), undefined);
  assertEquals(parseSshPolicy('\t"SSHPolicy": {broken'), undefined);
});

Deno.test("summarizeSshPolicy counts sources, root and forwarding", () => {
  const p = summarizeSshPolicy({
    rules: [
      ACCEPT_FWD,
      {
        principals: [{ nodeIP: "100.64.0.2" }, { userLogin: "a@example.com" }],
        sshUsers: { "*": "=", root: "" },
        action: { holdAndDelegate: "https://x/$SRC_NODE_ID" },
      },
      { principals: [{ any: true }], action: { reject: true } },
    ],
  });
  assertEquals(p, {
    readable: true,
    acceptRules: 1,
    checkRules: 1,
    sources: 2,
    anySource: false,
    rootAllowed: false,
    anyUser: true,
    localForwarding: true,
    remoteForwarding: true,
  });
  assert(
    summarizeSshPolicy({ rules: [{ ...ACCEPT_FWD, sshUsers: { "*": "=" } }] })
      .rootAllowed,
  );
  assert(
    summarizeSshPolicy({
      rules: [{ ...ACCEPT_FWD, sshUsers: { admin: "root" } }],
    }).rootAllowed,
  );
  assertFalse(summarizeSshPolicy(undefined).readable);
});

Deno.test("SSH with no admitting rule is low and plans nothing", () => {
  const { facts, status } = scan(withPolicy(null));
  assertEquals(status.exposures[0].severity, "low");
  assertEquals(status.riskLevel, "low");
  assertStringIncludes(
    status.recommendations.join(" "),
    "no rule admits anyone",
  );
  assertFalse(status.recommendations.join(" ").includes("per-pair"));
  assertEquals(planMitigation(status, facts, DEFAULT_OPTS).steps, []);
});

Deno.test("SSH with forwarding denied is medium (finding 5 only)", () => {
  const { status } = scan(withPolicy([{
    ...ACCEPT_FWD,
    action: { accept: true },
  }]));
  const e = status.exposures[0];
  assertEquals(e.severity, "medium");
  assertEquals(e.findings, ["5"]);
  assertStringIncludes(e.detail, "Forwarding is denied");
});

Deno.test("SSH with forwarding to a named user is high; root or any source is critical", () => {
  assertEquals(
    scan(withPolicy([ACCEPT_FWD])).status.exposures[0].severity,
    "high",
  );
  const root = scan(withPolicy([{ ...ACCEPT_FWD, sshUsers: { root: "root" } }]))
    .status;
  assertEquals(root.exposures[0].severity, "critical");
  assertStringIncludes(
    root.recommendations.join(" "),
    "allow logging in as root",
  );
  const any = scan(withPolicy([{ ...ACCEPT_FWD, principals: [{ any: true }] }]))
    .status;
  assertEquals(any.exposures[0].severity, "critical");
  assertStringIncludes(any.exposures[0].detail, "admit any source");
});

Deno.test("check-mode rules count as forwarding allowed", () => {
  const { status } = scan(withPolicy([{
    principals: [{ nodeIP: "100.64.0.9" }],
    sshUsers: { ops: "ops" },
    action: { holdAndDelegate: "https://x" },
  }]));
  assertEquals(status.exposures[0].severity, "high");
  assertStringIncludes(
    status.exposures[0].detail,
    "check mode does not limit it",
  );
});

Deno.test("an unreadable policy keeps the conservative grading", () => {
  const { status } = scan(probe({ prefs: { RunSSH: true } }));
  assertFalse(status.tailscale.sshPolicy.readable);
  assertEquals(status.exposures[0].severity, "high");
  assertStringIncludes(status.exposures[0].detail, "Scan as root");
});

Deno.test("the daemon's version wins over a newer CLI", () => {
  const text = probe({
    status: {
      Version: "1.102.4-tbbcd7d1fc",
      BackendState: "Running",
      Self: { KeyExpiry: "2027-01-01T00:00:00Z" },
    },
  });
  const { status } = scan(text);
  assertEquals(status.tailscale.version, "1.102.4");
  assertEquals(status.tailscale.cliVersion, "1.104.2");
  assertEquals(status.tailscale.missingBulletins, [
    "TS-2026-013",
    "TS-2026-014",
    "TS-2026-015",
    "TS-2026-016",
    "TS-2026-017",
  ]);
  assertStringIncludes(status.recommendations.join(" "), "restart tailscaled");
});

Deno.test("a device listed by its v4 and v6 address counts once", () => {
  // As headscale 0.29.5 sent it for one node with autogroup:nonroot.
  const p = summarizeSshPolicy({
    rules: [{
      action: {
        accept: true,
        allowAgentForwarding: true,
        allowLocalPortForwarding: true,
        allowRemotePortForwarding: true,
      },
      principals: [{ nodeIP: "100.64.0.1" }, { nodeIP: "fd7a:115c:a1e0::1" }],
      sshUsers: { "*": "=", root: "" },
    }],
  });
  assertEquals(p.sources, 1);
  assertFalse(p.rootAllowed);
  assert(p.anyUser);
  assert(p.localForwarding && p.remoteForwarding);
});

// --- Review follow-ups ---------------------------------------------------------

Deno.test("audit rules are written only for x86_64 and aarch64", () => {
  assertEquals(auditRules("/usr/sbin/tailscaled", "armv7l"), null);
  assertEquals(auditRules("/usr/sbin/tailscaled", "riscv64"), null);
  const { facts, status } = scan(
    probe({ prefs: { RunSSH: true }, lines: ["NFT|1", EGRESS_DONE] }).replace(
      "ARCH|x86_64",
      "ARCH|armv7l",
    ),
  );
  const { steps, notes } = planMitigation(status, facts, DEFAULT_OPTS);
  assertEquals(steps, []);
  assertStringIncludes(notes.join(" "), "No audit rules for armv7l");
});

Deno.test("listenHost and isPublicListen handle IPv6 forms", () => {
  assertEquals(listenHost("::1"), "::1");
  assertEquals(listenHost("[::1]:8080"), "::1");
  assertEquals(listenHost("127.0.0.1:8080"), "127.0.0.1");
  assertEquals(listenHost(":8080"), "");
  assertFalse(isPublicListen("::1"));
  assertFalse(isPublicListen("[::1]:8080"));
  assertFalse(isPublicListen("localhost:8080"));
  assert(isPublicListen("0.0.0.0:8080"));
  assert(isPublicListen("[::]:8080"));
  assert(isPublicListen(":8080"));
  assert(isPublicListen("10.0.0.5:8080"));
});

Deno.test("a daemon on a custom --socket is not flagged for its own listener", () => {
  const { facts, status } = scan(probe({
    lines: [
      "TSDSOCKET|/var/packages/Tailscale/var/tailscaled.sock",
      "TSSOCK|666|0|/var/packages/Tailscale/var/tailscaled.sock",
      'TSLISTEN|u_str LISTEN 0 4096 /var/packages/Tailscale/var/tailscaled.sock 9 * 0 users:(("tailscaled",pid=812,fd=9))',
    ],
  }));
  assertEquals(facts.tailscaledSockets, [
    "/var/packages/Tailscale/var/tailscaled.sock",
  ]);
  assertEquals(status.indicators.details, []);
  assertFalse(status.summary.includes("POSSIBLE COMPROMISE"));
});

Deno.test("PROBE_SCRIPT reads tailscaled's --socket and stats it", () => {
  assertStringIncludes(PROBE_SCRIPT, 'echo "TSDSOCKET|$s"');
  assertStringIncludes(PROBE_SCRIPT, "for p in $pids; do");
});

Deno.test("the cgroup rule leaves DNS over TCP to cloud resolvers open", () => {
  const rules = nftCgroupRules("/system.slice/tailscaled.service")!;
  for (
    const line of rules.split("\n").filter((l) => l.startsWith("add rule"))
  ) {
    assertStringIncludes(line, "tcp dport != 53 reject with tcp reset");
  }
});

Deno.test("a resolved path containing | is parsed by the path asked about", async () => {
  const target = "/srv/a|b.sock";
  const text = probe({
    serve: { TCP: { "9000": { TCPForward: `unix:${target}` } } },
  });
  const { run } = fakeRunner([text], (cmd) => ({
    stdout: cmd.includes("printf 'RESOLVEPATH")
      ? `RESOLVEPATH|${target}\nRESOLVED|/run/tailscale/tailscaled.sock`
      : "",
    stderr: "",
    exitCode: 0,
  }));
  const { status, facts } = await scanTarget(run, "h", { inContainer: false });
  assertEquals(facts.resolved[target], "/run/tailscale/tailscaled.sock");
  assertEquals(ids(status), ["serve-localapi-forward"]);
});

Deno.test("PROBE_SCRIPT has no control characters besides newline and tab", () => {
  // A single backslash in the template literal would hand sh a raw NUL.
  const controls = [...PROBE_SCRIPT].filter((c) => {
    const code = c.charCodeAt(0);
    return code < 0x20 && c !== "\n" && c !== "\t";
  });
  assertEquals(controls, []);
  assertStringIncludes(
    PROBE_SCRIPT,
    `s=$(tr '\\0' '\\n' < "/proc/$p/cmdline"`,
  );
});

Deno.test("root's own systemd user-manager sockets are not signatures", () => {
  // As on a stock server swamp reaches over SSH as root: pam_systemd starts
  // root's user manager, which binds these 0755.
  const { status } = scan(probe({
    prefs: { RunSSH: true },
    lines: [
      "ROOTSOCK|755|/run/user/0/systemd/private",
      "ROOTSOCK|755|/run/user/0/systemd/notify",
      "ROOTSOCK|755|/root/.cache/app.sock",
    ],
  }));
  assertEquals(status.indicators.details, []);
  // A root socket in another user's runtime directory still is.
  const other = scan(probe({
    prefs: { RunSSH: true },
    lines: ["ROOTSOCK|755|/run/user/1000/relay.sock"],
  })).status;
  assertEquals(other.indicators.details.map((i) => i.id), ["root-socket-0755"]);
});

Deno.test("a host without Tailscale is never graded on signatures", () => {
  const facts = parseProbe([
    "HOSTNAME|plain",
    "UID|0",
    "KERNEL|Linux",
    "ROOTSOCK|755|/tmp/app.sock",
    "ROOTSOCK|755|/run/user/0/systemd/private",
    "END|1",
  ].join("\n"));
  const s = analyze(facts, "plain", { inContainer: false });
  assertEquals(s.riskLevel, "none");
  assertFalse(s.vulnerable);
  assertEquals(s.indicators.details, []);
  assertFalse(s.indicators.socketsChecked);
});

Deno.test("0755 sockets are not signatures while Tailscale SSH is off", () => {
  const { status } = scan(probe({ lines: ["ROOTSOCK|755|/tmp/app.sock"] }));
  assertEquals(status.indicators.details, []);
  assertEquals(status.riskLevel, "low");
});

Deno.test("the cgroup rule is planned only for tailscaled's own unit", () => {
  const shared = scan(
    probe({ prefs: { RunSSH: true }, lines: ["AUDIT|1"] }).replace(
      "CGROUP|/system.slice/tailscaled.service",
      "CGROUP|/user.slice/user-0.slice/session-3.scope",
    ),
  );
  const { steps, notes } = planMitigation(
    shared.status,
    shared.facts,
    DEFAULT_OPTS,
  );
  assertEquals(steps.map((s) => s.argv.join(" ")), [
    `tee ${NFT_FILE}`,
    `nft -f ${NFT_FILE}`,
  ]);
  assertStringIncludes(notes.join(" "), "not its own system service unit");

  const nested = scan(
    probe({ prefs: { RunSSH: true }, lines: ["AUDIT|1"] }).replace(
      "CGROUP|/system.slice/tailscaled.service",
      "CGROUP|/system.slice/tailscaled@ts1.service",
    ),
  );
  assert(
    planMitigation(nested.status, nested.facts, DEFAULT_OPTS).steps.some((s) =>
      s.argv[1] === NFT_CGROUP_FILE
    ),
  );
});

Deno.test("turning Tailscale SSH or the connector off is planned last", () => {
  const { facts, status } = scan(probe({
    prefs: { RunSSH: true, AppConnector: { Advertise: true } },
    serve: LOCALAPI_SERVE,
  }));
  const { steps } = planMitigation(status, facts, {
    ...DEFAULT_OPTS,
    disableTailscaleSsh: true,
    disableAppConnector: true,
  });
  assertEquals(
    steps.at(-2)!.argv.join(" "),
    "tailscale set --advertise-connector=false",
  );
  assertEquals(steps.at(-1)!.argv.join(" "), "tailscale set --ssh=false");
  assertEquals(steps[0].phase, "serve");
});

Deno.test("allowsRoot catches root kept as itself or mapped from another name", () => {
  const rule = (sshUsers: Record<string, string>) =>
    summarizeSshPolicy({ rules: [{ ...ACCEPT_FWD, sshUsers }] }).rootAllowed;
  assert(rule({ root: "=" }));
  assert(rule({ root: "", ops: "root" }));
  assert(rule({ "*": "root" }));
  assert(rule({ "*": "=" }));
  assertFalse(rule({ "*": "=", root: "" }));
  assertFalse(rule({ ops: "ops" }));
});

Deno.test("every tailscaled instance's own socket is exempt", () => {
  const { facts, status } = scan(probe({
    lines: [
      "TSDSOCKET|/run/tailscale/tailscaled.sock",
      "TSDSOCKET|/run/tailscale-work/work.sock",
      'TSLISTEN|u_str LISTEN 0 1 /run/tailscale-work/work.sock 9 * 0 users:(("tailscaled",pid=900,fd=9))',
      'TSLISTEN|u_str LISTEN 0 1 /srv/other/tailscaled.sock 9 * 0 users:(("tailscaled",pid=901,fd=9))',
    ],
  }));
  assertEquals(facts.tailscaledSockets.length, 2);
  assertEquals(status.indicators.details, []);
});

Deno.test("audit rules use the binary path after an upgrade without a restart", () => {
  const { facts, status } = scan(
    probe({ prefs: { RunSSH: true }, lines: ["NFT|1", EGRESS_DONE] }).replace(
      "TSDEXE|/usr/sbin/tailscaled",
      "TSDEXE|/usr/sbin/tailscaled (deleted)",
    ),
  );
  const { steps } = planMitigation(status, facts, DEFAULT_OPTS);
  assertEquals(steps[0].argv, ["tee", AUDIT_FILE]);
  assertStringIncludes(steps[0].content!, "-F exe=/usr/sbin/tailscaled -k");
});

Deno.test("the cgroup file is idempotent and loads on its own", () => {
  const rules = nftCgroupRules("/system.slice/tailscaled.service")!;
  const lines = rules.split("\n");
  const at = (prefix: string) => lines.findIndex((l) => l.startsWith(prefix));
  assert(at("add table inet tailworm") < at("add chain inet tailworm output"));
  assert(
    at("add chain inet tailworm output") <
      at("flush chain inet tailworm output"),
  );
  assert(at("flush chain inet tailworm output") < at("add rule"));
});

Deno.test("no drop-in without systemd, and a note says to reload by hand", () => {
  const { facts, status } = scan(
    probe({ prefs: { RunSSH: true }, lines: ["AUDIT|1"] }).replace(
      "TOOL|systemctl|/usr/bin/systemctl\n",
      "",
    ),
  );
  const { steps, notes } = planMitigation(status, facts, DEFAULT_OPTS);
  assertFalse(steps.some((s) => s.argv[0] === "mkdir"));
  assertStringIncludes(
    notes.join(" "),
    "reload both files after tailscaled restarts",
  );
});

Deno.test("a loaded rule without the reload drop-in is stale and re-planned", () => {
  // As measured after a tailscaled restart: the rule is still listed but
  // matches nothing.
  const { facts, status } = scan(probe({
    prefs: { RunSSH: true },
    lines: ["NFT|2", "AUDIT|1"],
  }));
  assertEquals(status.defenses.egressRule, false);
  const { steps } = planMitigation(status, facts, DEFAULT_OPTS);
  assert(
    steps.some((s) =>
      s.argv[1] === "/etc/systemd/system/tailscaled.service.d/50-tailworm.conf"
    ),
  );
  // Without systemd there is no drop-in to expect.
  const bare = scan(
    probe({
      prefs: { RunSSH: true },
      lines: ["NFT|2", 'NFTCGROUP|"system.slice/tailscaled.service"'],
    }).replace(
      "TOOL|systemctl|/usr/bin/systemctl\n",
      "",
    ),
  ).status;
  assertEquals(bare.defenses.egressRule, true);
});

Deno.test("a cgroup rule that fails to load does not skip the reload drop-in", async () => {
  // nft_socket unknown to the probe, then refused by the kernel.
  const before = probe({ prefs: { RunSSH: true }, lines: ["AUDIT|1"] });
  const { run } = fakeRunner([before, before], (cmd) => ({
    stdout: "",
    stderr: cmd.includes(`nft -f ${NFT_CGROUP_FILE}`)
      ? "Error: Could not process rule: No such file or directory"
      : "",
    exitCode: cmd.includes(`nft -f ${NFT_CGROUP_FILE}`) ? 1 : 0,
  }));
  const { mitigation } = await mitigateTarget(run, "h", {
    ...DEFAULT_OPTS,
    dryRun: false,
    inContainer: false,
  }, memLog());
  assertEquals(mitigation.outcome, "partial");
  assertEquals(
    mitigation.steps.find((s) => s.command.includes("50-tailworm.conf"))!
      .status,
    "ok",
  );
  assertEquals(mitigation.steps.at(-1)!.status, "failed");
});

Deno.test("only a system.slice unit counts as tailscaled's own", () => {
  assert(ownServiceUnit("/system.slice/tailscaled.service"));
  assert(ownServiceUnit("/system.slice/tailscaled@ts1.service"));
  // A user's process named tailscaled in a user unit.
  assertFalse(
    ownServiceUnit(
      "/user.slice/user-1000.slice/user@1000.service/app.slice/tailscaledX.service",
    ),
  );
  assertFalse(ownServiceUnit("/user.slice/user-0.slice/session-3.scope"));
  assertFalse(ownServiceUnit(null));
});

Deno.test("a forward chain alone counts as in place when no cgroup rule applies", () => {
  // tailscaled in a session scope: only the forward chain is planned.
  const s = scan(
    probe({
      prefs: { RunSSH: true },
      lines: ["NFT|0", "NFTTABLE|1", "NFTSOCKET|module"],
    }).replace(
      "CGROUP|/system.slice/tailscaled.service",
      "CGROUP|/user.slice/user-0.slice/session-3.scope",
    ).replace("TOOL|systemctl|/usr/bin/systemctl\n", ""),
  ).status;
  assertEquals(s.defenses.egressRule, true);
});

Deno.test("PROBE_SCRIPT prefers a root tailscaled in a system unit", () => {
  assertStringIncludes(
    PROBE_SCRIPT,
    `grep -q '^0::/.*system[.]slice/' "/proc/$p/cgroup" && { pid=$p; break; }`,
  );
});

// --- hosts entries: user@host logs in to that host as user -----------------

Deno.test("hostList: user@host carries its user; plain and local hosts carry none", () => {
  assertEquals(
    hostList(
      " ops@192.0.2.10,ops@192.0.2.10, 192.0.2.11,admin@fe80::1,kim@localhost,::1",
      "root",
    ),
    [
      { host: "192.0.2.10", sshUser: "ops" },
      { host: "192.0.2.11" },
      { host: "fe80::1", sshUser: "admin" },
      { host: "localhost" },
    ],
  );
});

Deno.test("hostList: refuses a bad user, an empty host, and one host with two users", () => {
  assertThrows(() => hostList("@h", "root"), Error, "invalid SSH user");
  assertThrows(
    () => hostList("-oProxyCommand=id@h", "root"),
    Error,
    "invalid SSH user",
  );
  assertThrows(() => hostList("a@", "root"), Error, "invalid host");
  assertThrows(() => hostList("a@b@h", "root"), Error, "invalid host");
  assertThrows(() => hostList("a@h,b@h", "root"), Error, "both a@h and b@h");
  assertThrows(() => hostList("h,a@h", "root"), Error, "both root@h and a@h");
  // The model's own user given explicitly is the same login: one host.
  assertEquals(hostList("h,root@h", "root"), [{ host: "h" }]);
});

type FleetStatus = { target: string; error?: string | null; sshUser?: string };

/** A stored version of a data name, as the data repository describes it. */
type StoredVersion = { version: number; tags: Record<string, string> };

/**
 * Records the kind each data name is written as, and refuses one name written
 * as a file and a resource, in one run (swamp-club #3700) or across runs
 * (#4302), as swamp does. `stored` is data earlier runs left, served and
 * deleted through `repo`. Each refusal is also kept, so a method that catches
 * the error still shows it.
 */
function strictNames(stored: Record<string, StoredVersion[]> = {}) {
  const kinds = new Map<string, string>();
  const clashes: string[] = [];
  const deleted: string[] = [];
  const claim = (kind: string, name: string) => {
    const prior = kinds.get(name) ??
      stored[name]?.find((v) => v.tags.type !== kind)?.tags.type;
    if (prior !== undefined && prior !== kind) {
      const message =
        `Duplicate data instance name '${name}' (already written as ${prior})`;
      clashes.push(message);
      throw new Error(message);
    }
    kinds.set(name, kind);
  };
  const repo = {
    findByName: (_t: string, _id: string, name: string, version?: number) => {
      const versions = stored[name] ?? [];
      return Promise.resolve(
        (version === undefined
          ? versions[versions.length - 1]
          : versions.find((v) => v.version === version)) ?? null,
      );
    },
    delete: (_t: string, _id: string, name: string, version?: number) => {
      deleted.push(`${name}@${version ?? "all"}`);
      stored[name] = version === undefined
        ? []
        : (stored[name] ?? []).filter((v) => v.version !== version);
      return Promise.resolve();
    },
  };
  return { claim, clashes, kinds, repo, deleted };
}

/** What versions before #4383 left: the target's log under its status name. */
const OLD_LOG: StoredVersion = {
  version: 1,
  tags: { type: "file", specName: "log" },
};

/**
 * Run scan, scanFleet or mitigate with Deno.Command replaced by a process
 * that fails as ssh does when it cannot connect, recording each argv. Every
 * host then gets an error status, which still shows which target it was
 * reached at. scan reaches the host given as globals.targetHost.
 */
async function runHosts(
  method: "scan" | "scanFleet" | "mitigate",
  hosts: string,
  globals: Record<string, unknown> = {},
  output?: string,
  stored: Record<string, StoredVersion[]> = {},
) {
  const argvs: string[][] = [];
  const resources: Record<string, FleetStatus> = {};
  const names = strictNames(stored);
  const empty = () =>
    new ReadableStream<Uint8Array>({ start: (c) => c.close() });
  class FakeCommand {
    #args: string[];
    constructor(_bin: string, options: { args: string[] }) {
      this.#args = options.args;
    }
    spawn() {
      argvs.push(this.#args);
      return {
        stdout: output === undefined
          ? empty()
          : new ReadableStream<Uint8Array>({
            start: (c) => {
              c.enqueue(new TextEncoder().encode(output));
              c.close();
            },
          }),
        stderr: empty(),
        stdin: new WritableStream<Uint8Array>(),
        status: Promise.resolve(
          output === undefined
            ? { code: 255, success: false }
            : { code: 0, success: true },
        ),
      };
    }
  }
  const deno = Deno as unknown as { Command: unknown };
  const original = deno.Command;
  deno.Command = FakeCommand;
  try {
    const context = {
      globalArgs: model.globalArguments.parse(globals),
      logger: { info: () => {}, debug: () => {} },
      modelType: "@swamp/test",
      modelId: "m-1",
      dataRepository: names.repo,
      createFileWriter: (_spec: string, name: string) => {
        names.claim("file", name);
        return {
          writeLine: () => Promise.resolve(),
          finalize: () => Promise.resolve(),
        };
      },
      writeResource: (_spec: string, name: string, data: unknown) => {
        names.claim("resource", name);
        resources[name] = data as FleetStatus;
        return Promise.resolve({ name });
      },
    } as unknown as Parameters<typeof model.methods.scanFleet.execute>[1];
    if (method === "scan") {
      await model.methods.scan.execute({}, context);
    } else if (method === "scanFleet") {
      await model.methods.scanFleet.execute({ hosts }, context);
    } else {
      await model.methods.mitigate.execute(
        { ...DEFAULT_OPTS, dryRun: true, hosts },
        context,
      );
    }
  } finally {
    deno.Command = original;
  }
  return { argvs, resources, names };
}

/** The ssh target each command ran against: the argument after "--". */
const sshTargets = (argvs: string[][]) => [
  ...new Set(argvs.map((a) => a[a.indexOf("--") + 1])),
];

for (const method of ["scanFleet", "mitigate"] as const) {
  Deno.test(`${method}: plain hosts connect as sshUser and write data named by the host`, async () => {
    const { argvs, resources } = await runHosts(
      method,
      "192.0.2.10, 192.0.2.10,192.0.2.11",
      { sshUser: "ops", sshKey: "/keys/id" },
    );
    assertEquals(argvs[0].slice(0, argvs[0].indexOf("--") + 2), [
      "-o",
      "BatchMode=yes",
      "-o",
      "StrictHostKeyChecking=accept-new",
      "-o",
      "ConnectTimeout=10",
      "-i",
      "/keys/id",
      "--",
      "ops@192.0.2.10",
    ]);
    assertEquals(sshTargets(argvs).sort(), [
      "ops@192.0.2.10",
      "ops@192.0.2.11",
    ]);
    assertEquals(Object.keys(resources).sort(), ["192.0.2.10", "192.0.2.11"]);
    assertEquals(resources["192.0.2.10"].target, "192.0.2.10");
    assertEquals("sshUser" in resources["192.0.2.10"], false);
  });

  Deno.test(`${method}: a user@host entry logs in as its user, and its status says so`, async () => {
    const { argvs, resources } = await runHosts(
      method,
      "admin@192.0.2.10,192.0.2.11",
      { sshUser: "ops" },
    );
    assertEquals(sshTargets(argvs).sort(), [
      "admin@192.0.2.10",
      "ops@192.0.2.11",
    ]);
    assertEquals(Object.keys(resources).sort(), ["192.0.2.10", "192.0.2.11"]);
    // Both hosts failed to connect: an error status still carries the user.
    assertEquals(resources["192.0.2.10"].target, "192.0.2.10");
    assertEquals(resources["192.0.2.10"].sshUser, "admin");
    assertEquals("sshUser" in resources["192.0.2.11"], false);
    assert(
      model.resources.status.schema.safeParse(resources["192.0.2.10"]).success,
    );
  });
}

Deno.test("ownServiceUnit is anchored at the root of the cgroup tree", () => {
  // A user-delegated subtree that ends in system.slice/tailscaled.service.
  assertFalse(
    ownServiceUnit(
      "/user.slice/user-1000.slice/user@1000.service/x/system.slice/tailscaled.service",
    ),
  );
  assert(ownServiceUnit("/system.slice/tailscaled.service"));
});

Deno.test("the egress rule reads as in place without a drop-in where none applies", () => {
  // tailscaled in a session scope on a systemd host: mitigate writes the
  // forward chain only, and no drop-in.
  const s = scan(
    probe({
      prefs: { RunSSH: true },
      lines: ["NFT|0", "NFTTABLE|1", "NFTSOCKET|module"],
    }).replace(
      "CGROUP|/system.slice/tailscaled.service",
      "CGROUP|/user.slice/user-0.slice/session-3.scope",
    ),
  ).status;
  assertEquals(s.defenses.egressRule, true);
});

// --- Only a root tailscaled is the daemon -------------------------------------

Deno.test("a user's process named tailscaled cannot raise signatures", () => {
  // pid 4242 is not a root tailscaled: its listener is ignored, even on a
  // privileged-looking path.
  const { facts, status } = scan(probe({
    prefs: { RunSSH: true },
    lines: [
      'TSLISTEN|u_str LISTEN 0 1 /var/tmp/x.sock 9 * 0 users:(("tailscaled",pid=4242,fd=3))',
      'TSLISTEN|u_str LISTEN 0 1 /run/docker.sock 9 * 0 users:(("tailscaled",pid=812,fd=31))',
    ],
  }));
  assertEquals(facts.rootPids, [812]);
  assertEquals(status.indicators.tailscaledListeners, [
    "/run/tailscale/tailscaled.sock",
    "/run/docker.sock",
  ]);
  assertEquals(
    status.indicators.details.map((i) => i.detail.includes("/var/tmp/x.sock")),
    [false],
  );
});

Deno.test("PROBE_SCRIPT reads --socket only from root tailscaled processes", () => {
  assertStringIncludes(PROBE_SCRIPT, 'echo "TSROOTPID|$p"');
  assertStringIncludes(
    PROBE_SCRIPT,
    "# and one started with --tun names its own interface.\nfor p in $rootpids; do",
  );
});

Deno.test("an SSH policy block that cannot be read fails closed, even with the netmap", () => {
  // The netmap answered, but the cut block is empty (a format change) or
  // malformed: unknown, graded as permissive, not "no rules".
  for (const block of ["", '\t"SSHPolicy": {broken']) {
    const text = probe({ prefs: { RunSSH: true } }).replace(
      "TSVERSION|1.104.2",
      "TSVERSION|1.104.2\nNETMAPOK|1",
    ).replace("@@ end", `@@ sshpolicy\n${block}\n\n@@ end`);
    const { facts, status } = scan(text);
    assertEquals(facts.sshPolicy, undefined);
    assertFalse(status.tailscale.sshPolicy.readable);
    assertEquals(status.exposures[0].severity, "high");
    assertStringIncludes(status.exposures[0].detail, "treated as permissive");
    assertFalse(status.exposures[0].detail.includes("Scan as root"));
  }
  // Only an explicit null means the node has no SSH rules.
  const none = scan(withPolicy(null)).status;
  assertEquals(none.exposures[0].severity, "low");
});

Deno.test("PROBE_SCRIPT counts tailscaled rules in mitigate's table only", () => {
  assertStringIncludes(
    PROBE_SCRIPT,
    `t=$(nft list table inet tailworm 2>/dev/null)`,
  );
  assertStringIncludes(
    PROBE_SCRIPT,
    `echo "NFT|$(printf '%s\\n' "$t" | grep -c 'tailscaled')"`,
  );
});

// --- Final review round ------------------------------------------------------

Deno.test("the forward chain lets DNS to 169.254.x through before dropping", () => {
  const lines = nftTableRules(["tailscale0"]).split("\n");
  const accept = lines.findIndex((l) =>
    l.includes(
      "ip daddr 169.254.0.0/16 meta l4proto { tcp, udp } th dport 53 accept",
    )
  );
  const drop = lines.findIndex((l) =>
    l.trim() === 'iifname { "tailscale0" } ip daddr 169.254.0.0/16 drop'
  );
  assert(accept >= 0 && drop > accept);
  assert(
    lines.some((l) =>
      l.includes(
        "ip6 daddr fd00:ec2::254 meta l4proto { tcp, udp } th dport 53 accept",
      )
    ),
  );
});

Deno.test("PROBE_SCRIPT counts only mitigate's own audit rules", () => {
  assertStringIncludes(PROBE_SCRIPT, "grep -cE 'key=tailworm|-k tailworm'");
  assertFalse(PROBE_SCRIPT.includes("'tailworm|tailscaled'"));
});

Deno.test("PROBE_SCRIPT never falls back to a non-root tailscaled", () => {
  assertFalse(
    PROBE_SCRIPT.includes(`pid=$(printf '%s\\n' "$pids" | awk 'NR==1')`),
  );
  assertStringIncludes(PROBE_SCRIPT, "No root tailscaled: nothing is trusted");
});

Deno.test("a shared socket's listener is attributed to tailscaled's own pid", () => {
  // ss lists a user's process first for a socket tailscaled also holds.
  const { facts } = scan(probe({
    lines: [
      'TSLISTEN|u_str LISTEN 0 1 /run/docker.sock 9 * 0 users:(("decoy",pid=4242,fd=3),("tailscaled",pid=812,fd=31))',
      'TSLISTEN|u_str LISTEN 0 1 /var/tmp/x.sock 9 * 0 users:(("tailscaled",pid=4243,fd=3),("other",pid=812,fd=9))',
    ],
  }));
  assert(facts.tsListeners.includes("/run/docker.sock"));
  assertFalse(facts.tsListeners.includes("/var/tmp/x.sock"));
});

// --- swamp-club #3898 follow-ups --------------------------------------------

/** Runs a shell snippet under sh and returns its stdout. */
async function sh(script: string): Promise<string> {
  const out = await new Deno.Command("sh", { args: ["-c", script] }).output();
  return new TextDecoder().decode(out.stdout);
}

Deno.test("rootproc reads the real and effective uid, not /proc ownership", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const cases: [string, string | null, boolean][] = [
      ["1", "0\t0\t0\t0", true],
      ["2", "1000\t1000\t1000\t1000", false],
      // A setuid-root binary started by a user, and one that dropped root.
      ["3", "1000\t0\t0\t0", false],
      ["4", "0\t1000\t1000\t1000", false],
      ["5", null, false],
    ];
    for (const [pid, uid] of cases) {
      if (uid === null) continue;
      await Deno.mkdir(`${dir}/${pid}`);
      await Deno.writeTextFile(
        `${dir}/${pid}/status`,
        `Name:\ttailscaled\nUmask:\t0022\nUid:\t${uid}\nGid:\t0\t0\t0\t0\n`,
      );
    }
    const fn = ROOTPROC_SH.replace('"/proc/$1/status"', `"${dir}/$1/status"`);
    for (const [pid, , root] of cases) {
      assertEquals(
        (await sh(`${fn}\nrootproc ${pid} && echo root || echo user`)).trim(),
        root ? "root" : "user",
        `pid ${pid}`,
      );
    }
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("PROBE_SCRIPT checks root processes with rootproc and parses in sh", async () => {
  assertFalse(PROBE_SCRIPT.includes('stat -c %u "/proc'));
  assertStringIncludes(PROBE_SCRIPT, ROOTPROC_SH);
  // The --socket/--tun list, the daemon in a system unit, and the fallback.
  assertEquals(PROBE_SCRIPT.split('rootproc "$p" &&').length - 1, 3);
  const check = await new Deno.Command("sh", {
    args: ["-n", "-c", PROBE_SCRIPT],
  }).output();
  assert(check.success, new TextDecoder().decode(check.stderr));
});

Deno.test("NFT_TAGS_SH reports the cgroup each rule is bound to", async () => {
  const table = [
    "table inet tailworm {",
    "\tchain output {",
    "\t\ttype filter hook output priority filter; policy accept;",
    '\t\tsocket cgroupv2 level 2 "system.slice/tailscaled.service" ip daddr 169.254.0.0/16 tcp dport != 53 reject with tcp reset',
    "\t\tsocket cgroupv2 level 2 4791 ip6 daddr fd00:ec2::254 tcp dport != 53 reject with tcp reset",
    "\t}",
    "}",
  ].join("\n");
  const out = await sh(`t=${shQuote(table)}\n${NFT_TAGS_SH}`);
  assertEquals(out.trim().split("\n"), [
    "NFT|1",
    'NFTCGROUP|"system.slice/tailscaled.service"',
    "NFTCGROUP|4791",
  ]);
  const facts = parseProbe(out + "END|1");
  assertEquals(facts.nftCgroups, ["system.slice/tailscaled.service", "4791"]);
});

Deno.test("a cgroup rule bound to an old cgroup is stale and re-planned", () => {
  const drop =
    "NFTDROPIN|/etc/systemd/system/tailscaled.service.d/50-tailworm.conf";
  // A failed reload after a restart: the rule lists the old cgroup's id, or
  // a path tailscaled no longer runs in. Neither matches tailscaled now.
  for (const bound of ["4791", '"system.slice/tailscaled@old.service"']) {
    const { facts, status } = scan(probe({
      prefs: { RunSSH: true },
      lines: ["NFT|2", `NFTCGROUP|${bound}`, drop, "AUDIT|1"],
    }));
    assertEquals(status.defenses.egressRule, false, bound);
    const { steps } = planMitigation(status, facts, DEFAULT_OPTS);
    assert(steps.some((s) => s.argv.join(" ") === `nft -f ${NFT_CGROUP_FILE}`));
  }
  // Without nft_socket only the table counts, as before.
  const absent = scan(probe({
    prefs: { RunSSH: true },
    lines: ["NFT|0", "NFTTABLE|1", "NFTSOCKET|absent", drop],
  })).status;
  assertEquals(absent.defenses.egressRule, true);
});

Deno.test("TUNIF keeps valid interface names once each", () => {
  const facts = parseProbe(probe({
    lines: [
      "TUNIF|tailscale0",
      "TUNIF|wg-ts",
      "TUNIF|../../etc",
      'TUNIF|x" ; flush ruleset',
      "TUNIF|an-interface-name-too-long",
      "TUNIF|..",
    ],
  }));
  assertEquals(facts.tunInterfaces, ["tailscale0", "wg-ts"]);
});

Deno.test("a custom --tun gets the forward chain on a kernel without nft_socket", () => {
  assertStringIncludes(PROBE_SCRIPT, "/^--?tun=/");
  assertStringIncludes(PROBE_SCRIPT, '[ "$n" != userspace-networking ]');
  const { facts, status } = scan(
    probe({
      prefs: { RunSSH: true },
      lines: ["NFTSOCKET|absent", "AUDIT|1"],
    }).replace("TUNIF|tailscale0", "TUNIF|wg-ts"),
  );
  const { steps, notes } = planMitigation(status, facts, DEFAULT_OPTS);
  const table = steps.find((s) => s.argv.join(" ") === `tee ${NFT_FILE}`);
  assertStringIncludes(table!.content!, 'iifname { "wg-ts" }');
  assertFalse(notes.includes("No egress rule applies to this host."));
});

const PROXY_SERVE = {
  TCP: { "443": { HTTPS: true }, "80": { HTTP: true } },
  Web: {
    "node.example.ts.net:443": {
      Handlers: {
        "/": { Proxy: "unix:/run/tailscale/tailscaled.sock" },
        "/app": { Proxy: "http://127.0.0.1:3000" },
        "/a b": { Proxy: "unix:/run/tailscale/tailscaled.sock" },
      },
    },
    "node.example.ts.net:80": {
      Handlers: { "/d": { Proxy: "unix:/var/run/docker.sock" } },
    },
    // No TCP entry says whether this port is HTTPS or HTTP.
    "node.example.ts.net:9000": {
      Handlers: { "/": { Proxy: "unix:/run/tailscale/tailscaled.sock" } },
    },
  },
  Services: {
    "svc:api": {
      TCP: { "443": { HTTPS: true } },
      Web: {
        "api.example.ts.net:443": {
          Handlers: { "/v1": { Proxy: "unix:/srv/link.sock" } },
        },
      },
    },
  },
  Foreground: {
    "sess-1": {
      TCP: { "8443": { HTTPS: true } },
      Web: {
        "node.example.ts.net:8443": {
          Handlers: { "/": { Proxy: "unix:/run/tailscale/tailscaled.sock" } },
        },
      },
    },
  },
};

Deno.test("serveWebProxies records the port, mount and scheme of each unix proxy", () => {
  const proxies = serveWebProxies(PROXY_SERVE);
  assertEquals(proxies.length, 6);
  assertEquals(
    proxies.find((p) => p.service === "svc:api"),
    {
      host: "api.example.ts.net",
      port: 443,
      mount: "/v1",
      scheme: "https",
      target: "unix:/srv/link.sock",
      service: "svc:api",
      foreground: false,
    },
  );
  assertEquals(proxies.find((p) => p.port === 80)?.scheme, "http");
  assertEquals(proxies.find((p) => p.port === 9000)?.scheme, null);
  assert(proxies.find((p) => p.port === 8443)?.foreground);
  // The string list keeps its shape for target resolution.
  assertEquals(serveUnixProxies(PROXY_SERVE).sort(), [
    "unix:/run/tailscale/tailscaled.sock",
    "unix:/srv/link.sock",
    "unix:/var/run/docker.sock",
  ]);
});

/** Status for a node named node.example.ts.net. */
const NAMED_NODE = {
  BackendState: "Running",
  MagicDNSSuffix: "example.ts.net",
  Self: {
    KeyExpiry: "2027-04-01T00:00:00Z",
    CapMap: {},
    DNSName: "node.example.ts.net.",
  },
};

Deno.test("unix proxies to the localapi are critical and removed one mount at a time", () => {
  const facts = parseProbe(probe({ serve: PROXY_SERVE, status: NAMED_NODE }));
  // /srv/link.sock is a symlink to the localapi socket.
  facts.resolved["/srv/link.sock"] = "/run/tailscale/tailscaled.sock";
  const status = analyze(facts, "h", { inContainer: false });
  assertEquals(status.tailscale.localapiProxies.length, 5);
  const critical = status.exposures.filter((e) =>
    e.id === "serve-localapi-proxy"
  );
  assertEquals(critical.length, 5);
  assert(critical.every((e) => e.severity === "critical"));
  const other = status.exposures.find((e) => e.id === "serve-unix-forward")!;
  assertStringIncludes(other.detail, "unix:/var/run/docker.sock");
  assertFalse(other.detail.includes("tailscaled.sock"));
  assert(
    status.recommendations.some((r) => r.includes("--set-path=<mount> off")),
  );

  const { steps, notes } = planMitigation(status, facts, DEFAULT_OPTS);
  assertEquals(steps.filter((s) => s.phase === "serve").map((s) => s.argv), [
    ["tailscale", "serve", "--https=443", "--set-path=/", "off"],
    [
      "tailscale",
      "serve",
      "--service=svc:api",
      "--https=443",
      "--set-path=/v1",
      "off",
    ],
  ]);
  // A mount it cannot pass safely, an unknown scheme, and a foreground
  // session are left to the operator.
  assert(notes.some((n) => n.startsWith("https 443/a b proxies")));
  assert(notes.some((n) => n.startsWith("port 9000/ proxies")));
  assert(notes.some((n) => n.includes("foreground tailscale serve session")));
  // removeLocalapiForwards=false leaves them all.
  const off = planMitigation(status, facts, {
    ...DEFAULT_OPTS,
    removeLocalapiForwards: false,
  });
  assertFalse(off.steps.some((s) => s.argv.includes("--set-path=/")));
});

Deno.test("a status stored before localapiProxies existed still parses", () => {
  const { status } = scan(probe({}));
  const { localapiProxies: _, ...ts } = status.tailscale;
  const parsed = model.resources.status.schema.parse({
    ...status,
    tailscale: ts,
  });
  assertEquals(parsed.tailscale.localapiProxies, []);
});

const SUDO_READS_ALLOWED = [
  "@@ sudo-ll",
  "Sudoers entry: /etc/sudoers.d/ops",
  "    RunAsUsers: root",
  "    Options: !authenticate",
  "    Commands:",
  "\t/usr/sbin/nft list table inet tailworm",
  "\t/usr/sbin/auditctl -l",
];

/** A non-root SSH node: the probe reads no nftables or audit state. */
function userProbe(lines: string[] = []): string {
  return probe({
    prefs: { RunSSH: true },
    lines: [
      "NFTDROPIN|/etc/systemd/system/tailscaled.service.d/50-tailworm.conf",
      ...lines,
    ],
  }).replace("UID|0", "UID|1000").replace("NFT|0\nAUDIT|0\n", "");
}

/** A runner whose sudo preflight and reads answer as given. */
function sudoRunner(preflight: string, reads: string) {
  return fakeRunner([userProbe()], (cmd) => ({
    stdout: cmd.includes("sudo' -n -l") || cmd.includes("sudo -n -l")
      ? preflight
      : cmd.includes("sudo -n -- /usr/sbin/nft list table")
      ? reads
      : "",
    stderr: "",
    exitCode: 0,
  }));
}

Deno.test("defensesScript runs only fixed reads through sudo -n", () => {
  const tools = { nft: "/usr/sbin/nft", auditctl: "/usr/sbin/auditctl" };
  const reads = defenseReads(tools);
  assertEquals(reads.map((r) => r.argv), [
    ["nft", "list", "table", "inet", "tailworm"],
    ["auditctl", "-l"],
  ]);
  const script = defensesScript(reads, tools);
  assertStringIncludes(
    script,
    "if t=$(LC_ALL=C sudo -n -- /usr/sbin/nft list table inet tailworm 2>&1); then",
  );
  assertStringIncludes(
    script,
    `grep -qx 'Error: No such file or directory'; then echo "NFT|0"; fi`,
  );
  assertStringIncludes(
    script,
    "if a=$(LC_ALL=C sudo -n -- /usr/sbin/auditctl -l); then",
  );
  assertEquals(defenseReads({}), []);
});

Deno.test("mitigate reads defenses through allowed sudo and finds nothing to do", async () => {
  const { run, calls } = sudoRunner(
    ["OK|0", "OK|1", ...SUDO_READS_ALLOWED].join("\n"),
    [
      "NFTTABLE|1",
      "NFT|2",
      'NFTCGROUP|"system.slice/tailscaled.service"',
      "AUDIT|1",
    ].join("\n"),
  );
  const { status, mitigation } = await mitigateTarget(run, "h", {
    ...DEFAULT_OPTS,
    dryRun: true,
    inContainer: false,
  }, memLog());
  assertEquals(status.defenses, { egressRule: true, auditRules: true });
  assertFalse(mitigation.steps.some((s) => s.phase === "egress"));
  assertFalse(mitigation.steps.some((s) => s.phase === "audit"));
  assert(
    calls.some((c) => c.command.includes("sudo -n -- /usr/sbin/auditctl -l")),
  );
});

Deno.test("refused sudo reads leave defenses unknown and are not missing privileges", async () => {
  const { run, calls } = sudoRunner("NO|0\nNO|1\n@@ sudo-ll\n", "");
  const { status, mitigation } = await mitigateTarget(run, "h", {
    ...DEFAULT_OPTS,
    dryRun: true,
    inContainer: false,
  }, memLog());
  assertEquals(status.defenses, { egressRule: null, auditRules: null });
  assertFalse(
    calls.some((c) => c.command.includes("sudo -n -- /usr/sbin/nft list")),
  );
  assertFalse(
    mitigation.missingPrivileges.some((m) => m.includes("list table")),
  );
});

Deno.test("only the allowed sudo read runs, and a failed read stays unknown", async () => {
  const nftOnly = sudoRunner(
    ["OK|0", "NO|1", ...SUDO_READS_ALLOWED].join("\n"),
    "NFT|0",
  );
  const first = await mitigateTarget(nftOnly.run, "h", {
    ...DEFAULT_OPTS,
    dryRun: true,
    inContainer: false,
  }, memLog());
  // A missing table: the rule is known to be absent, audit is unknown.
  assertEquals(first.status.defenses, { egressRule: false, auditRules: null });
  assertFalse(
    nftOnly.calls.some((c) =>
      c.command.includes("sudo -n -- /usr/sbin/auditctl")
    ),
  );
  // The read ran but printed nothing (another nft error): still unknown.
  const failed = sudoRunner(
    ["OK|0", "OK|1", ...SUDO_READS_ALLOWED].join("\n"),
    "",
  );
  const second = await mitigateTarget(failed.run, "h", {
    ...DEFAULT_OPTS,
    dryRun: true,
    inContainer: false,
  }, memLog());
  assertEquals(second.status.defenses, { egressRule: null, auditRules: null });
});

Deno.test("scanTarget never runs sudo unless mitigate asks it to", async () => {
  const { run, calls } = fakeRunner([userProbe()]);
  const { status } = await scanTarget(run, "h", { inContainer: false });
  assertEquals(status.defenses, { egressRule: null, auditRules: null });
  // The probe itself only looks sudo up with command -v.
  assertFalse(calls.some((c) => c.command.includes("sudo -n")));
});

Deno.test("defensesScript reads a missing table as NFT|0 only from nft's own error", async () => {
  // As nftables 1.1.3 prints it, directly and through sudo -n 2>&1.
  const missing = [
    "Error: No such file or directory",
    "list table inet tailworm",
    "                ^^^^^^^^",
  ].join("\n");
  const fallback = defensesScript(
    defenseReads({ nft: "/usr/sbin/nft" }),
    { nft: "/usr/sbin/nft" },
  ).replace(/^if t=\$\([^)]*\)/, "if false");
  for (
    const [out, want] of [
      [missing, "NFT|0"],
      ["sudo: a password is required", ""],
      ["sudo: unable to execute /usr/sbin/nft: No such file or directory", ""],
    ]
  ) {
    assertEquals(
      (await sh(`t=${shQuote(out)}\n${fallback}`)).trim(),
      want,
      out,
    );
  }
});

Deno.test("a localapi proxy under an old host name is left to the operator", () => {
  const localapi = {
    Handlers: { "/": { Proxy: "unix:/run/tailscale/tailscaled.sock" } },
  };
  const plan = (web: Record<string, unknown>, status: unknown = NAMED_NODE) => {
    const { facts, status: st } = scan(probe({
      serve: { TCP: { "443": { HTTPS: true } }, Web: web },
      status,
    }));
    return planMitigation(st, facts, DEFAULT_OPTS);
  };
  const offs = (p: ReturnType<typeof planMitigation>) =>
    p.steps.filter((s) => s.argv.includes("--set-path=/"));
  // serve off acts on the current name, so it would remove the app's
  // handler at the same mount and leave the stale localapi proxy.
  const stale = plan({
    "old-name.example.ts.net:443": localapi,
    "node.example.ts.net:443": {
      Handlers: { "/": { Proxy: "http://127.0.0.1:3000" } },
    },
  });
  assertEquals(offs(stale), []);
  assert(
    stale.notes.some((n) =>
      n.includes("under old-name.example.ts.net, not this node's current name")
    ),
  );
  // Both names proxy to the localapi: one step for the current name, a note
  // for the old one.
  const both = plan({
    "old-name.example.ts.net:443": localapi,
    "node.example.ts.net:443": localapi,
  });
  assertEquals(offs(both).length, 1);
  assert(both.notes.some((n) => n.includes("under old-name.example.ts.net")));
  // Names are compared without case or the trailing dot.
  assertEquals(offs(plan({ "Node.Example.ts.net:443": localapi })).length, 1);
  // With no DNS name in the status, nothing is planned.
  const unnamed = plan({ "node.example.ts.net:443": localapi }, {
    BackendState: "Running",
    Self: { KeyExpiry: "2027-04-01T00:00:00Z", CapMap: {} },
  });
  assertEquals(offs(unnamed), []);
});

Deno.test("every cgroup rule must be bound to the current cgroup", () => {
  const { status } = scan(probe({
    prefs: { RunSSH: true },
    lines: [
      "NFT|2",
      'NFTCGROUP|"system.slice/tailscaled.service"',
      "NFTCGROUP|4791",
      "NFTDROPIN|/etc/systemd/system/tailscaled.service.d/50-tailworm.conf",
    ],
  }));
  assertEquals(status.defenses.egressRule, false);
});

Deno.test("a capped headscale is not told to set MemoryMax again (swamp-club #3900)", () => {
  const hs = (memoryMax: string, restart: string) =>
    scan(probe({
      lines: [
        "HSVERSION|headscale version v0.29.5",
        "HSUNIT|LoadState=loaded",
        "HSUNIT|ActiveState=active",
        `HSUNIT|MemoryMax=${memoryMax}`,
        `HSUNIT|Restart=${restart}`,
        "HSLISTEN|0.0.0.0:8080",
      ],
    }));
  const rec = (s: { recommendations: string[] }) =>
    s.recommendations.find((r) => r.startsWith("headscale:"));
  // After mitigate: the public listener keeps the exposure, but the cap is
  // done, so only the proxy and network advice remains.
  const capped = hs("2147483648", "always");
  assert(ids(capped.status).includes("headscale-dos"));
  assertEquals(
    rec(capped.status),
    "headscale: put a rate-limiting reverse proxy in front of the registration endpoints, and keep it reachable only from an admin network or VPN.",
  );
  assertFalse(
    planMitigation(capped.status, capped.facts, DEFAULT_OPTS).steps.some((s) =>
      s.phase === "headscale"
    ),
  );
  for (
    const [memoryMax, restart] of [["infinity", "always"], [
      "2147483648",
      "on-failure",
    ]]
  ) {
    assertStringIncludes(
      rec(hs(memoryMax, restart).status)!,
      "set MemoryMax and Restart=always",
    );
  }
});

// --- Hosts reached through another exec channel (swamp-club #3908) ----------

/** Runs grade, gradeFleet or probeScript with an in-memory context. */
async function runMethod(
  method: "grade" | "gradeFleet" | "probeScript",
  args: Record<string, unknown>,
  stored: Record<string, StoredVersion[]> = {},
) {
  const resources: Record<string, unknown> = {};
  const logs: string[] = [];
  const logsByName: Record<string, string[]> = {};
  const names = strictNames(stored);
  const logTags: Record<string, Record<string, string> | undefined> = {};
  const context = {
    globalArgs: model.globalArguments.parse({}),
    logger: { info: () => {}, debug: () => {} },
    modelType: "@swamp/test",
    modelId: "m-1",
    dataRepository: names.repo,
    createFileWriter: (
      _spec: string,
      name: string,
      opts?: { tags?: Record<string, string> },
    ) => {
      names.claim("file", name);
      logTags[name] = opts?.tags;
      return {
        writeLine: (l: string) => {
          logs.push(l);
          (logsByName[name] ??= []).push(l);
          return Promise.resolve();
        },
        finalize: () => Promise.resolve(),
      };
    },
    writeResource: (spec: string, name: string, data: unknown) => {
      names.claim("resource", name);
      resources[`${spec}/${name}`] = data;
      return Promise.resolve({ name });
    },
  } as unknown as Parameters<typeof model.methods.grade.execute>[1];
  if (method === "grade") {
    const parsed = model.methods.grade.arguments.parse(args);
    await model.methods.grade.execute(parsed, context);
  } else if (method === "gradeFleet") {
    const parsed = model.methods.gradeFleet.arguments.parse(args);
    await model.methods.gradeFleet.execute(parsed, context);
  } else {
    await model.methods.probeScript.execute({}, context);
  }
  return { resources, logs, logsByName, names, logTags };
}

/** The status a scan or grade wrote, without its timestamp. */
function stable(s: Status) {
  const { scanTimestamp: _t, externalProbe: _e, ...rest } = s;
  return rest;
}

const SYMLINK_SERVE = {
  TCP: { "9000": { TCPForward: "unix:/srv/api.sock" } },
};

Deno.test("PROBE_SCRIPT resolves unix serve targets itself, reading paths as data", async () => {
  const dir = await Deno.realPath(await Deno.makeTempDir());
  try {
    const sock = `${dir}/tailscaled.sock`;
    await Deno.writeTextFile(sock, "");
    // A space and a command substitution: read as data, never run.
    const odd = `${dir}/a b;$(echo pwned).sock`;
    const web = `${dir}/web.sock`;
    await Deno.symlink(sock, odd);
    await Deno.symlink(sock, web);
    const serve = {
      TCP: {
        "9000": { TCPForward: `unix:${odd}` },
        "443": { HTTPS: true },
      },
      Web: {
        "node.example.ts.net:443": {
          Handlers: { "/": { Proxy: `unix:${web}` } },
        },
      },
      // A unix: string outside any handler is resolved but never graded.
      Note: `unix:${dir}/elsewhere`,
    };
    await Deno.writeTextFile(`${dir}/serve.json`, JSON.stringify(serve));
    await Deno.mkdir(`${dir}/bin`);
    await Deno.writeTextFile(
      `${dir}/bin/tailscale`,
      `#!/bin/sh\ncase "$1 $2" in\n  "serve status") cat '${dir}/serve.json' ;;\n  version*) echo 1.104.2 ;;\nesac\n`,
    );
    await Deno.chmod(`${dir}/bin/tailscale`, 0o755);
    const out = await new Deno.Command("sh", {
      args: ["-c", PROBE_SCRIPT],
      env: { PATH: `${dir}/bin:${Deno.env.get("PATH") ?? "/usr/bin:/bin"}` },
    }).output();
    const stdout = new TextDecoder().decode(out.stdout);
    assertStringIncludes(stdout, `RESOLVEPATH|${odd}\nRESOLVED|${sock}`);
    assertStringIncludes(stdout, `RESOLVEPATH|${web}\nRESOLVED|${sock}`);
    assertFalse(stdout.includes("a b;pwned"), "a serve path was run");
    const facts = parseProbe(stdout);
    assertEquals(facts.resolved[odd], sock);
    assertEquals(facts.resolved[web], sock);
    assertEquals(facts.resolved[`${dir}/elsewhere`], undefined);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("scanTarget skips the resolve command for paths the probe resolved", async () => {
  const text = probe({
    serve: SYMLINK_SERVE,
    lines: [
      "RESOLVEPATH|/srv/api.sock",
      "RESOLVED|/run/tailscale/tailscaled.sock",
    ],
  });
  const { run, calls } = fakeRunner([text]);
  const { status } = await scanTarget(run, "h", { inContainer: false });
  assertEquals(calls.length, 1);
  assertEquals(ids(status), ["serve-localapi-forward"]);

  // One the probe missed is still resolved with a second command.
  const both = probe({
    serve: {
      TCP: {
        "9000": { TCPForward: "unix:/srv/api.sock" },
        "9001": { TCPForward: "unix:/srv/other.sock" },
      },
    },
    lines: ["RESOLVEPATH|/srv/api.sock", "RESOLVED|/srv/api.sock"],
  });
  const second = fakeRunner([both], (cmd) => ({
    stdout: cmd.includes("printf 'RESOLVEPATH")
      ? "RESOLVEPATH|/srv/other.sock\nRESOLVED|/run/tailscale/tailscaled.sock"
      : "",
    stderr: "",
    exitCode: 0,
  }));
  const r = await scanTarget(second.run, "h", { inContainer: false });
  assertEquals(second.calls.length, 2);
  assertFalse(second.calls[1].command.includes("/srv/api.sock"));
  // api.sock is an ordinary socket; other.sock leads to the localapi.
  assertEquals(ids(r.status).sort(), [
    "serve-localapi-forward",
    "serve-unix-forward",
  ]);
});

Deno.test("grade writes the status scan would, marked as an external probe", async () => {
  const text = probe({
    serve: SYMLINK_SERVE,
    lines: [
      "RESOLVEPATH|/srv/api.sock",
      "RESOLVED|/run/tailscale/tailscaled.sock",
    ],
  });
  const { resources, logs } = await runMethod("grade", {
    target: "ci-vm-1",
    output: text,
  });
  const graded = resources["status/ci-vm-1"] as Status;
  assert(model.resources.status.schema.safeParse(graded).success);
  assertEquals(graded.externalProbe, true);
  assertEquals(graded.target, "ci-vm-1");
  // A symlink to the localapi is caught from the output alone.
  assertEquals(ids(graded), ["serve-localapi-forward"]);
  assertEquals(graded.riskLevel, "critical");
  const { run } = fakeRunner([text]);
  const scanned = await scanTarget(run, "ci-vm-1", { inContainer: false });
  assertEquals(stable(graded), stable(scanned.status));
  assert(logs.some((l) => l.includes("nothing was run on the host")));
});

Deno.test("grade takes base64 output, wrapped or not, as plain", () => {
  const text = probe({ serve: LOCALAPI_SERVE });
  const b64 = btoa(text);
  const wrapped = b64.replace(/(.{76})/g, "$1\n");
  const plain = gradeOutput(text, "vm", { encoding: "plain" }).status;
  for (const output of [b64, wrapped]) {
    const s = gradeOutput(output, "vm", { encoding: "base64" }).status;
    assertEquals(stable(s), stable(plain));
  }
  // The decoded bytes are UTF-8, so a non-ASCII hostname survives.
  assertEquals(
    decodeProbeOutput(
      btoa(String.fromCharCode(...new TextEncoder().encode("é"))),
      "base64",
    ),
    "é",
  );
});

Deno.test("grade writes an error status, not a failure, for output it cannot grade", async () => {
  const cases: [Record<string, unknown>, string][] = [
    [{ output: "" }, "not probe output"],
    [{ output: "Permission denied" }, "not probe output"],
    [{ output: probe({ end: false }) }, "stops before the END line"],
    [{ output: "not*base64", encoding: "base64" }, "not valid base64"],
  ];
  for (const [args, error] of cases) {
    const { resources } = await runMethod("grade", { target: "vm", ...args });
    const s = resources["status/vm"] as Status;
    assert(model.resources.status.schema.safeParse(s).success);
    assertStringIncludes(s.error ?? "", error);
    assertEquals(s.riskLevel, "unknown");
    assertEquals(s.externalProbe, true);
    assertEquals(s.recommendations, [
      "Run the probe on vm again and grade its output.",
    ]);
  }
});

Deno.test("grade accepts host labels only", () => {
  const parse = (target: string) =>
    model.methods.grade.arguments.safeParse({ target, output: "x" }).success;
  for (const ok of ["ci-vm-1", "10.0.0.5", "fd00::1", "vm_2.example.com"]) {
    assert(parse(ok), ok);
  }
  for (const bad of ["", "a|b", "a\nb", "a/b", "a\0b", "../x", "-x"]) {
    assertFalse(parse(bad), JSON.stringify(bad));
  }
  assertEquals(
    model.methods.grade.arguments.parse({ target: "vm", output: "x" })
      .encoding,
    "plain",
  );
});

Deno.test("probeScript stores the probe, compressed, and one command that runs it", async () => {
  const { resources } = await runMethod("probeScript", {});
  const p = resources["probe/probe"] as Awaited<ReturnType<typeof probeBundle>>;
  assert(model.resources.probe.schema.safeParse(p).success);
  assertEquals(p.script, PROBE_SCRIPT);
  assertEquals(p.scriptBytes, new TextEncoder().encode(PROBE_SCRIPT).length);
  assertEquals(p.commandBytes, p.command.length);
  const gz = Uint8Array.from(atob(p.gzipBase64), (c) => c.charCodeAt(0));
  const unzipped = await new Response(
    new Blob([gz]).stream().pipeThrough(new DecompressionStream("gzip")),
  ).text();
  assertEquals(unzipped, PROBE_SCRIPT);
  const digest = new Uint8Array(
    await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(PROBE_SCRIPT),
    ),
  );
  assertEquals(
    p.sha256,
    [...digest].map((b) => b.toString(16).padStart(2, "0")).join(""),
  );
  assertEquals(await probeBundle(), p);
  // The command decodes to the script; with sh at the end it runs it.
  assert(p.command.endsWith(" | sh"));
  const decoded = await new Deno.Command("sh", {
    args: ["-c", p.command.slice(0, -" | sh".length)],
  }).output();
  assertEquals(new TextDecoder().decode(decoded.stdout), PROBE_SCRIPT);
  assert(p.commandBytes < p.scriptBytes);
});

// --- Unresolved serve targets, RESOLVE matching, CRLF (swamp-club #3910) ----

Deno.test("an unresolved unix serve target is reported as unverified (#3910)", () => {
  const { status } = gradeOutput(
    probe({ serve: SYMLINK_SERVE, lines: [`PROBE|${PROBE_FORMAT}`] }),
    "vm",
    { encoding: "plain" },
  );
  const ts = status.tailscale as typeof status.tailscale & {
    unresolvedTargets?: string[];
  };
  assertEquals(ts.unresolvedTargets, ["/srv/api.sock"]);
  assert(
    status.recommendations.some((r) =>
      r.includes("/srv/api.sock") && r.includes("tailscaled.sock")
    ),
  );
});

Deno.test("RESOLVE results go to the right path when one path prefixes another (#3910)", () => {
  const facts = parseProbe(probe({
    serve: {
      TCP: {
        "9000": { TCPForward: "unix:/a" },
        "9001": { TCPForward: "unix:/a|/b" },
      },
    },
    lines: [
      "RESOLVEPATH|/a",
      "RESOLVED|/r1",
      "RESOLVEPATH|/a|/b",
      "RESOLVED|/r2",
    ],
  }));
  assertEquals(facts.resolved["/a"], "/r1");
  assertEquals(facts.resolved["/a|/b"], "/r2");
});

Deno.test("grade reads probe output with CRLF line endings (#3910)", () => {
  const text = probe({ serve: LOCALAPI_SERVE }).replaceAll("\n", "\r\n");
  const { status } = gradeOutput(text, "vm", { encoding: "plain" });
  assertEquals(status.error, null);
  assertEquals(ids(status).includes("serve-localapi-forward"), true);
});

Deno.test("PROBE_SCRIPT resolves a serve path Go escaped in the JSON (#3910)", async () => {
  const dir = await Deno.realPath(await Deno.makeTempDir());
  try {
    const sock = `${dir}/tailscaled.sock`;
    await Deno.writeTextFile(sock, "");
    const odd = `${dir}/a&b.sock`;
    // A literal backslash, and one followed by u0026 that is not an escape.
    const slash = `${dir}/c\\d.sock`;
    const literal = `${dir}/e\\u0026f.sock`;
    for (const p of [odd, slash, literal]) await Deno.symlink(sock, p);
    // tailscale's JSON encoder writes &, < and > as unicode escapes.
    const json = JSON.stringify({
      TCP: {
        "9000": { TCPForward: `unix:${odd}` },
        "9001": { TCPForward: `unix:${slash}` },
        "9002": { TCPForward: `unix:${literal}` },
      },
    }).replaceAll("&", "\\u0026");
    await Deno.writeTextFile(`${dir}/serve.json`, json);
    await Deno.mkdir(`${dir}/bin`);
    await Deno.writeTextFile(
      `${dir}/bin/tailscale`,
      `#!/bin/sh\ncase "$1 $2" in\n  "serve status") cat '${dir}/serve.json' ;;\n  version*) echo 1.104.2 ;;\nesac\n`,
    );
    await Deno.chmod(`${dir}/bin/tailscale`, 0o755);
    const out = await new Deno.Command("sh", {
      args: ["-c", PROBE_SCRIPT],
      env: { PATH: `${dir}/bin:${Deno.env.get("PATH") ?? "/usr/bin:/bin"}` },
    }).output();
    const facts = parseProbe(new TextDecoder().decode(out.stdout));
    assertEquals(facts.resolved[odd], sock);
    assertEquals(facts.resolved[slash], sock);
    assertEquals(facts.resolved[literal], sock);
    assertEquals(facts.probeFormat, PROBE_FORMAT);
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("old RESOLVE lines are ignored and the old probe is named (#3910)", () => {
  const old = probe({
    serve: SYMLINK_SERVE,
    lines: ["RESOLVE|/srv/api.sock|/run/tailscale/tailscaled.sock"],
  });
  const { status, facts } = gradeOutput(old, "vm", { encoding: "plain" });
  assertEquals(facts.resolved, {});
  assertEquals(status.tailscale.unresolvedTargets, ["/srv/api.sock"]);
  assert(
    status.recommendations.some((r) => r.includes("run probeScript again")),
  );

  // The current probe with a target it could not resolve: no such advice.
  const current = gradeOutput(
    probe({ serve: SYMLINK_SERVE, lines: [`PROBE|${PROBE_FORMAT}`] }),
    "vm",
    { encoding: "plain" },
  ).status;
  assertEquals(current.tailscale.unresolvedTargets, ["/srv/api.sock"]);
  assertFalse(
    current.recommendations.some((r) => r.includes("run probeScript again")),
  );
});

Deno.test("resolved targets and the localapi itself are not listed as unverified (#3910)", () => {
  const { status } = scan(probe({
    serve: {
      TCP: {
        "9000": { TCPForward: "unix:/srv/api.sock" },
        "8443": { TCPForward: "unix:/run/tailscale/tailscaled.sock" },
      },
    },
    lines: ["RESOLVEPATH|/srv/api.sock", "RESOLVED|/srv/api.sock"],
  }));
  assertEquals(status.tailscale.unresolvedTargets, []);
  assertFalse(
    status.recommendations.some((r) => r.startsWith("Could not check")),
  );
  const forward = status.exposures.find((e) => e.id === "serve-unix-forward");
  assertFalse(forward?.detail.includes("Not checked") ?? false);
});

Deno.test("a status stored before unresolvedTargets existed still parses (#3910)", () => {
  const { status } = scan(probe({}));
  const { unresolvedTargets: _, ...tailscale } = status.tailscale;
  const parsed = model.resources.status.schema.parse({ ...status, tailscale });
  assertEquals(parsed.tailscale.unresolvedTargets, []);
});

Deno.test("a serve path with a line break cannot overwrite another path's result (#3910)", async () => {
  const text = probe({
    serve: {
      TCP: {
        "9000": { TCPForward: "unix:/srv/x.sock" },
        "9001": { TCPForward: "unix:/srv/x.sock\nRESOLVED|/srv/benign" },
      },
    },
  });
  const { run, calls } = fakeRunner([text], (cmd) => ({
    stdout: cmd.includes("printf 'RESOLVEPATH")
      ? "RESOLVEPATH|/srv/x.sock\nRESOLVED|/run/tailscale/tailscaled.sock"
      : "",
    stderr: "",
    exitCode: 0,
  }));
  const { status, facts } = await scanTarget(run, "h", { inContainer: false });
  // Only the plain path is asked about; the other stays unverified.
  assertFalse(calls[1].command.includes("benign"));
  assertEquals(facts.resolved["/srv/x.sock"], "/run/tailscale/tailscaled.sock");
  assert(ids(status).includes("serve-localapi-forward"));
  assertEquals(status.tailscale.unresolvedTargets, [
    "/srv/x.sock\nRESOLVED|/srv/benign",
  ]);
});

Deno.test("a path given two different results is dropped (#3910)", () => {
  assertEquals(
    parseResolves([
      "RESOLVEPATH|/a",
      "RESOLVED|/run/tailscale/tailscaled.sock",
      "RESOLVEPATH|/a",
      "RESOLVED|/srv/benign",
      "RESOLVEPATH|/a",
      "RESOLVED|/srv/benign",
      "RESOLVEPATH|/b",
      "RESOLVED|/r",
      "RESOLVEPATH|/b",
      "RESOLVED|/r",
    ]),
    { "/b": "/r" },
  );
});

Deno.test("an older probe gets the rerun advice instead of the manual check (#3910)", () => {
  const { status } = gradeOutput(
    probe({ serve: SYMLINK_SERVE }),
    "vm",
    { encoding: "plain" },
  );
  assert(
    status.recommendations.some((r) => r.includes("run probeScript again")),
  );
  assertFalse(
    status.recommendations.some((r) => r.startsWith("Could not check where")),
  );
});

Deno.test("a symlink to a path with line breaks cannot forge another path's result (#3910)", async () => {
  const dir = await Deno.realPath(await Deno.makeTempDir());
  try {
    const sock = `${dir}/tailscaled.sock`;
    await Deno.writeTextFile(sock, "");
    // y.sock leads to the localapi; x.sock points at a name whose line breaks
    // would print a harmless result for y.sock.
    const x = `${dir}/x.sock`;
    const y = `${dir}/y.sock`;
    const forged = `${dir}/d\nRESOLVEPATH|${y}\nRESOLVED|/srv/benign`;
    await Deno.mkdir(forged.slice(0, forged.lastIndexOf("/")), {
      recursive: true,
    });
    await Deno.symlink(forged, x);
    await Deno.symlink(sock, y);
    const serve = {
      TCP: {
        "9000": { TCPForward: `unix:${x}` },
        "9001": { TCPForward: `unix:${y}` },
      },
    };
    await Deno.writeTextFile(`${dir}/serve.json`, JSON.stringify(serve));
    await Deno.mkdir(`${dir}/bin`);
    await Deno.writeTextFile(
      `${dir}/bin/tailscale`,
      `#!/bin/sh\ncase "$1 $2" in\n  "serve status") cat '${dir}/serve.json' ;;\n  version*) echo 1.104.2 ;;\nesac\n`,
    );
    await Deno.chmod(`${dir}/bin/tailscale`, 0o755);
    const env = {
      PATH: `${dir}/bin:${Deno.env.get("PATH") ?? "/usr/bin:/bin"}`,
    };
    const out = await new Deno.Command("sh", {
      args: ["-c", PROBE_SCRIPT],
      env,
    }).output();
    const stdout = new TextDecoder().decode(out.stdout);
    assertFalse(stdout.includes("RESOLVED|/srv/benign"));
    const facts = parseProbe(stdout);
    assertEquals(facts.resolved[y], sock);
    assertEquals(facts.resolved[x], undefined);
    const status = analyze(facts, "h", { inContainer: false });
    assert(ids(status).includes("serve-localapi-forward"));
    assertEquals(status.tailscale.unresolvedTargets, [x]);

    // scanTarget's own resolve command drops it the same way.
    const res = await new Deno.Command("sh", {
      args: ["-c", resolveScript([x, y])],
    }).output();
    const lines = new TextDecoder().decode(res.stdout);
    assertFalse(lines.includes("RESOLVED|/srv/benign"));
    assertEquals(parseResolves(lines.split("\n")), { [y]: sock });
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("serve targets with control characters are quoted in report text (#3910)", () => {
  const target = "/srv/x.sock\nRESOLVED|/srv/benign";
  assertEquals(shown(target), JSON.stringify(target));
  assertEquals(shown("/srv/a b.sock"), "/srv/a b.sock");
  const { status } = scan(probe({
    serve: { TCP: { "9001": { TCPForward: `unix:${target}` } } },
    lines: [`PROBE|${PROBE_FORMAT}`],
  }));
  const text = [
    ...status.recommendations,
    ...status.exposures.map((e) => e.detail),
  ];
  assertFalse(text.some((t) => t.includes("\n")));
  assert(text.some((t) => t.includes(JSON.stringify(target))));
});

Deno.test("output from a newer probe format is not called older (#3910)", () => {
  const { status } = gradeOutput(
    probe({ serve: SYMLINK_SERVE, lines: [`PROBE|${PROBE_FORMAT + 1}`] }),
    "vm",
    { encoding: "plain" },
  );
  assertFalse(
    status.recommendations.some((r) => r.includes("run probeScript again")),
  );
});

// --- Grading a fleet of probe outputs (swamp-club #3912) --------------------

Deno.test("gradeFleet writes per host the status grade writes for the same output", async () => {
  const exposed = probe({ serve: LOCALAPI_SERVE });
  const clean = probe({});
  const { resources, logsByName } = await runMethod("gradeFleet", {
    outputs: [
      { target: "ci-vm-1", output: exposed },
      { target: "ci-vm-2", output: clean },
    ],
  });
  assertEquals(Object.keys(resources).sort(), [
    "status/ci-vm-1",
    "status/ci-vm-2",
  ]);
  for (const [target, output] of [["ci-vm-1", exposed], ["ci-vm-2", clean]]) {
    const fleet = resources[`status/${target}`] as Status;
    const single = (await runMethod("grade", { target, output }))
      .resources[`status/${target}`] as Status;
    assert(model.resources.status.schema.safeParse(fleet).success);
    assertEquals(fleet.externalProbe, true);
    assertEquals(stable(fleet), stable(single));
    assert(
      logsByName[`${target}-log`].some((l) =>
        l.includes("nothing was run on the host")
      ),
    );
  }
  const summary = logsByName.fleet.join("");
  assertStringIncludes(summary, "Tailworm fleet grade: 2 host(s)");
  assertStringIncludes(summary, "ci-vm-1: CRITICAL");
  assertStringIncludes(
    summary,
    "FLEET SUMMARY: 2 graded, 1 affected, 0 errors",
  );
});

Deno.test("gradeFleet takes a default encoding that an entry can override", async () => {
  const text = probe({ serve: LOCALAPI_SERVE });
  const { resources } = await runMethod("gradeFleet", {
    encoding: "base64",
    outputs: [
      { target: "b64", output: btoa(text) },
      { target: "plain", output: text, encoding: "plain" },
    ],
  });
  const b64 = resources["status/b64"] as Status;
  const plain = resources["status/plain"] as Status;
  assertEquals(b64.error, null);
  assertEquals(ids(b64), ["serve-localapi-forward"]);
  assertEquals(ids(b64), ids(plain));
  assertEquals(b64.riskLevel, plain.riskLevel);
  assertEquals(
    model.methods.gradeFleet.arguments.parse({
      outputs: [{ target: "vm", output: "x" }],
    }).encoding,
    "plain",
  );
});

Deno.test("gradeFleet writes an error row for output it cannot grade and grades the rest", async () => {
  const { resources, logsByName } = await runMethod("gradeFleet", {
    outputs: [
      { target: "bad", output: "Permission denied" },
      { target: "corrupt", output: "not*base64", encoding: "base64" },
      { target: "good", output: probe({ serve: LOCALAPI_SERVE }) },
    ],
  });
  for (const target of ["bad", "corrupt"]) {
    const s = resources[`status/${target}`] as Status;
    assert(model.resources.status.schema.safeParse(s).success);
    assertEquals(s.riskLevel, "unknown");
    assertEquals(s.externalProbe, true);
    assert(s.error);
  }
  assertEquals((resources["status/good"] as Status).riskLevel, "critical");
  assertStringIncludes(
    logsByName.fleet.join(""),
    "FLEET SUMMARY: 3 graded, 1 affected, 2 errors",
  );
});

Deno.test("gradeFleet rejects an empty list, bad labels and targets that share a data name", () => {
  const parse = (outputs: unknown) =>
    model.methods.gradeFleet.arguments.safeParse({ outputs });
  assertFalse(parse([]).success);

  const badLabel = parse([
    { target: "ok-1", output: "x" },
    { target: "a/b", output: "x" },
  ]);
  assertFalse(badLabel.success);
  assertEquals(badLabel.error.issues[0].path, ["outputs", 1, "target"]);

  const twice = parse([
    { target: "vm", output: "x" },
    { target: "vm", output: "y" },
  ]);
  assertFalse(twice.success);
  assertStringIncludes(twice.error.issues[0].message, "vm is listed twice");

  // instanceName stores a..b as a_b, so the two would overwrite each other.
  const collide = parse([
    { target: "a..b", output: "x" },
    { target: "a_b", output: "y" },
  ]);
  assertFalse(collide.success);
  assertEquals(collide.error.issues[0].path, ["outputs", 1, "target"]);
  assertStringIncludes(
    collide.error.issues[0].message,
    "a..b and a_b would both be stored as a_b",
  );
});

Deno.test("fleet methods refuse a host whose status would share the fleet summary log's name", async () => {
  const graded = model.methods.gradeFleet.arguments.safeParse({
    outputs: [
      { target: "ci-vm-1", output: "x" },
      { target: "fleet", output: "x" },
    ],
  });
  assertFalse(graded.success);
  assertEquals(graded.error.issues[0].path, ["outputs", 1, "target"]);
  assertStringIncludes(
    graded.error.issues[0].message,
    "would write its status under the fleet summary log's name",
  );

  // scanFleet refuses before it opens any log or connects to any host.
  const opened: string[] = [];
  const context = {
    globalArgs: model.globalArguments.parse({}),
    logger: { info: () => {}, debug: () => {} },
    createFileWriter: (_spec: string, name: string) => {
      opened.push(name);
      return {
        writeLine: () => Promise.resolve(),
        finalize: () => Promise.resolve(),
      };
    },
    writeResource: () => Promise.resolve({}),
  } as unknown as Parameters<typeof model.methods.scanFleet.execute>[1];
  await assertRejects(
    () =>
      model.methods.scanFleet.execute({ hosts: "10.0.0.1,ops@fleet" }, context),
    Error,
    "fleet would write its status under the fleet summary log's name",
  );
  assertEquals(opened, []);
});

// --- Reachability --------------------------------------------------------------

/** PacketFilter rules as control compiled them for "nas" on the rig. */
const NAS_FILTER = [
  {
    Caps: [],
    Dsts: [
      { Net: "0.0.0.0/0", Ports: { First: 0, Last: 65535 } },
      { Net: "::/0", Ports: { First: 0, Last: 65535 } },
      { Net: "100.64.0.2/32", Ports: { First: 22, Last: 22 } },
      { Net: "fd7a:115c:a1e0::2/128", Ports: { First: 22, Last: 22 } },
    ],
    IPProto: [6, 17, 1, 58],
    SrcCaps: null,
    Srcs: ["100.64.0.1/32", "fd7a:115c:a1e0::1/128"],
  },
  {
    Caps: [],
    Dsts: [
      { Net: "100.64.0.2/32", Ports: { First: 8096, Last: 8096 } },
      { Net: "fd7a:115c:a1e0::2/128", Ports: { First: 8096, Last: 8096 } },
      // A route this node forwards, not an address of its own.
      { Net: "10.0.0.0/24", Ports: { First: 443, Last: 443 } },
    ],
    IPProto: [6, 17, 1, 58],
    SrcCaps: null,
    Srcs: ["100.64.0.3/32", "fd7a:115c:a1e0::3/128"],
  },
];

/** headscale's compiled form of a "*" source. */
const HEADSCALE_STAR = [
  "100.64.0.0/11",
  "100.96.0.0/12",
  "100.112.0.0/15",
  "100.114.0.0/16",
  "100.115.0.0/18",
  "100.115.64.0/20",
  "100.115.80.0/21",
  "100.115.88.0/22",
  "100.115.94.0/23",
  "100.115.96.0/19",
  "100.115.128.0/17",
  "100.116.0.0/14",
  "100.120.0.0/13",
  "fd7a:115c:a1e0::/48",
];

const NAS_IPS = ["100.64.0.2", "fd7a:115c:a1e0::2"];

/** REACH_SCRIPT output, with the key indented as tailscale debug netmap does. */
function reachOutput(filter: unknown, opts: { netmapOk?: boolean } = {}) {
  const block = `\t"PacketFilter": ${
    JSON.stringify(filter, null, "\t").replace(/\n/g, "\n\t")
  },`;
  return [
    ...(opts.netmapOk === false ? [] : ["NETMAPOK|1"]),
    "@@ packetfilter",
    ...(opts.netmapOk === false ? [] : [block]),
    "",
    "@@ end",
    "END|1",
  ].join("\n");
}

Deno.test("parsePacketFilter reads the netmap block, null, or why not", () => {
  assertEquals(parsePacketFilter(reachOutput(NAS_FILTER)), NAS_FILTER);
  assertEquals(parsePacketFilter(reachOutput(null)), []);
  assertEquals(
    parsePacketFilter(reachOutput(null, { netmapOk: false })),
    "no-access",
  );
  // Cut short (timeout, dropped connection): not a privilege problem.
  assertEquals(
    parsePacketFilter(reachOutput(NAS_FILTER).replace("END|1", "")),
    "read-failed",
  );
  assertEquals(parsePacketFilter(""), "read-failed");
  assertEquals(
    parsePacketFilter("NETMAPOK|1\n@@ packetfilter\n{bad\n@@ end\nEND|1"),
    "unrecognised",
  );
  // A netmap layout the awk cut does not match prints an empty block.
  assertEquals(
    parsePacketFilter("NETMAPOK|1\n@@ packetfilter\n\n@@ end\nEND|1"),
    "unrecognised",
  );
  // CR LF from a kubectl exec -t style channel.
  assertEquals(
    parsePacketFilter(reachOutput(NAS_FILTER).replace(/\n/g, "\r\n")),
    NAS_FILTER,
  );
});

Deno.test("prefix containment for IPv4 and IPv6", () => {
  assert(admits(["100.64.0.1/32"], "100.64.0.1"));
  assertFalse(admits(["100.64.0.1/32"], "100.64.0.2"));
  assert(admits(["100.64.0.0/10"], "100.127.255.255"));
  assertFalse(admits(["100.64.0.0/10"], "100.128.0.0"));
  assert(admits(["fd7a:115c:a1e0::/48"], "fd7a:115c:a1e0::2"));
  assertFalse(admits(["fd7a:115c:a1e0::/48"], "fd7a:115c:a1e1::2"));
  assert(admits(["::/0"], "fd7a:115c:a1e0::2"));
  assertFalse(admits(["::/0"], "100.64.0.2"));
  assertFalse(admits(["garbage", "1.2.3.4/33"], "1.2.3.4"));
  assertEquals(parsePrefix("1:2:3::4:5:6:7:8"), null);
  assertEquals(parsePrefix("::1")?.addr, 1n);
});

Deno.test("coversTailnet: a /0 star, headscale's split, not one host", () => {
  assert(coversTailnet(["0.0.0.0/0", "::/0"]));
  assert(coversTailnet(HEADSCALE_STAR));
  // headscale v4-only: the CGNAT split alone still covers the range.
  assert(coversTailnet(HEADSCALE_STAR.slice(0, -1)));
  assertFalse(coversTailnet(["100.64.0.0/11"]));
  assertFalse(coversTailnet(["100.64.0.1/32", "fd7a:115c:a1e0::1/128"]));
});

Deno.test("inboundReachability keeps only rules to the node's own addresses", () => {
  const reach = inboundReachability(NAS_FILTER, NAS_IPS, {
    rules: [{
      action: { accept: true },
      principals: [{ nodeIP: "100.64.0.1" }, { userLogin: "admin@" }],
    }, {
      action: { reject: true },
      principals: [{ any: true }],
    }],
  });
  assert(reach.readable);
  assertFalse(reach.anyTailnet);
  assertEquals(reach.rules, [
    {
      sources: ["100.64.0.1/32", "fd7a:115c:a1e0::1/128"],
      ports: [{ first: 0, last: 65535 }],
      protocols: [1, 6, 17, 58],
      anyTailnet: false,
    },
    {
      // The forwarded route's 443 is not this node's.
      sources: ["100.64.0.3/32", "fd7a:115c:a1e0::3/128"],
      ports: [{ first: 8096, last: 8096 }],
      protocols: [1, 6, 17, 58],
      anyTailnet: false,
    },
  ]);
  assertEquals(reach.sshSources, ["100.64.0.1", "user:admin@"]);
});

Deno.test("inboundReachability merges rules with the same sources", () => {
  const rule = (first: number, last: number) => ({
    Dsts: [{ Net: "100.64.0.2/32", Ports: { First: first, Last: last } }],
    IPProto: [6],
    Srcs: ["100.64.0.1/32"],
  });
  const reach = inboundReachability(
    [rule(80, 80), rule(81, 90), rule(22, 22), rule(85, 100)],
    NAS_IPS,
    null,
  );
  assertEquals(reach.rules, [{
    sources: ["100.64.0.1/32"],
    ports: [{ first: 22, last: 22 }, { first: 80, last: 100 }],
    protocols: [6],
    anyTailnet: false,
  }]);
});

Deno.test("inboundReachability flags an allow-all filter and an unreadable one", () => {
  const all = inboundReachability(
    [{
      Dsts: [{ Net: "0.0.0.0/0", Ports: { First: 0, Last: 65535 } }],
      IPProto: [6, 17, 1, 58],
      Srcs: HEADSCALE_STAR,
    }],
    NAS_IPS,
    null,
  );
  assert(all.anyTailnet);
  const none = inboundReachability("no-access", NAS_IPS, null);
  assertFalse(none.readable);
  assertEquals(none.reason, "no-access");
  assertEquals(none.rules, []);
  // No address to match: unknown, not "nothing can reach it".
  const noIps = inboundReachability(NAS_FILTER, [], null);
  assertFalse(noIps.readable);
  assertEquals(noIps.reason, "no-addresses");
  assertFalse(inboundReachability(NAS_FILTER, ["not-an-ip"], null).readable);
});

/**
 * PacketFilter rules as Tailscale's own control server compiled them
 * (tailscale v1.104.2) for a throwaway tailnet with this policy:
 *
 * - "*" to tag:plain tcp:80; tag:client to tag:plain tcp:8000-8010, udp:53
 * - tag:client to 10.99.0.0/24 tcp:443 via tag:router (an exit node)
 * - tag:client to autogroup:internet
 * - tag:client to tag:svc tcp:9100 with a srcPosture condition
 * - tag:client to tag:svc, app capability example.com/cap/tailworm-test
 * - tag:client to svc:web tcp:443, a Service hosted on tag:svc
 */
const TS_IPS = {
  plain: ["100.94.128.86", "fd7a:115c:a1e0::3936:8058"],
  router: ["100.84.205.63", "fd7a:115c:a1e0::3736:cd40"],
  svc: ["100.106.245.61", "fd7a:115c:a1e0::7036:f53e"],
  client: ["100.93.103.17", "fd7a:115c:a1e0::3636:6712"],
};

const TS_PLAIN_FILTER = [{
  Caps: [],
  Dsts: [{
    Net: "100.94.128.86/32",
    Ports: { First: 8000, Last: 8010 },
  }, {
    Net: "fd7a:115c:a1e0::3936:8058/128",
    Ports: { First: 8000, Last: 8010 },
  }],
  IPProto: [6],
  SrcCaps: null,
  Srcs: ["100.93.103.17/32", "fd7a:115c:a1e0::3636:6712/128"],
}, {
  Caps: [],
  Dsts: [
    { Net: "100.94.128.86/32", Ports: { First: 80, Last: 80 } },
    {
      Net: "fd7a:115c:a1e0::3936:8058/128",
      Ports: { First: 80, Last: 80 },
    },
  ],
  IPProto: [6],
  SrcCaps: null,
  Srcs: [
    "10.99.0.0/24",
    "100.115.94.0/23",
    "100.115.96.0/19",
    "100.115.128.0/17",
    "100.116.0.0/14",
    "100.120.0.0/13",
    "100.64.0.0/11",
    "100.96.0.0/12",
    "100.112.0.0/15",
    "100.114.0.0/16",
    "100.115.0.0/18",
    "100.115.64.0/20",
    "100.115.80.0/21",
    "100.115.88.0/22",
    "fd7a:115c:a1e0::/48",
  ],
}, {
  Caps: [],
  Dsts: [
    { Net: "100.94.128.86/32", Ports: { First: 53, Last: 53 } },
    {
      Net: "fd7a:115c:a1e0::3936:8058/128",
      Ports: { First: 53, Last: 53 },
    },
  ],
  IPProto: [17],
  SrcCaps: null,
  Srcs: ["100.93.103.17/32", "fd7a:115c:a1e0::3636:6712/128"],
}];

/**
 * The exit node's filter also carries rules to other nodes and the Service,
 * the via route and autogroup:internet. 100.120.153.123 and
 * fd7a:115c:a1e0::8336:997e are a Service host deleted minutes before, which
 * control still sent.
 */
const TS_ROUTER_FILTER = [{
  Caps: [],
  Dsts: [
    { Net: "100.75.211.236/32", Ports: { First: 9100, Last: 9100 } },
    { Net: "100.106.245.61/32", Ports: { First: 9100, Last: 9100 } },
    { Net: "100.120.153.123/32", Ports: { First: 9100, Last: 9100 } },
    {
      Net: "fd7a:115c:a1e0::7036:f53e/128",
      Ports: { First: 9100, Last: 9100 },
    },
    {
      Net: "fd7a:115c:a1e0::8136:d3ed/128",
      Ports: { First: 9100, Last: 9100 },
    },
    {
      Net: "fd7a:115c:a1e0::8336:997e/128",
      Ports: { First: 9100, Last: 9100 },
    },
    { Net: "100.94.128.86/32", Ports: { First: 8000, Last: 8010 } },
    {
      Net: "fd7a:115c:a1e0::3936:8058/128",
      Ports: { First: 8000, Last: 8010 },
    },
    { Net: "100.75.211.236/32", Ports: { First: 443, Last: 443 } },
    {
      Net: "fd7a:115c:a1e0::8136:d3ed/128",
      Ports: { First: 443, Last: 443 },
    },
  ],
  IPProto: [6],
  SrcCaps: null,
  Srcs: ["100.93.103.17/32", "fd7a:115c:a1e0::3636:6712/128"],
}, {
  Caps: [],
  Dsts: [
    { Net: "100.94.128.86/32", Ports: { First: 80, Last: 80 } },
    {
      Net: "fd7a:115c:a1e0::3936:8058/128",
      Ports: { First: 80, Last: 80 },
    },
  ],
  IPProto: [6],
  SrcCaps: null,
  Srcs: [
    "10.99.0.0/24",
    "100.115.94.0/23",
    "100.115.96.0/19",
    "100.115.128.0/17",
    "100.116.0.0/14",
    "100.120.0.0/13",
    "100.64.0.0/11",
    "100.96.0.0/12",
    "100.112.0.0/15",
    "100.114.0.0/16",
    "100.115.0.0/18",
    "100.115.64.0/20",
    "100.115.80.0/21",
    "100.115.88.0/22",
    "fd7a:115c:a1e0::/48",
  ],
}, {
  Caps: [],
  Dsts: [
    { Net: "100.94.128.86/32", Ports: { First: 53, Last: 53 } },
    {
      Net: "fd7a:115c:a1e0::3936:8058/128",
      Ports: { First: 53, Last: 53 },
    },
  ],
  IPProto: [17],
  SrcCaps: null,
  Srcs: ["100.93.103.17/32", "fd7a:115c:a1e0::3636:6712/128"],
}, {
  Caps: [],
  Dsts: [{ Net: "10.99.0.0/24", Ports: { First: 443, Last: 443 } }],
  IPProto: [6],
  SrcCaps: null,
  Srcs: ["100.93.103.17/32", "fd7a:115c:a1e0::3636:6712/128"],
}, {
  Caps: [],
  Dsts: [
    { Net: "0.0.0.0/5", Ports: { First: 0, Last: 65535 } },
    { Net: "8.0.0.0/7", Ports: { First: 0, Last: 65535 } },
    { Net: "11.0.0.0/8", Ports: { First: 0, Last: 65535 } },
    { Net: "12.0.0.0/6", Ports: { First: 0, Last: 65535 } },
    { Net: "16.0.0.0/4", Ports: { First: 0, Last: 65535 } },
    { Net: "32.0.0.0/3", Ports: { First: 0, Last: 65535 } },
    { Net: "64.0.0.0/3", Ports: { First: 0, Last: 65535 } },
    { Net: "96.0.0.0/6", Ports: { First: 0, Last: 65535 } },
    { Net: "100.0.0.0/10", Ports: { First: 0, Last: 65535 } },
    { Net: "100.128.0.0/9", Ports: { First: 0, Last: 65535 } },
    { Net: "101.0.0.0/8", Ports: { First: 0, Last: 65535 } },
    { Net: "102.0.0.0/7", Ports: { First: 0, Last: 65535 } },
    { Net: "104.0.0.0/5", Ports: { First: 0, Last: 65535 } },
    { Net: "112.0.0.0/4", Ports: { First: 0, Last: 65535 } },
    { Net: "128.0.0.0/3", Ports: { First: 0, Last: 65535 } },
    { Net: "160.0.0.0/5", Ports: { First: 0, Last: 65535 } },
    { Net: "168.0.0.0/8", Ports: { First: 0, Last: 65535 } },
    { Net: "169.0.0.0/9", Ports: { First: 0, Last: 65535 } },
    { Net: "169.128.0.0/10", Ports: { First: 0, Last: 65535 } },
    { Net: "169.192.0.0/11", Ports: { First: 0, Last: 65535 } },
    { Net: "169.224.0.0/12", Ports: { First: 0, Last: 65535 } },
    { Net: "169.240.0.0/13", Ports: { First: 0, Last: 65535 } },
    { Net: "169.248.0.0/14", Ports: { First: 0, Last: 65535 } },
    { Net: "169.252.0.0/15", Ports: { First: 0, Last: 65535 } },
    { Net: "169.255.0.0/16", Ports: { First: 0, Last: 65535 } },
    { Net: "170.0.0.0/7", Ports: { First: 0, Last: 65535 } },
    { Net: "172.0.0.0/12", Ports: { First: 0, Last: 65535 } },
    { Net: "172.32.0.0/11", Ports: { First: 0, Last: 65535 } },
    { Net: "172.64.0.0/10", Ports: { First: 0, Last: 65535 } },
    { Net: "172.128.0.0/9", Ports: { First: 0, Last: 65535 } },
    { Net: "173.0.0.0/8", Ports: { First: 0, Last: 65535 } },
    { Net: "174.0.0.0/7", Ports: { First: 0, Last: 65535 } },
    { Net: "176.0.0.0/4", Ports: { First: 0, Last: 65535 } },
    { Net: "192.0.0.0/9", Ports: { First: 0, Last: 65535 } },
    { Net: "192.128.0.0/11", Ports: { First: 0, Last: 65535 } },
    { Net: "192.160.0.0/13", Ports: { First: 0, Last: 65535 } },
    { Net: "192.169.0.0/16", Ports: { First: 0, Last: 65535 } },
    { Net: "192.170.0.0/15", Ports: { First: 0, Last: 65535 } },
    { Net: "192.172.0.0/14", Ports: { First: 0, Last: 65535 } },
    { Net: "192.176.0.0/12", Ports: { First: 0, Last: 65535 } },
    { Net: "192.192.0.0/10", Ports: { First: 0, Last: 65535 } },
    { Net: "193.0.0.0/8", Ports: { First: 0, Last: 65535 } },
    { Net: "194.0.0.0/7", Ports: { First: 0, Last: 65535 } },
    { Net: "196.0.0.0/6", Ports: { First: 0, Last: 65535 } },
    { Net: "200.0.0.0/5", Ports: { First: 0, Last: 65535 } },
    { Net: "208.0.0.0/4", Ports: { First: 0, Last: 65535 } },
    { Net: "224.0.0.0/3", Ports: { First: 0, Last: 65535 } },
    { Net: "2000::/3", Ports: { First: 0, Last: 65535 } },
  ],
  IPProto: [6, 17, 1, 58],
  SrcCaps: null,
  Srcs: ["100.93.103.17/32", "fd7a:115c:a1e0::3636:6712/128"],
}];

const TS_SVC_FILTER = [{
  Caps: [],
  Dsts: [
    { Net: "100.75.211.236/32", Ports: { First: 9100, Last: 9100 } },
    { Net: "100.106.245.61/32", Ports: { First: 9100, Last: 9100 } },
    {
      Net: "fd7a:115c:a1e0::7036:f53e/128",
      Ports: { First: 9100, Last: 9100 },
    },
    {
      Net: "fd7a:115c:a1e0::8136:d3ed/128",
      Ports: { First: 9100, Last: 9100 },
    },
    { Net: "100.75.211.236/32", Ports: { First: 443, Last: 443 } },
    {
      Net: "fd7a:115c:a1e0::8136:d3ed/128",
      Ports: { First: 443, Last: 443 },
    },
  ],
  IPProto: [6],
  SrcCaps: null,
  Srcs: ["100.93.103.17/32", "fd7a:115c:a1e0::3636:6712/128"],
}, {
  Caps: [{
    Cap: "example.com/cap/tailworm-test",
    Dst: "100.106.245.61/32",
    Values: [{ x: 1 }],
  }, {
    Cap: "example.com/cap/tailworm-test",
    Dst: "fd7a:115c:a1e0::7036:f53e/128",
    Values: [{ x: 1 }],
  }, {
    Cap: "example.com/cap/tailworm-test",
    Dst: "100.75.211.236/32",
    Values: [{ x: 1 }],
  }, {
    Cap: "example.com/cap/tailworm-test",
    Dst: "fd7a:115c:a1e0::8136:d3ed/128",
    Values: [{ x: 1 }],
  }],
  Dsts: [],
  IPProto: [6, 17, 1, 58],
  SrcCaps: null,
  Srcs: ["100.93.103.17/32", "fd7a:115c:a1e0::3636:6712/128"],
}];

Deno.test("Tailscale control: a star source arrives as the CGNAT split plus routes", () => {
  const star = (TS_PLAIN_FILTER as { Srcs: string[] }[])
    .find((r) => r.Srcs.includes("10.99.0.0/24"))!.Srcs;
  assertFalse(star.includes("0.0.0.0/0"));
  assert(coversTailnet(star));
  for (const filter of [TS_PLAIN_FILTER, TS_ROUTER_FILTER, TS_SVC_FILTER]) {
    assertEquals(parsePacketFilter(reachOutput(filter)), filter);
  }
});

Deno.test("Tailscale control: a plain node keeps its star, range and UDP rules", () => {
  const reach = inboundReachability(TS_PLAIN_FILTER, TS_IPS.plain, null);
  assert(reach.readable);
  assert(reach.anyTailnet);
  const client = [
    `${TS_IPS.client[0]}/32`,
    `${TS_IPS.client[1]}/128`,
  ];
  assertEquals(
    reach.rules.map((r) => ({
      star: r.anyTailnet,
      sources: r.anyTailnet ? [] : r.sources,
      ports: r.ports,
      protocols: r.protocols,
    })),
    [
      {
        star: false,
        sources: client,
        ports: [{ first: 8000, last: 8010 }],
        protocols: [6],
      },
      {
        star: true,
        sources: [],
        ports: [{ first: 80, last: 80 }],
        protocols: [6],
      },
      {
        star: false,
        sources: client,
        ports: [{ first: 53, last: 53 }],
        protocols: [17],
      },
    ],
  );
});

Deno.test("Tailscale control: an exit node is not reachable through what it forwards", () => {
  // Rules to other nodes, the Service, the via route and autogroup:internet
  // (48 public prefixes, none of them the tailnet's) all miss its addresses.
  const reach = inboundReachability(TS_ROUTER_FILTER, TS_IPS.router, null);
  assert(reach.readable);
  assertEquals(reach.rules, []);
  assertFalse(reach.anyTailnet);
});

Deno.test("Tailscale control: a Service host keeps only rules to its own addresses", () => {
  // The Service's address shares the rules with the node's own; the app
  // capability grant carries no destinations. Only the posture rule's port
  // on the node's own addresses is kept.
  const reach = inboundReachability(TS_SVC_FILTER, TS_IPS.svc, null);
  assertEquals(reach.rules, [{
    sources: [`${TS_IPS.client[0]}/32`, `${TS_IPS.client[1]}/128`],
    ports: [{ first: 9100, last: 9100 }],
    protocols: [6],
    anyTailnet: false,
  }]);
});

/**
 * A second policy on the same throwaway tailnet, as Tailscale's control server
 * compiled it for tag:plain: legacy acls (group:eng to :22,2222, autogroup:tagged
 * to :9000, a hosts alias to :7000, proto icmp and proto sctp:5000), grants
 * from an ipset with a removed range (:6000) and from autogroup:admin (:6100),
 * and SSH rules: accept as root for tag:client, check as nonroot for group:eng.
 * usera and userb are untagged devices of group:eng's one user.
 */
const TS_ACL_IPS = {
  plain: ["100.101.236.51", "fd7a:115c:a1e0::5436:ec35"],
  client: ["100.77.101.10", "fd7a:115c:a1e0::2236:650c"],
  usera: ["100.79.251.108", "fd7a:115c:a1e0::b36:fb6d"],
  userb: ["100.114.70.43", "fd7a:115c:a1e0::a536:462c"],
};

const TS_ACL_PLAIN_FILTER = [{
  Caps: [],
  Dsts: [{ Net: "100.101.236.51/32", Ports: { First: 8000, Last: 8010 } }, {
    Net: "fd7a:115c:a1e0::5436:ec35/128",
    Ports: { First: 8000, Last: 8010 },
  }],
  IPProto: [6],
  SrcCaps: null,
  Srcs: ["100.77.101.10/32", "fd7a:115c:a1e0::2236:650c/128"],
}, {
  Caps: [],
  Dsts: [{ Net: "100.101.236.51/32", Ports: { First: 80, Last: 80 } }, {
    Net: "fd7a:115c:a1e0::5436:ec35/128",
    Ports: { First: 80, Last: 80 },
  }],
  IPProto: [6],
  SrcCaps: null,
  Srcs: [
    "10.99.0.0/24",
    "100.115.94.0/23",
    "100.115.96.0/19",
    "100.115.128.0/17",
    "100.116.0.0/14",
    "100.120.0.0/13",
    "100.64.0.0/11",
    "100.96.0.0/12",
    "100.112.0.0/15",
    "100.114.0.0/16",
    "100.115.0.0/18",
    "100.115.64.0/20",
    "100.115.80.0/21",
    "100.115.88.0/22",
    "fd7a:115c:a1e0::/48",
  ],
}, {
  Caps: [],
  Dsts: [{ Net: "100.101.236.51/32", Ports: { First: 53, Last: 53 } }, {
    Net: "fd7a:115c:a1e0::5436:ec35/128",
    Ports: { First: 53, Last: 53 },
  }],
  IPProto: [17],
  SrcCaps: null,
  Srcs: ["100.77.101.10/32", "fd7a:115c:a1e0::2236:650c/128"],
}, {
  Caps: [],
  Dsts: [{ Net: "100.101.236.51/32", Ports: { First: 6000, Last: 6000 } }, {
    Net: "fd7a:115c:a1e0::5436:ec35/128",
    Ports: { First: 6000, Last: 6000 },
  }],
  IPProto: [6],
  SrcCaps: null,
  Srcs: ["100.64.0.0/12", "100.96.0.0/11"],
}, {
  Caps: [],
  Dsts: [{ Net: "100.101.236.51/32", Ports: { First: 6100, Last: 6100 } }, {
    Net: "fd7a:115c:a1e0::5436:ec35/128",
    Ports: { First: 6100, Last: 6100 },
  }],
  IPProto: [6],
  SrcCaps: null,
  Srcs: [
    "100.114.70.43/32",
    "100.79.251.108/32",
    "fd7a:115c:a1e0::a536:462c/128",
    "fd7a:115c:a1e0::b36:fb6d/128",
  ],
}, {
  Caps: [],
  Dsts: [
    { Net: "100.101.236.51/32", Ports: { First: 22, Last: 22 } },
    { Net: "100.101.236.51/32", Ports: { First: 2222, Last: 2222 } },
    { Net: "fd7a:115c:a1e0::5436:ec35/128", Ports: { First: 22, Last: 22 } },
    {
      Net: "fd7a:115c:a1e0::5436:ec35/128",
      Ports: { First: 2222, Last: 2222 },
    },
  ],
  IPProto: [6, 17, 1, 58],
  SrcCaps: null,
  Srcs: [
    "100.114.70.43/32",
    "100.79.251.108/32",
    "fd7a:115c:a1e0::a536:462c/128",
    "fd7a:115c:a1e0::b36:fb6d/128",
  ],
}, {
  Caps: [],
  Dsts: [{ Net: "100.101.236.51/32", Ports: { First: 9000, Last: 9000 } }, {
    Net: "fd7a:115c:a1e0::5436:ec35/128",
    Ports: { First: 9000, Last: 9000 },
  }],
  IPProto: [6, 17, 1, 58],
  SrcCaps: null,
  Srcs: [
    "100.101.236.51/32",
    "100.121.177.17/32",
    "100.70.156.94/32",
    "100.75.211.236/32",
    "100.77.101.10/32",
    "fd7a:115c:a1e0::2236:650c/128",
    "fd7a:115c:a1e0::5436:ec35/128",
    "fd7a:115c:a1e0::8136:d3ed/128",
    "fd7a:115c:a1e0::dd36:9c5f/128",
    "fd7a:115c:a1e0::e036:b112/128",
  ],
}, {
  Caps: [],
  Dsts: [{ Net: "100.101.236.51/32", Ports: { First: 7000, Last: 7000 } }, {
    Net: "fd7a:115c:a1e0::5436:ec35/128",
    Ports: { First: 7000, Last: 7000 },
  }],
  IPProto: [6, 17, 1, 58],
  SrcCaps: null,
  Srcs: ["100.64.0.0/12"],
}, {
  Caps: [],
  Dsts: [{ Net: "100.101.236.51/32", Ports: { First: 0, Last: 65535 } }, {
    Net: "fd7a:115c:a1e0::5436:ec35/128",
    Ports: { First: 0, Last: 65535 },
  }],
  IPProto: [1],
  SrcCaps: null,
  Srcs: ["100.77.101.10/32", "fd7a:115c:a1e0::2236:650c/128"],
}, {
  Caps: [],
  Dsts: [{ Net: "100.101.236.51/32", Ports: { First: 5000, Last: 5000 } }, {
    Net: "fd7a:115c:a1e0::5436:ec35/128",
    Ports: { First: 5000, Last: 5000 },
  }],
  IPProto: [132],
  SrcCaps: null,
  Srcs: ["100.77.101.10/32", "fd7a:115c:a1e0::2236:650c/128"],
}];

const TS_ACL_PLAIN_SSH = {
  "rules": [{
    "action": {
      "holdAndDelegate":
        "https://unused/machine/ssh/action/$SRC_NODE_ID/to/$DST_NODE_ID?local_user=$LOCAL_USER",
    },
    "principals": [
      { "nodeIP": "100.114.70.43" },
      { "nodeIP": "100.79.251.108" },
      { "nodeIP": "fd7a:115c:a1e0::a536:462c" },
      { "nodeIP": "fd7a:115c:a1e0::b36:fb6d" },
    ],
    "sshUsers": { "0": "", "*": "=", "root": "" },
  }, {
    "action": {
      "accept": true,
      "allowAgentForwarding": true,
      "allowLocalPortForwarding": true,
      "allowRemotePortForwarding": true,
    },
    "principals": [{ "nodeIP": "100.77.101.10" }, {
      "nodeIP": "fd7a:115c:a1e0::2236:650c",
    }],
    "sshUsers": { "0": "", "root": "root" },
  }],
};

Deno.test("Tailscale control: acls, groups, autogroups and ipsets read as their sources", () => {
  const reach = inboundReachability(
    TS_ACL_PLAIN_FILTER,
    TS_ACL_IPS.plain,
    TS_ACL_PLAIN_SSH,
  );
  const host = (ips: string[]) => [`${ips[0]}/32`, `${ips[1]}/128`];
  const client = host(TS_ACL_IPS.client);
  const users = [...host(TS_ACL_IPS.userb), ...host(TS_ACL_IPS.usera)].sort();
  const one = (first: number, last = first) => [{ first, last }];
  assertEquals(
    reach.rules.map((r) => ({
      // The star and autogroup:tagged rules are checked by count below.
      sources: r.anyTailnet || r.sources.length > 4
        ? r.sources.length
        : r.sources,
      ports: r.ports,
      protocols: r.protocols,
      anyTailnet: r.anyTailnet,
    })),
    [
      {
        sources: client,
        ports: one(8000, 8010),
        protocols: [6],
        anyTailnet: false,
      },
      { sources: 15, ports: one(80), protocols: [6], anyTailnet: true },
      { sources: client, ports: one(53), protocols: [17], anyTailnet: false },
      // ipset:lab, 100.64.0.0/10 less 100.80.0.0/12: not the whole tailnet.
      {
        sources: ["100.64.0.0/12", "100.96.0.0/11"],
        ports: one(6000),
        protocols: [6],
        anyTailnet: false,
      },
      // autogroup:admin and group:eng: the one user's two devices.
      { sources: users, ports: one(6100), protocols: [6], anyTailnet: false },
      {
        sources: users,
        ports: [...one(22), ...one(2222)],
        protocols: [1, 6, 17, 58],
        anyTailnet: false,
      },
      // autogroup:tagged: the four tagged nodes and the tagged Service.
      {
        sources: 10,
        ports: one(9000),
        protocols: [1, 6, 17, 58],
        anyTailnet: false,
      },
      // The hosts alias.
      {
        sources: ["100.64.0.0/12"],
        ports: one(7000),
        protocols: [1, 6, 17, 58],
        anyTailnet: false,
      },
      {
        sources: client,
        ports: one(0, 65535),
        protocols: [1],
        anyTailnet: false,
      },
      {
        sources: client,
        ports: one(5000),
        protocols: [132],
        anyTailnet: false,
      },
    ],
  );
  // Accept as root for tag:client, check as nonroot for group:eng.
  assertEquals(
    reach.sshSources.sort(),
    [...TS_ACL_IPS.client, ...TS_ACL_IPS.userb, ...TS_ACL_IPS.usera].sort(),
  );
  const ssh = summarizeSshPolicy(TS_ACL_PLAIN_SSH);
  assertEquals(
    [
      ssh.acceptRules,
      ssh.checkRules,
      ssh.sources,
      ssh.rootAllowed,
      ssh.anyUser,
    ],
    [1, 1, 3, true, true],
  );
});

Deno.test("scanTarget reads the packet filter only when asked", async () => {
  const text = probe({
    status: {
      BackendState: "Running",
      Self: { KeyExpiry: "2027-04-01T00:00:00Z", TailscaleIPs: NAS_IPS },
    },
  });
  const plain = fakeRunner([text]);
  const { status: without } = await scanTarget(plain.run, "h", {
    inContainer: false,
  });
  assertEquals(plain.calls.length, 1);
  assertEquals(without.tailscale.reachability, undefined);

  const asked = fakeRunner([text, reachOutput(NAS_FILTER)]);
  const { status } = await scanTarget(asked.run, "h", {
    inContainer: false,
    reachability: true,
  });
  assertEquals(asked.calls.length, 2);
  assertEquals(asked.calls[1].command, REACH_SCRIPT);
  assertEquals(status.tailscale.reachability?.selfIps, NAS_IPS);
  assertEquals(status.tailscale.reachability?.rules.length, 2);
});

Deno.test("REACH_SCRIPT prints only the PacketFilter key of the netmap", async () => {
  // tailscale debug netmap's layout: tab-indented top-level keys.
  const netmap = [
    "{",
    '\t"NodeKey": "nodekey:secret",',
    `\t"PacketFilter": ${
      JSON.stringify(NAS_FILTER, null, "\t").replace(/\n/g, "\n\t")
    },`,
    '\t"PacketFilterRules": [],',
    '\t"Peers": [{"Name": "peer"}]',
    "}",
  ].join("\n");
  const dir = await Deno.makeTempDir();
  try {
    await Deno.writeTextFile(
      `${dir}/tailscale`,
      `#!/bin/sh\n[ "$1 $2" = "debug netmap" ] && cat <<'NM'\n${netmap}\nNM\n`,
    );
    await Deno.chmod(`${dir}/tailscale`, 0o755);
    const out = await new Deno.Command("sh", {
      args: ["-c", REACH_SCRIPT],
      env: { PATH: `${dir}:/usr/bin:/bin` },
    }).output();
    const stdout = new TextDecoder().decode(out.stdout);
    assertEquals(parsePacketFilter(stdout), NAS_FILTER);
    assertFalse(stdout.includes("nodekey"));
    assertFalse(stdout.includes("PacketFilterRules"));
    assertFalse(stdout.includes("peer"));
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("inboundReachability keeps capability-only sources (#3923)", () => {
  const reach = inboundReachability(
    [{
      Dsts: [{ Net: "100.64.0.2/32", Ports: { First: 443, Last: 443 } }],
      IPProto: [6],
      Srcs: [],
      SrcCaps: ["example.com/cap/ops"],
    }],
    NAS_IPS,
    null,
  );
  assert(reach.readable);
  assertEquals(reach.rules, [{
    sources: ["cap:example.com/cap/ops"],
    ports: [{ first: 443, last: 443 }],
    protocols: [6],
    anyTailnet: false,
  }]);
});

Deno.test("inboundReachability maps protocol names and keeps unknown ones (#3923)", () => {
  const rule = (IPProto: unknown[]) => ({
    Dsts: [{ Net: "100.64.0.2/32", Ports: { First: 0, Last: 65535 } }],
    IPProto,
    Srcs: ["100.64.0.1/32"],
  });
  const reach = inboundReachability(
    [rule(["icmp", "ipv6-icmp"]), rule(["TCP", 17]), rule(["warp"])],
    NAS_IPS,
    null,
  );
  assertEquals(reach.rules.map((r) => r.protocols), [[1, 58], [6, 17], [
    "warp",
  ]]);
});

Deno.test("coversTailnet counts one block written two ways once (#3923)", () => {
  // 100.64.0.0/11 twice (once with host bits set) plus /12: not the range.
  assertFalse(
    coversTailnet(["100.64.0.0/11", "100.64.0.1/11", "100.96.0.0/12"]),
  );
  assert(coversTailnet(["100.64.0.0/11", "100.96.0.0/11"]));
});

Deno.test("scanTarget: a failed packet filter read leaves the scan intact (#3923)", async () => {
  const text = probe({
    status: {
      BackendState: "Running",
      Self: { KeyExpiry: "2027-04-01T00:00:00Z", TailscaleIPs: NAS_IPS },
    },
  });
  let n = 0;
  const run = (command: string) => {
    n++;
    if (command === REACH_SCRIPT) {
      return Promise.reject(new Error("connection reset"));
    }
    return Promise.resolve({ stdout: text, stderr: "", exitCode: 0 });
  };
  const { status } = await scanTarget(run, "h", {
    inContainer: false,
    reachability: true,
  });
  assertEquals(n, 2);
  assertFalse(status.error !== null);
  assertEquals(status.tailscale.reachability?.readable, false);
  assertEquals(status.tailscale.reachability?.reason, "read-failed");
});

// --- Log and status names (swamp-club #4383) --------------------------------

for (const method of ["scan", "scanFleet", "mitigate"] as const) {
  Deno.test(`${method}: each target's log is <target>-log, apart from its status (#4383)`, async () => {
    // scan throws when the host gives no output, so it gets a probe to read;
    // the fleet methods write an error status for an unreachable host.
    const { resources, names } = await runHosts(
      method,
      "192.0.2.10,192.0.2.11",
      { sshUser: "ops", sshKey: "/keys/id", targetHost: "192.0.2.10" },
      method === "scan" ? probe({}) : undefined,
    );
    assertEquals(names.clashes, []);
    const targets = method === "scan"
      ? ["192.0.2.10"]
      : ["192.0.2.10", "192.0.2.11"];
    for (const target of targets) {
      assert(resources[target], `no status for ${target}`);
      assertEquals(names.kinds.get(target), "resource");
      assertEquals(names.kinds.get(`${target}-log`), "file");
    }
  });
}

Deno.test("grade and gradeFleet: each target's log is <target>-log, apart from its status (#4383)", async () => {
  const single = await runMethod("grade", { target: "ci-vm-1", output: "" });
  assertEquals(single.names.clashes, []);
  assert(single.resources["status/ci-vm-1"]);
  assertEquals(single.names.kinds.get("ci-vm-1-log"), "file");

  const fleet = await runMethod("gradeFleet", {
    outputs: [
      { target: "ci-vm-1", output: "" },
      { target: "ci-vm-2", output: "" },
    ],
  });
  assertEquals(fleet.names.clashes, []);
  for (const target of ["ci-vm-1", "ci-vm-2"]) {
    assert(fleet.resources[`status/${target}`]);
    assertEquals(fleet.names.kinds.get(`${target}-log`), "file");
  }
});

Deno.test("a log an earlier version left under the status name is deleted, and the status written (#4383)", async () => {
  for (const method of ["scan", "scanFleet", "mitigate"] as const) {
    const stored: Record<string, StoredVersion[]> = {
      "192.0.2.10": [{ ...OLD_LOG }],
      // swamp before #3700 let the status follow the log under one name.
      "192.0.2.11": [
        { ...OLD_LOG },
        { version: 2, tags: { type: "resource", specName: "status" } },
      ],
    };
    const { resources, names } = await runHosts(
      method,
      "192.0.2.10,192.0.2.11",
      { sshUser: "ops", sshKey: "/keys/id", targetHost: "192.0.2.10" },
      method === "scan" ? probe({}) : undefined,
      stored,
    );
    assertEquals(names.clashes, [], method);
    assert(resources["192.0.2.10"], `${method}: no status for 192.0.2.10`);
    const expected = method === "scan"
      ? ["192.0.2.10@1"]
      : ["192.0.2.10@1", "192.0.2.11@1"];
    assertEquals(names.deleted.sort(), expected, method);
  }
});

for (const method of ["scanFleet", "mitigate"] as const) {
  Deno.test(`${method} refuses a host whose log would share another host's status name`, async () => {
    await assertRejects(
      () =>
        runHosts(method, "web,web-log", {
          sshUser: "ops",
          sshKey: "/keys/id",
          targetHost: "192.0.2.10",
        }),
      Error,
      "web's log and web-log's status would both be stored as web-log",
    );
  });
}

Deno.test("gradeFleet refuses a target whose log would share another target's status name", () => {
  const parsed = model.methods.gradeFleet.arguments.safeParse({
    outputs: [
      { target: "web", output: "x" },
      { target: "web-log", output: "y" },
    ],
  });
  assertFalse(parsed.success);
  assertEquals(parsed.error.issues[0].path, ["outputs", 0, "target"]);
  assertStringIncludes(
    parsed.error.issues[0].message,
    "web's log and web-log's status would both be stored as web-log",
  );
});

Deno.test("grade deletes a log an earlier version left under the target's name (#4383)", async () => {
  const { resources, names, logTags } = await runMethod(
    "grade",
    { target: "ci-vm-1", output: "" },
    { "ci-vm-1": [{ ...OLD_LOG }] },
  );
  assertEquals(names.clashes, []);
  assert(resources["status/ci-vm-1"]);
  assertEquals(names.deleted, ["ci-vm-1@1"]);
  // The new log is tagged with its target, so it is never taken for an old one.
  assertEquals(logTags["ci-vm-1-log"], { logFor: "ci-vm-1" });
});

Deno.test("another target's current log under a status name is never deleted (#4383)", async () => {
  // web's log from an earlier run of this version, then a host named web-log.
  const current: StoredVersion = {
    version: 1,
    tags: { type: "file", specName: "log", logFor: "web" },
  };
  const stored: Record<string, StoredVersion[]> = { "web-log": [current] };
  await assertRejects(
    () =>
      runHosts(
        "scan",
        "",
        { sshUser: "ops", sshKey: "/keys/id", targetHost: "web-log" },
        probe({}),
        stored,
      ),
    Error,
    "Duplicate data instance name 'web-log'",
  );
  assertEquals(stored["web-log"], [current]);
});

// --- Per-finding fixes: finding 11 and TS_SSH_DISABLE_FORWARDING ----------

function capsServe(handlers: Record<string, unknown>, https = true) {
  return {
    TCP: { "443": https ? { HTTPS: true } : { HTTP: true } },
    Web: { "ts-01.example.ts.net:443": { Handlers: handlers } },
  };
}

Deno.test("finding 11: HTTPS proxy mounts with different app capabilities", () => {
  const differ = capsServe({
    "/": {
      Proxy: "http://127.0.0.1:3000",
      AcceptAppCaps: ["example.com/cap/a"],
    },
    "/b": {
      Proxy: "http://127.0.0.1:3001",
      AcceptAppCaps: ["example.com/cap/b"],
    },
  });
  assertEquals(serveCapabilityMounts(differ), [{
    site: "ts-01.example.ts.net:443",
    service: null,
    mounts: ["/", "/b"],
  }]);
  // A mount that forwards none can receive the other mount's header.
  const oneWithout = capsServe({
    "/": {
      Proxy: "http://127.0.0.1:3000",
      AcceptAppCaps: ["example.com/cap/a"],
    },
    "/b": { Proxy: "http://127.0.0.1:3001" },
  });
  assertEquals(serveCapabilityMounts(oneWithout).length, 1);
  // Not affected: the same caps, a single proxy, no caps at all, an HTTP
  // port, or other handlers that never send the header.
  const same = capsServe({
    "/": { Proxy: "http://127.0.0.1:3000", AcceptAppCaps: ["x/a", "x/b"] },
    "/b": { Proxy: "http://127.0.0.1:3001", AcceptAppCaps: ["x/b", "x/a"] },
  });
  const single = capsServe({
    "/": { Proxy: "http://127.0.0.1:3000", AcceptAppCaps: ["x/a"] },
    "/files": { Path: "/srv/files" },
    "/hi": { Text: "hi" },
  });
  const none = capsServe({
    "/": { Proxy: "http://127.0.0.1:3000" },
    "/b": { Proxy: "http://127.0.0.1:3001" },
  });
  const http = capsServe({
    "/": { Proxy: "http://127.0.0.1:3000", AcceptAppCaps: ["x/a"] },
    "/b": { Proxy: "http://127.0.0.1:3001" },
  }, false);
  for (const serve of [same, single, none, http]) {
    assertEquals(serveCapabilityMounts(serve), []);
  }
  // Services and foreground sessions are covered too.
  const svc = { Services: { "svc:web": differ } };
  assertEquals(serveCapabilityMounts(svc)[0].service, "svc:web");
  const fg = { Foreground: { "abc": differ } };
  assertEquals(serveCapabilityMounts(fg).length, 1);
});

Deno.test("finding 11 is graded below 1.104.4 and cleared at it", () => {
  const serve = capsServe({
    "/": { Proxy: "http://127.0.0.1:3000", AcceptAppCaps: ["x/a"] },
    "/b": { Proxy: "http://127.0.0.1:3001" },
  });
  const old = scan(probe({ serve })).status;
  assertEquals(ids(old), ["serve-http2-capabilities"]);
  assertEquals(old.exposures[0].severity, "medium");
  assertEquals(old.exposures[0].findings, ["11"]);
  assertStringIncludes(
    old.recommendations.join(" "),
    "do not authorize on Tailscale-App-Capabilities",
  );
  const fixed = scan(
    probe({ serve }).replace("TSVERSION|1.104.2", "TSVERSION|1.104.4"),
  ).status;
  assertEquals(ids(fixed), []);
});

Deno.test("goBoolTrue matches Go's strconv.ParseBool", () => {
  for (const v of ["1", "t", "T", "TRUE", "true", "True"]) {
    assert(goBoolTrue(v));
  }
  for (const v of ["yes", "on", "0", "false", "", "2"]) {
    assertFalse(goBoolTrue(v));
  }
  assertFalse(goBoolTrue(undefined));
});

const SSH_ON = { prefs: { RunSSH: true } };

Deno.test("TS_SSH_DISABLE_FORWARDING in the running daemon blocks findings 1-3", () => {
  const s = scan(probe({
    ...SSH_ON,
    lines: ["TSENVREAD|1", "TSENV|process|TS_SSH_DISABLE_FORWARDING=1"],
  })).status;
  assertEquals(s.tailscale.sshForwardingKnob, "running");
  const e = s.exposures.find((e) => e.id === "ssh-forwarding")!;
  assertEquals(e.findings, ["5"]);
  assertEquals(e.severity, "medium");
  assertStringIncludes(e.detail, "refuses all SSH forwarding");
  assertFalse(
    s.recommendations.join(" ").includes("set TS_SSH_DISABLE_FORWARDING=1"),
  );
});

Deno.test("TS_SSH_DISABLE_FORWARDING configured but not running waits on a restart", () => {
  const s = scan(probe({
    ...SSH_ON,
    lines: ["TSENVREAD|1", "TSENV|systemd|TS_SSH_DISABLE_FORWARDING=1"],
  })).status;
  assertEquals(s.tailscale.sshForwardingKnob, "pending-restart");
  const e = s.exposures.find((e) => e.id === "ssh-forwarding")!;
  assertEquals(e.findings, ["1", "2", "3", "5"]);
  assertStringIncludes(e.detail, "restart tailscaled");
  assertStringIncludes(
    s.recommendations.join(" "),
    "the running tailscaled started without it",
  );
});

Deno.test("TS_SSH_DISABLE_FORWARDING without the daemon's environment is unconfirmed", () => {
  const s = scan(probe({
    ...SSH_ON,
    lines: ["TSENV|file|TS_SSH_DISABLE_FORWARDING=true"],
  })).status;
  assertEquals(s.tailscale.sshForwardingKnob, "unconfirmed");
  // Not proven in the running daemon: unknown fails closed.
  const e = s.exposures.find((e) => e.id === "ssh-forwarding")!;
  assertEquals(e.findings, ["1", "2", "3", "5"]);
  assertEquals(e.severity, "high");
  assertStringIncludes(e.detail, "scan as root to confirm it applies");
  // mitigate still offers the workaround.
  const { facts, status } = scan(probe({
    ...SSH_ON,
    lines: ["TSENV|file|TS_SSH_DISABLE_FORWARDING=true"],
  }));
  assert(
    planMitigation(status, facts, FWD).steps.some((s) =>
      s.phase === "forwarding"
    ),
  );
});

Deno.test("TS_SSH_DISABLE_FORWARDING=yes is not honoured by tailscaled", () => {
  for (const v of ["yes", "on"]) {
    const s = scan(probe({
      ...SSH_ON,
      lines: ["TSENVREAD|1", `TSENV|process|TS_SSH_DISABLE_FORWARDING=${v}`],
    })).status;
    assertEquals(s.tailscale.sshForwardingKnob, "off");
    const e = s.exposures.find((e) => e.id === "ssh-forwarding")!;
    assertEquals(e.findings, ["1", "2", "3", "5"]);
    assertStringIncludes(
      s.recommendations.join(" "),
      "set TS_SSH_DISABLE_FORWARDING=1 in tailscaled's service environment",
    );
  }
});

Deno.test("the probe reads TS_SSH_DISABLE_FORWARDING and marks a read environ", () => {
  assertStringIncludes(PROBE_SCRIPT, "TS_SSH_DISABLE_FORWARDING");
  assertStringIncludes(PROBE_SCRIPT, 'echo "TSENVREAD|1"');
});

const FWD = { ...DEFAULT_OPTS, disableSshForwarding: true };

Deno.test("disableSshForwarding writes a drop-in and restarts tailscaled last", () => {
  const { facts, status } = scan(probe(SSH_ON));
  const { steps } = planMitigation(status, facts, FWD);
  const fwd = steps.filter((s) => s.phase === "forwarding");
  assertEquals(fwd.map((s) => s.argv.join(" ")), [
    "mkdir -p /etc/systemd/system/tailscaled.service.d",
    `tee /etc/systemd/system/tailscaled.service.d/${SSH_FORWARDING_DROP_IN}`,
    "systemctl daemon-reload",
    "systemctl restart tailscaled.service",
  ]);
  assertStringIncludes(
    fwd[1].content!,
    "Environment=TS_SSH_DISABLE_FORWARDING=1",
  );
  assertEquals(
    steps[steps.length - 1].argv.join(" "),
    "systemctl restart tailscaled.service",
  );
  // Off by default.
  const off = planMitigation(status, facts, DEFAULT_OPTS);
  assertFalse(off.steps.some((s) => s.phase === "forwarding"));
});

Deno.test("disableSshForwarding is skipped where it does not apply", () => {
  const plan = (text: string, opts = FWD) => {
    const { facts, status } = scan(text);
    return planMitigation(status, facts, opts);
  };
  const has = (p: ReturnType<typeof plan>) =>
    p.steps.some((s) => s.phase === "forwarding");
  // Already running with it, on 1.104.4, or SSH off.
  assertFalse(has(plan(probe({
    ...SSH_ON,
    lines: ["TSENVREAD|1", "TSENV|process|TS_SSH_DISABLE_FORWARDING=1"],
  }))));
  assertFalse(has(plan(
    probe(SSH_ON).replace("TSVERSION|1.104.2", "TSVERSION|1.104.4"),
  )));
  assertFalse(has(plan(probe({}))));
  // Turning SSH off makes it moot.
  const both = plan(probe(SSH_ON), { ...FWD, disableTailscaleSsh: true });
  assertFalse(has(both));
  assertStringIncludes(
    both.notes.join(" "),
    "TS_SSH_DISABLE_FORWARDING was not set",
  );
  // Not its own systemd unit: a note instead.
  const shared = plan(
    probe(SSH_ON).replace(
      "CGROUP|/system.slice/tailscaled.service",
      "CGROUP|/user.slice/session-1.scope",
    ),
  );
  assertFalse(has(shared));
  assertStringIncludes(shared.notes.join(" "), "own systemd unit");
});

Deno.test("mitigate keeps the earlier scan when tailscaled does not answer after the restart", async () => {
  const before = probe(SSH_ON);
  const down = before.replace(
    JSON.stringify({ RunSSH: true }, null, 2),
    "",
  );
  let polls = 0;
  const { run } = fakeRunner([before, down], (cmd) => {
    if (cmd.startsWith("tailscale status --json")) {
      polls++;
      return { stdout: "", stderr: "", exitCode: 1 };
    }
    return { stdout: "", stderr: "", exitCode: 0 };
  });
  const { status, mitigation } = await mitigateTarget(run, "h", {
    ...FWD,
    dryRun: false,
    inContainer: false,
    restartWait: { tries: 3, intervalMs: 1 },
  }, memLog());
  assertEquals(polls, 3);
  assertEquals(mitigation.outcome, "applied");
  assert(ids(status).includes("ssh-forwarding"));
  assertStringIncludes(mitigation.notes.join(" "), "tailscaled did not answer");
});

Deno.test("mitigate notes a connection dropped by the tailscaled restart", async () => {
  const before = probe(SSH_ON);
  const after = probe({
    ...SSH_ON,
    lines: ["TSENVREAD|1", "TSENV|process|TS_SSH_DISABLE_FORWARDING=1"],
  });
  const { run } = fakeRunner([before, after], (cmd) => ({
    stdout: "",
    stderr: "",
    exitCode: cmd.includes("systemctl restart") ? 255 : 0,
  }));
  const { status, mitigation } = await mitigateTarget(run, "h", {
    ...FWD,
    dryRun: false,
    inContainer: false,
    restartWait: { tries: 2, intervalMs: 1 },
  }, memLog());
  assertEquals(mitigation.outcome, "partial");
  assertStringIncludes(mitigation.notes.join(" "), "The connection dropped");
  // The daemon answered the rescan: its status is used.
  assertEquals(status.tailscale.sshForwardingKnob, "running");
});

// --- Windows-safe data names and probe-container cleanup (#4831, #4832, #4833)

/** Characters Windows refuses in a file name, plus path separators. */
const WINDOWS_REFUSED = /[\\/:*?"<>|]/;

Deno.test("on Windows, data names carry no character Windows refuses (#4833)", () => {
  for (
    const label of [
      "grafana/otel-lgtm:0.37.0",
      "img@sha256:0123abcd",
      "host:2222",
      "2001:db8::1",
      'a*b?c"d<e>f|g',
    ]
  ) {
    const name = naming.instanceName(label, "windows");
    assert(!WINDOWS_REFUSED.test(name), `${label} gave ${name}`);
    assert(!name.includes(".."), `${label} gave ${name}`);
  }
  assertEquals(
    naming.instanceName("grafana/otel-lgtm:0.37.0", "windows"),
    "grafana_otel-lgtm_0.37.0",
  );
  assertEquals(
    naming.instanceName("img@sha256:0123abcd", "windows"),
    "img@sha256_0123abcd",
  );
});

Deno.test("elsewhere, data names are unchanged from before Windows support (#4833)", () => {
  for (const os of ["linux", "darwin"]) {
    assertEquals(
      naming.instanceName("grafana/otel-lgtm:0.37.0", os),
      "grafana_otel-lgtm:0.37.0",
    );
    assertEquals(naming.instanceName("host:2222", os), "host:2222");
    assertEquals(naming.instanceName("a/../b", os), "a___b");
  }
  assertEquals(
    naming.instanceName("web-01.example.com", "windows"),
    "web-01.example.com",
  );
});

Deno.test("colliding names are refused on Windows and only reported elsewhere (#4833)", () => {
  const clash = naming.logStatusClash(["host:2222", "host_2222"], "windows");
  assert(clash !== null);
  assertStringIncludes(clash, "host:2222 and host_2222");
  assertStringIncludes(clash, "would both be stored as host_2222");
  // Not a collision outside Windows: the ':' is kept.
  assertEquals(
    naming.logStatusClash(["host:2222", "host_2222"], "linux"),
    null,
  );
  assertEquals(
    naming.statusNameClash(["host:2222", "host_2222"], "linux"),
    null,
  );
  // a/b and a_b already shared a name; a list holding both still runs.
  assertEquals(naming.logStatusClash(["a/b", "a_b"], "linux"), null);
  assertStringIncludes(
    naming.statusNameClash(["a/b", "a_b"], "linux") ?? "",
    "a/b and a_b would both be stored as a_b",
  );
  assertEquals(
    naming.logStatusClash(["192.0.2.10", "192.0.2.11"], "windows"),
    null,
  );
});

/**
 * Deno.Command replaced by docker that starts container "c0ffee0000001" and
 * records every command, through a context whose file writers always fail.
 */
async function runWithFailingLog(
  run: (context: never) => Promise<unknown>,
  globals: Record<string, unknown>,
): Promise<{ argvs: string[][]; error: unknown }> {
  const argvs: string[][] = [];
  const bytes = (s: string) => new TextEncoder().encode(s);
  const stream = (s: string) =>
    new ReadableStream<Uint8Array>({
      start: (c) => {
        if (s) c.enqueue(bytes(s));
        c.close();
      },
    });
  class FakeCommand {
    argv: string[];
    constructor(cmd: string, opts: { args?: string[] }) {
      this.argv = [cmd, ...(opts?.args ?? [])];
      argvs.push(this.argv);
    }
    out(): string {
      if (this.argv[0] !== "docker") return "";
      if (this.argv[1] === "run") return "c0ffee0000001\n";
      if (this.argv[1] === "inspect") return "true 0\n";
      return "";
    }
    spawn() {
      return {
        stdout: stream(this.out()),
        stderr: stream(""),
        stdin: new WritableStream<Uint8Array>(),
        status: Promise.resolve({ code: 0, success: true }),
        kill: () => {},
        pid: 1,
      };
    }
    output() {
      return Promise.resolve({
        code: 0,
        success: true,
        stdout: bytes(this.out()),
        stderr: bytes(""),
      });
    }
  }
  const deno = Deno as unknown as { Command: unknown };
  const original = deno.Command;
  deno.Command = FakeCommand;
  let error: unknown = null;
  try {
    const context = {
      globalArgs: model.globalArguments.parse(globals),
      logger: {
        info: () => {},
        debug: () => {},
        warn: () => {},
        warning: () => {},
        error: () => {},
      },
      modelType: "@swamp/test",
      modelId: "m-1",
      createFileWriter: (_spec: string, name: string) => {
        throw new Error(`Data name '${name}' cannot be stored`);
      },
      writeResource: (_spec: string, name: string) => Promise.resolve({ name }),
    };
    await run(context as never);
  } catch (err) {
    error = err;
  } finally {
    deno.Command = original;
  }
  return { argvs, error };
}

Deno.test("scan removes the image's container when its log cannot be opened (#4833)", async () => {
  const { argvs, error } = await runWithFailingLog(
    (context) => model.methods.scan.execute({}, context),
    { dockerImage: "grafana/otel-lgtm:0.37.0" },
  );
  assert(error instanceof Error);
  assertStringIncludes(error.message, "cannot be stored");
  const started = argvs.filter((a) => a[0] === "docker" && a[1] === "run");
  const removed = argvs.filter((a) =>
    a[0] === "docker" && a[1] === "rm" && a.includes("c0ffee0000001")
  );
  // Either the container never started, or it was removed.
  assertEquals(removed.length, started.length);
});

Deno.test("mitigate refuses colliding hosts before it runs anything (#4833)", async () => {
  const { argvs, error } = await runWithFailingLog(
    (context) =>
      model.methods.mitigate.execute(
        model.methods.mitigate.arguments.parse({
          dryRun: true,
          hosts: "a,a-log",
        }) as never,
        context,
      ),
    { sshUser: "ops" },
  );
  assert(error instanceof Error);
  assertStringIncludes(error.message, "would both be stored as a-log");
  assertEquals(argvs, []);
});
