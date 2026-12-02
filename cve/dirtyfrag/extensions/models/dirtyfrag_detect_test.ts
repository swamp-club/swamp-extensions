import {
  assert,
  assertEquals,
  assertRejects,
  assertStringIncludes,
  assertThrows,
} from "jsr:@std/assert@1.0.19";
import {
  assertDistinctDataNames,
  assessRisk,
  buildMitigationCommands,
  compareDebVersions,
  compareRpmVersions,
  dataName,
  judgeKernelPatch,
  KERNEL_FIX_TRACKER,
  KERNEL_PACKAGE_CHECK,
  type KernelPackage,
  model,
  type OsRelease,
  parseHosts,
  parseKernelPackages,
  parseOsRelease,
  parseRunningBuild,
  type PatchVerdict,
  PRIVILEGE_CHECK,
  requireDataName,
  type RiskFacts,
  XFRM_SA_CHECK,
  XFRM_UNREADABLE,
} from "./dirtyfrag_detect.ts";

Deno.test("model export has expected shape", () => {
  assertEquals(model.type, "@swamp/cve/dirtyfrag");
  assertEquals(typeof model.version, "string");
  assertEquals(
    new Set(Object.keys(model.methods)),
    new Set(["scan", "scanFleet", "mitigate"]),
  );
  assertEquals(Object.keys(model.resources), ["status"]);
  assertEquals(model.resources.status.lifetime, "infinite");
  assertEquals(model.reports, ["@swamp/cve/dirtyfrag-report"]);
});

Deno.test("globalArguments accepts defaults-only config", () => {
  const result = model.globalArguments.parse({});
  assertEquals(result.targetHost, "localhost");
  assertEquals(result.sshUser, "root");
  assertEquals(result.suBinaryPath, "/usr/bin/su");
  assertEquals(result.sshKey, undefined);
  assertEquals(result.dockerContainer, undefined);
  assertEquals(result.dockerImage, undefined);
});

Deno.test("globalArguments accepts full remote config", () => {
  const result = model.globalArguments.parse({
    targetHost: "10.0.0.5",
    sshUser: "ubuntu",
    sshKey: "/home/user/.ssh/id_ed25519",
    suBinaryPath: "/usr/local/bin/su",
  });
  assertEquals(result.targetHost, "10.0.0.5");
  assertEquals(result.sshUser, "ubuntu");
  assertEquals(result.sshKey, "/home/user/.ssh/id_ed25519");
});

Deno.test("globalArguments accepts docker config", () => {
  const result = model.globalArguments.parse({
    dockerContainer: "my-container",
  });
  assertEquals(result.dockerContainer, "my-container");
  assertEquals(result.targetHost, "localhost");
});

Deno.test("globalArguments accepts dockerImage config", () => {
  const result = model.globalArguments.parse({
    dockerImage: "ubuntu:22.04",
  });
  assertEquals(result.dockerImage, "ubuntu:22.04");
});

Deno.test("inputsSchema accepts empty object", () => {
  const result = model.inputsSchema.parse({});
  assertEquals(result.targetHost, undefined);
  assertEquals(result.sshUser, undefined);
});

Deno.test("inputsSchema accepts partial overrides", () => {
  const result = model.inputsSchema.parse({
    targetHost: "10.0.0.1",
    sshKey: "/tmp/key",
  });
  assertEquals(result.targetHost, "10.0.0.1");
  assertEquals(result.sshKey, "/tmp/key");
  assertEquals(result.sshUser, undefined);
});

Deno.test("status resource schema validates a complete scan result", () => {
  const schema = model.resources.status.schema;
  const valid = {
    scanTimestamp: "2026-05-08T12:00:00.000Z",
    hostname: "web-01",
    kernelVersion: "6.8.0-40-generic",
    vulnerable: true,
    riskLevel: "critical",
    summary: "web-01 is critical-risk",
    cve202643284: {
      name: "CVE-2026-43284",
      description: "xfrm-ESP page-cache write",
      affected: true,
      patched: false,
      modulesLoaded: ["esp4"],
      modulesAvailable: ["esp4", "esp6"],
      userNamespacesEnabled: true,
    },
    cve202643500: {
      name: "CVE-2026-43500",
      description: "RxRPC RXKAD page-cache write",
      affected: false,
      patched: false,
      modulesLoaded: [],
      modulesAvailable: [],
    },
    mitigations: {
      espModulesBlocklisted: false,
      rxrpcModuleBlocklisted: false,
      userNamespacesRestricted: false,
      modprobeBlocklist: [],
    },
    indicators: {
      suPageCacheCorrupted: false,
      passwdPageCacheCorrupted: false,
      suspiciousXfrmSAs: false,
      rxrpcKeysFound: false,
      details: [],
    },
    recommendations: ["Apply kernel patch"],
  };
  const result = schema.parse(valid);
  assertEquals(result.hostname, "web-01");
  assertEquals(result.vulnerable, true);
});

Deno.test("status resource schema rejects invalid riskLevel", () => {
  const schema = model.resources.status.schema;
  assertThrows(() =>
    schema.parse({
      scanTimestamp: "2026-05-08T12:00:00.000Z",
      hostname: "h",
      kernelVersion: "6.8.0",
      vulnerable: false,
      riskLevel: "unknown",
      summary: "test",
      cve202643284: {
        name: "a",
        description: "b",
        affected: false,
        patched: false,
        modulesLoaded: [],
        modulesAvailable: [],
        userNamespacesEnabled: false,
      },
      cve202643500: {
        name: "a",
        description: "b",
        affected: false,
        patched: false,
        modulesLoaded: [],
        modulesAvailable: [],
      },
      mitigations: {
        espModulesBlocklisted: false,
        rxrpcModuleBlocklisted: false,
        userNamespacesRestricted: false,
        modprobeBlocklist: [],
      },
      indicators: {
        suPageCacheCorrupted: false,
        passwdPageCacheCorrupted: false,
        suspiciousXfrmSAs: false,
        rxrpcKeysFound: false,
        details: [],
      },
      recommendations: [],
    })
  );
});

Deno.test("scan method has no required arguments", () => {
  model.methods.scan.arguments.parse({});
});

Deno.test("scanFleet method requires hosts argument", () => {
  assertThrows(() => model.methods.scanFleet.arguments.parse({}));
  model.methods.scanFleet.arguments.parse({ hosts: "10.0.0.1,10.0.0.2" });
});

Deno.test("mitigate method defaults dryRun to true", () => {
  const result = model.methods.mitigate.arguments.parse({});
  assertEquals(result.dryRun, true);
  assertEquals(result.hosts, undefined);
});

Deno.test("mitigate method accepts hosts and dryRun override", () => {
  const result = model.methods.mitigate.arguments.parse({
    hosts: "10.0.0.1,10.0.0.2",
    dryRun: false,
  });
  assertEquals(result.hosts, "10.0.0.1,10.0.0.2");
  assertEquals(result.dryRun, false);
});

Deno.test("files spec has streaming log", () => {
  assertEquals(model.files.log.streaming, true);
  assertEquals(model.files.log.contentType, "text/plain");
});

// --- mitigate and log handles, with Deno.Command replaced by a script ---

type Reply = { code?: number; stdout?: string; stderr?: string };
type Status = {
  summary: string;
  riskLevel: string;
  mitigations: { espModulesBlocklisted: boolean; modprobeBlocklist: string[] };
  recommendations: string[];
};
type Handle = { kind: "resource" | "file"; name: string };
type Context = Parameters<typeof model.methods.mitigate.execute>[1];

// A vulnerable host: esp4 is loaded and nothing is patched or blocklisted.
function vulnerableHost(cmd: string, user: string): Reply | undefined {
  if (cmd === "uname -r") return { stdout: "6.8.0-generic" };
  if (cmd === "hostname") return { stdout: "web-01" };
  if (cmd === "whoami") return { stdout: user };
  if (cmd.startsWith("cat /proc/modules")) {
    return { stdout: "esp4 4096 0 - Live 0x0" };
  }
  return undefined;
}

// Replaces Deno.Command so no process is spawned (the cve/* test flags do not
// grant --allow-run) and records the command text each call would have run.
async function withCommands<T>(
  reply: (cmd: string) => Reply | undefined,
  run: (ran: string[], argvs: string[][]) => Promise<T>,
): Promise<T> {
  const ran: string[] = [];
  const argvs: string[][] = [];
  const encoder = new TextEncoder();
  class FakeCommand {
    #args: string[];
    constructor(_bin: string, options: { args: string[] }) {
      this.#args = options.args;
    }
    output() {
      const cmd = this.#args[this.#args.length - 1];
      ran.push(cmd);
      argvs.push(this.#args);
      const r = reply(cmd) ?? {};
      return Promise.resolve({
        code: r.code ?? 0,
        stdout: encoder.encode(r.stdout ?? ""),
        stderr: encoder.encode(r.stderr ?? ""),
      });
    }
  }
  const deno = Deno as unknown as { Command: unknown };
  const original = deno.Command;
  deno.Command = FakeCommand;
  try {
    return await run(ran, argvs);
  } finally {
    deno.Command = original;
  }
}

function fakeContext(failLogs = false) {
  const statuses = new Map<string, Status>();
  const context = {
    globalArgs: model.globalArguments.parse({}),
    logger: { info: () => {}, debug: () => {} },
    createFileWriter: (_spec: string, name: string) => ({
      writeLine: () => Promise.resolve(),
      finalize: () =>
        failLogs
          ? Promise.reject(new Error("disk full"))
          : Promise.resolve({ kind: "file", name } as Handle),
    }),
    writeResource: (_spec: string, name: string, data: unknown) => {
      statuses.set(name, data as Status);
      return Promise.resolve({ kind: "resource", name } as Handle);
    },
  } as Context;
  return { context, statuses };
}

async function mitigate(
  reply: (cmd: string) => Reply | undefined,
  dryRun: boolean,
  failLogs = false,
) {
  const { context, statuses } = fakeContext(failLogs);
  return await withCommands(reply, async (ran) => {
    const result = await model.methods.mitigate.execute(
      { dryRun, hosts: "localhost" },
      context,
    );
    return {
      ran,
      status: statuses.get("localhost")!,
      handles: result.dataHandles as Handle[],
    };
  });
}

// The mitigation commands proper, not the privilege check.
const escalated = (ran: string[]) =>
  ran.filter((c) =>
    c !== PRIVILEGE_CHECK && (c.includes("tee ") || c.includes("rmmod "))
  );

Deno.test("mitigate: sudo needing a password fails before any command runs", async () => {
  const { ran, status } = await mitigate(
    (cmd) =>
      cmd === PRIVILEGE_CHECK
        ? { code: 1, stderr: "sudo: a password is required" }
        : vulnerableHost(cmd, "ubuntu"),
    false,
  );
  assertEquals(escalated(ran), []);
  assert(
    status.summary.startsWith(
      "Mitigation failed on localhost: sudo needs a password",
    ),
    status.summary,
  );
  assertStringIncludes(status.summary, "a password is required");
  assertEquals(status.riskLevel, "high");
  assertEquals(status.mitigations.espModulesBlocklisted, false);
  assertEquals(status.mitigations.modprobeBlocklist, []);
  assertStringIncludes(status.recommendations[0], "passwordless sudo");
});

Deno.test("mitigate: dry run reports the sudo failure as a dry run", async () => {
  const { ran, status } = await mitigate(
    (cmd) =>
      cmd === PRIVILEGE_CHECK ? { code: 1 } : vulnerableHost(cmd, "ubuntu"),
    true,
  );
  assertEquals(escalated(ran), []);
  assert(
    status.summary.startsWith("Dry run: Mitigation failed on localhost"),
    status.summary,
  );
});

Deno.test("mitigate: a failing command means the host is not mitigated", async () => {
  const { status } = await mitigate(
    (cmd) =>
      cmd.includes("tee /etc/modprobe.d/")
        ? { code: 1, stderr: "tee: Permission denied" }
        : vulnerableHost(cmd, "ubuntu"),
    false,
  );
  assertStringIncludes(status.summary, "Mitigation failed on localhost");
  assertStringIncludes(status.summary, "tee: Permission denied");
  assertEquals(status.riskLevel, "high");
  assertEquals(status.mitigations.espModulesBlocklisted, false);
});

Deno.test("mitigate: rmmod failing after the blocklist keeps the blocklist flag", async () => {
  const { status } = await mitigate(
    (cmd) =>
      cmd.includes("rmmod esp4")
        ? { code: 1, stderr: "rmmod: ERROR: Module esp4 is in use" }
        : vulnerableHost(cmd, "ubuntu"),
    false,
  );
  assertStringIncludes(status.summary, "Mitigation failed on localhost");
  assertEquals(status.mitigations.espModulesBlocklisted, true);
  assertStringIncludes(status.recommendations[0], "reboot");
});

Deno.test("mitigate: success escalates with sudo -n -- and no sh -c", async () => {
  const { ran, status } = await mitigate(
    (cmd) => vulnerableHost(cmd, "ubuntu"),
    false,
  );
  assert(ran.includes(PRIVILEGE_CHECK));
  assertEquals(escalated(ran).length, 5);
  for (const cmd of escalated(ran)) {
    assertStringIncludes(cmd, "sudo -n -- ");
    assert(!cmd.includes("sh -c"), cmd);
  }
  assertEquals(
    status.summary,
    "Mitigations applied: vulnerable modules blocklisted, page cache flushed.",
  );
  assertEquals(status.mitigations.espModulesBlocklisted, true);
  assertEquals(status.mitigations.modprobeBlocklist.length, 3);
});

Deno.test("mitigate: root runs commands without sudo or a privilege check", async () => {
  const { ran, status } = await mitigate(
    (cmd) => vulnerableHost(cmd, "root"),
    false,
  );
  assert(!ran.some((c) => c.includes("sudo")), ran.join("\n"));
  assertEquals(escalated(ran).length, 5);
  assertStringIncludes(status.summary, "Mitigations applied");
});

Deno.test("buildMitigationCommands: rmmod only modules /proc/modules lists", () => {
  const unload = buildMitigationCommands(false).filter((c) =>
    c.step === "unload"
  );
  assertEquals(unload.map((c) => c.command), [
    "! grep -q '^esp4 ' /proc/modules || LC_ALL=C sudo -n -- rmmod esp4",
    "! grep -q '^esp6 ' /proc/modules || LC_ALL=C sudo -n -- rmmod esp6",
    "! grep -q '^rxrpc ' /proc/modules || LC_ALL=C sudo -n -- rmmod rxrpc",
  ]);
});

function assertLogsSaved(handles: Handle[], expectedLogs: string[]) {
  const files = handles.filter((h) => h.kind === "file").map((h) => h.name);
  const resources = handles.filter((h) => h.kind === "resource").map((h) =>
    h.name
  );
  assertEquals(files.sort(), expectedLogs.sort());
  for (const name of files) {
    assert(!resources.includes(name), `${name} collides with a status`);
  }
}

Deno.test("scan, scanFleet and mitigate return their log files as -log data", async () => {
  const reply = (cmd: string) => vulnerableHost(cmd, "root");

  const scan = fakeContext();
  const scanResult = await withCommands(
    reply,
    () => model.methods.scan.execute({}, scan.context),
  );
  assertLogsSaved(scanResult.dataHandles as Handle[], ["localhost-log"]);

  const fleet = fakeContext();
  const fleetResult = await withCommands(
    reply,
    () =>
      model.methods.scanFleet.execute({ hosts: "localhost" }, fleet.context),
  );
  assertLogsSaved(fleetResult.dataHandles as Handle[], [
    "localhost-log",
    "fleet-log",
  ]);

  const { handles } = await mitigate(reply, false);
  assertLogsSaved(handles, ["localhost-log"]);
});

Deno.test("scanFleet keeps the log of a host that cannot be scanned", async () => {
  const fleet = fakeContext();
  const result = await withCommands(
    (cmd) => cmd === "uname -r" ? { code: 255, stderr: "boom" } : undefined,
    () =>
      model.methods.scanFleet.execute({ hosts: "localhost" }, fleet.context),
  );
  assertLogsSaved(result.dataHandles as Handle[], [
    "localhost-log",
    "fleet-log",
  ]);
});

Deno.test("mitigate: sudoers scoped to tee and rmmod is enough", async () => {
  // Such a rule refuses `sudo -n true`, so mitigate must never depend on it.
  const { ran, status } = await mitigate(
    (cmd) =>
      cmd.includes("sudo -n true")
        ? { code: 1, stderr: "sudo: a password is required" }
        : vulnerableHost(cmd, "ubuntu"),
    false,
  );
  assert(!ran.some((c) => c.includes("sudo -n true")), ran.join("\n"));
  assertStringIncludes(status.summary, "Mitigations applied");
});

Deno.test("mitigate: sudo refusing rmmod gets the privilege recommendation", async () => {
  const { status } = await mitigate(
    (cmd) =>
      cmd.includes("rmmod esp4")
        ? {
          code: 1,
          stderr:
            "Sorry, user ubuntu is not allowed to execute '/usr/sbin/rmmod esp4' as root.",
        }
        : vulnerableHost(cmd, "ubuntu"),
    false,
  );
  assertStringIncludes(status.summary, "Mitigation failed on localhost");
  assertStringIncludes(status.recommendations[0], "passwordless sudo");
});

Deno.test("mitigate: a failing whoami is reported as itself, not as sudo", async () => {
  const { ran, status } = await mitigate(
    (cmd) =>
      cmd === "whoami"
        ? { code: 255, stderr: "Connection reset" }
        : vulnerableHost(cmd, "ubuntu"),
    false,
  );
  assertEquals(escalated(ran), []);
  assertStringIncludes(status.summary, "Cannot run whoami on localhost");
  assertStringIncludes(status.summary, "Connection reset");
});

Deno.test("mitigate: a log that cannot be saved does not fail the host", async () => {
  const { status, handles } = await mitigate(
    (cmd) => vulnerableHost(cmd, "ubuntu"),
    false,
    true,
  );
  assertStringIncludes(status.summary, "Mitigations applied");
  assertEquals(handles.filter((h) => h.kind === "file"), []);
});

Deno.test("mitigate: missing sudo is reported as missing, not as a password", async () => {
  const { ran, status } = await mitigate(
    (cmd) =>
      cmd === PRIVILEGE_CHECK
        ? { code: 127, stderr: "sh: sudo: command not found" }
        : vulnerableHost(cmd, "ubuntu"),
    false,
  );
  assertEquals(escalated(ran), []);
  assertStringIncludes(status.summary, "sudo is not installed on localhost");
});

// --- status records the address each host was scanned at ---

const targetOf = (status: Status | undefined) =>
  (status as { targetHost?: string } | undefined)?.targetHost;

Deno.test("scan: a local scan records localhost as its target", async () => {
  const { context, statuses } = fakeContext();
  await withCommands(
    (cmd) => vulnerableHost(cmd, "root"),
    () => model.methods.scan.execute({}, context),
  );
  assertEquals(targetOf(statuses.get("localhost")), "localhost");
});

Deno.test("scan: a Docker scan records no target", async () => {
  const { context, statuses } = fakeContext();
  context.globalArgs.dockerContainer = "4f2a9c1b7d3e";
  await withCommands(
    (cmd) => vulnerableHost(cmd, "root"),
    () => model.methods.scan.execute({}, context),
  );
  const status = statuses.get("docker-4f2a9c1b7d3e");
  assert(status, "docker scan should write a status");
  assertEquals(targetOf(status), undefined);
});

Deno.test("scanFleet: each host records its own address, not its hostname", async () => {
  const { context, statuses } = fakeContext();
  await withCommands(
    (cmd) => vulnerableHost(cmd, "root"),
    () =>
      model.methods.scanFleet.execute({ hosts: "10.0.0.5,10.0.0.6" }, context),
  );
  assertEquals(targetOf(statuses.get("10.0.0.5")), "10.0.0.5");
  assertEquals(targetOf(statuses.get("10.0.0.6")), "10.0.0.6");
  assertEquals(
    (statuses.get("10.0.0.5") as unknown as { hostname: string }).hostname,
    "web-01",
  );
});

Deno.test("mitigate: status records the host it was given", async () => {
  const { status } = await mitigate(
    (cmd) => vulnerableHost(cmd, "root"),
    true,
  );
  assertEquals(targetOf(status), "localhost");
});

// --- XFRM SAs: only ip xfrm state lists them, and it needs root ---

type Indicators = {
  suspiciousXfrmSAs: boolean;
  xfrmSAsChecked?: boolean;
  details: string[];
};

async function scanWithXfrm(xfrm: string): Promise<Indicators> {
  const { context, statuses } = fakeContext();
  await withCommands(
    (cmd) =>
      cmd === XFRM_SA_CHECK ? { stdout: xfrm } : vulnerableHost(cmd, "root"),
    () => model.methods.scan.execute({}, context),
  );
  const status = statuses.get("localhost") as unknown as {
    indicators: Indicators;
  };
  return status.indicators;
}

const xfrmWarning = (i: Indicators) =>
  i.details.some((d) => d.includes("XFRM"));

Deno.test("scan: XFRM SAs that cannot be read are not checked, not suspicious", async () => {
  const indicators = await scanWithXfrm(XFRM_UNREADABLE);
  assertEquals(indicators.suspiciousXfrmSAs, false);
  assertEquals(indicators.xfrmSAsChecked, false);
  assert(!xfrmWarning(indicators));
});

Deno.test("scan: an XFRM check that printed nothing is not checked", async () => {
  const indicators = await scanWithXfrm("");
  assertEquals(indicators.suspiciousXfrmSAs, false);
  assertEquals(indicators.xfrmSAsChecked, false);
});

Deno.test("scan: three dirtyfrag SPIs are suspicious", async () => {
  const indicators = await scanWithXfrm("3");
  assertEquals(indicators.suspiciousXfrmSAs, true);
  assertEquals(indicators.xfrmSAsChecked, true);
  assert(xfrmWarning(indicators));
});

Deno.test("scan: no dirtyfrag SPIs is checked and clean", async () => {
  const indicators = await scanWithXfrm("0");
  assertEquals(indicators.suspiciousXfrmSAs, false);
  assertEquals(indicators.xfrmSAsChecked, true);
  assert(!xfrmWarning(indicators));
});

Deno.test("XFRM_SA_CHECK matches only SPIs and never reads xfrm_stat", () => {
  assertStringIncludes(XFRM_SA_CHECK, "ip xfrm state list");
  assertStringIncludes(XFRM_SA_CHECK, "spi 0xdeadbe1[0-9a-f]");
  assert(!XFRM_SA_CHECK.includes("xfrm_stat"));
  assert(!/error/i.test(XFRM_SA_CHECK));
});

// --- hosts entries: plain hosts behave as they always have ---

// Commands run over SSH, as opposed to the local reachability probe.
const sshArgvs = (argvs: string[][]) => argvs.filter((a) => a[0] === "-o");

// The distinct ssh targets (user@host) commands ran against.
const sshTargets = (
  argvs: string[][],
) => [...new Set(sshArgvs(argvs).map((a) => a[a.length - 2]))];

Deno.test("scanFleet: plain hosts connect as sshUser with the exact ssh options", async () => {
  const { context } = fakeContext();
  context.globalArgs = model.globalArguments.parse({
    sshUser: "ubuntu",
    sshKey: "/keys/id",
  });
  const argvs = await withCommands(
    (cmd) => vulnerableHost(cmd, "ubuntu"),
    async (_ran, argvs) => {
      await model.methods.scanFleet.execute({ hosts: "10.0.0.5" }, context);
      return argvs;
    },
  );
  assertStringIncludes(argvs[0][1], "nc -z -w 5 10.0.0.5 22");
  assertEquals(sshArgvs(argvs)[0].slice(0, -1), [
    "-o",
    "StrictHostKeyChecking=no",
    "-o",
    "ConnectTimeout=10",
    "-i",
    "/keys/id",
    "ubuntu@10.0.0.5",
  ]);
  assertEquals(sshTargets(argvs), ["ubuntu@10.0.0.5"]);
});

Deno.test("scanFleet: a repeated plain host is scanned each time it is listed", async () => {
  const { context } = fakeContext();
  const ran = await withCommands(
    (cmd) => vulnerableHost(cmd, "root"),
    async (ran) => {
      await model.methods.scanFleet.execute(
        { hosts: "10.0.0.5, 10.0.0.5" },
        context,
      );
      return ran;
    },
  );
  assertEquals(ran.filter((c) => c === "uname -r").length, 2);
});

Deno.test("scanFleet and mitigate: plain hosts write data named by the host, with no sshUser", async () => {
  const fleet = fakeContext();
  const fleetResult = await withCommands(
    (cmd) => vulnerableHost(cmd, "root"),
    () => model.methods.scanFleet.execute({ hosts: "10.0.0.5" }, fleet.context),
  );
  assertEquals(
    (fleetResult.dataHandles as Handle[]).map((h) => h.name).sort(),
    ["10.0.0.5", "10.0.0.5-log", "fleet-log"],
  );
  assertEquals("sshUser" in fleet.statuses.get("10.0.0.5")!, false);

  const mit = fakeContext();
  const mitResult = await withCommands(
    (cmd) => vulnerableHost(cmd, "root"),
    () =>
      model.methods.mitigate.execute(
        { dryRun: true, hosts: "10.0.0.5" },
        mit.context,
      ),
  );
  assertEquals(
    (mitResult.dataHandles as Handle[]).map((h) => h.name).sort(),
    ["10.0.0.5", "10.0.0.5-log"],
  );
  assertEquals("sshUser" in mit.statuses.get("10.0.0.5")!, false);
});

// --- hosts entries: user@host logs in to that host as user ---

Deno.test("parseHosts: user@host carries its user; plain and local hosts carry none", () => {
  assertEquals(
    parseHosts(
      " ubuntu@10.0.0.5, 10.0.0.6,admin@fe80::1 ,kim@localhost,",
      "root",
    ),
    [
      { host: "10.0.0.5", sshUser: "ubuntu" },
      { host: "10.0.0.6" },
      { host: "fe80::1", sshUser: "admin" },
      { host: "localhost" },
    ],
  );
  // A repeated entry is kept, as plain hosts always were.
  assertEquals(parseHosts("a@h,a@h", "root"), [
    { host: "h", sshUser: "a" },
    { host: "h", sshUser: "a" },
  ]);
});

Deno.test("parseHosts: refuses a bad user, an empty host, and one host with two users", () => {
  assertThrows(() => parseHosts("@h", "root"), Error, "invalid SSH user");
  assertThrows(
    () => parseHosts("-oProxyCommand=id@h", "root"),
    Error,
    "invalid SSH user",
  );
  assertThrows(() => parseHosts("a@", "root"), Error, "invalid host");
  assertThrows(() => parseHosts("a@b@h", "root"), Error, "invalid host");
  assertThrows(
    () => parseHosts("a@h,b@h", "root"),
    Error,
    "both a@h and b@h",
  );
  assertThrows(() => parseHosts("h,a@h", "root"), Error, "both root@h and a@h");
  // The model's own user given explicitly is the same login, and a local
  // host ignores its user.
  parseHosts("h,root@h", "root");
  parseHosts("localhost,a@localhost", "root");
});

Deno.test("scanFleet: a user@host entry logs in as its user; others keep sshUser", async () => {
  const { context, statuses } = fakeContext();
  context.globalArgs = model.globalArguments.parse({ sshUser: "ubuntu" });
  const { argvs, result } = await withCommands(
    (cmd) => vulnerableHost(cmd, "x"),
    async (_ran, argvs) => ({
      argvs,
      result: await model.methods.scanFleet.execute(
        { hosts: "admin@10.0.0.5,10.0.0.6" },
        context,
      ),
    }),
  );
  assertEquals(sshTargets(argvs).sort(), [
    "admin@10.0.0.5",
    "ubuntu@10.0.0.6",
  ]);
  // The reachability probe and every data name use the bare host.
  assert(argvs.some((a) => a[1]?.includes("nc -z -w 5 10.0.0.5 22")));
  assertEquals(
    (result.dataHandles as Handle[]).map((h) => h.name).sort(),
    ["10.0.0.5", "10.0.0.5-log", "10.0.0.6", "10.0.0.6-log", "fleet-log"],
  );
  const s5 = statuses.get("10.0.0.5") as unknown as {
    sshUser?: string;
    targetHost: string;
  };
  assertEquals(s5.sshUser, "admin");
  assertEquals(s5.targetHost, "10.0.0.5");
  assertEquals("sshUser" in statuses.get("10.0.0.6")!, false);
  assert(model.resources.status.schema.safeParse(s5).success);
});

Deno.test("mitigate: a user@host entry's status carries its user, failed or not", async () => {
  const { context, statuses } = fakeContext();
  const argvs = await withCommands(
    (cmd) =>
      cmd === "whoami" ? { code: 1, stderr: "boom" } : vulnerableHost(cmd, "x"),
    async (_ran, argvs) => {
      await model.methods.mitigate.execute(
        { dryRun: true, hosts: "admin@10.0.0.5,10.0.0.6" },
        context,
      );
      return argvs;
    },
  );
  assertEquals(sshTargets(argvs).sort(), ["admin@10.0.0.5", "root@10.0.0.6"]);
  const s5 = statuses.get("10.0.0.5") as unknown as {
    sshUser?: string;
    summary: string;
  };
  assertStringIncludes(s5.summary, "Mitigation failed on 10.0.0.5");
  assertEquals(s5.sshUser, "admin");
  assertEquals("sshUser" in statuses.get("10.0.0.6")!, false);
});

// --- data names (#4844) ---

Deno.test("dataName: unsafe characters become -, ordinary hosts are unchanged", () => {
  assertEquals(dataName("fe80::1"), "fe80-1");
  assertEquals(dataName("2001:db8::10"), "2001-db8-10");
  assertEquals(dataName("10.0.0.5:2222"), "10.0.0.5-2222");
  assertEquals(dataName("web-01:22"), "web-01-22");
  assertEquals(dataName("ubuntu:22.04"), "ubuntu-22.04");
  assertEquals(dataName("ghcr.io/org/img:1.2"), "ghcr.io-org-img-1.2");
  // Ordinary hostnames and IPv4 addresses keep today's names.
  assertEquals(dataName("web-01.example.com"), "web-01.example.com");
  assertEquals(dataName("10.0.0.5"), "10.0.0.5");
  assertEquals(dataName("localhost"), "localhost");
  assertEquals(dataName("db_02"), "db_02");
});

Deno.test("dataName: trailing dots and spaces are dropped", () => {
  assertEquals(dataName("web-01.example.com."), "web-01.example.com");
  assertEquals(dataName("web.. "), "web");
});

Deno.test("dataName: Windows device names get a leading _", () => {
  assertEquals(dataName("CON"), "_CON");
  assertEquals(dataName("con"), "_con");
  assertEquals(dataName("com1.txt"), "_com1.txt");
  assertEquals(dataName("LPT9"), "_LPT9");
  assertEquals(dataName("nul.example.com"), "_nul.example.com");
  assertEquals(dataName("aux."), "_aux");
  // Only the device stems themselves.
  assertEquals(dataName("console"), "console");
  assertEquals(dataName("com10"), "com10");
  assertEquals(dataName("com0"), "com0");
});

Deno.test("dataName: a name starting with - gets a leading _, so it is never read as an option", () => {
  assertEquals(dataName("::1"), "_-1");
  assertEquals(dataName("::ffff:10.0.0.5"), "_-ffff-10.0.0.5");
  assertEquals(dataName("-host"), "_-host");
  // A - anywhere else is kept.
  assertEquals(dataName("fe80::1"), "fe80-1");
  assertEquals(dataName("web-01"), "web-01");
});

Deno.test("assertDistinctDataNames: refuses hosts that would overwrite each other", () => {
  assertThrows(
    () => assertDistinctDataNames(["a:b", "a-b"]),
    Error,
    "would share the data name a-b",
  );
  assertThrows(
    () => assertDistinctDataNames(["Web01", "web01"]),
    Error,
    "would share the data name",
  );
  assertThrows(
    () => assertDistinctDataNames(["a", "a-log"]),
    Error,
    "(a-log) would share the data name",
  );
  assertThrows(
    () => assertDistinctDataNames(["a-LOG", "A"]),
    Error,
    "would share the data name",
  );
  assertThrows(
    () => assertDistinctDataNames(["fleet"]),
    Error,
    "fleet-log",
  );
  // A host whose status would be the summary log's name, however written.
  for (const host of ["fleet-log", "Fleet-Log", "fleet:log"]) {
    assertThrows(
      () => assertDistinctDataNames([host]),
      Error,
      "would write its status as fleet-log",
    );
  }
  assertThrows(
    () => assertDistinctDataNames(["10.0.0.5", "Fleet"]),
    Error,
    "fleet-log",
  );
});

Deno.test("assertDistinctDataNames: the same host listed twice is allowed", () => {
  assertDistinctDataNames(["10.0.0.5", "10.0.0.5", "fe80::1", "fe80::1"]);
  assertDistinctDataNames(["a", "b", "a-b", "localhost", "::1"]);
});

Deno.test("scanFleet: an IPv6 host writes status and log under its data name", async () => {
  const { context, statuses } = fakeContext();
  const result = await withCommands(
    (cmd) => vulnerableHost(cmd, "root"),
    () => model.methods.scanFleet.execute({ hosts: "fe80::1" }, context),
  );
  assertEquals(
    (result.dataHandles as Handle[]).map((h) => h.name).sort(),
    ["fe80-1", "fe80-1-log", "fleet-log"],
  );
  // The status keeps the human address.
  assertEquals(targetOf(statuses.get("fe80-1")), "fe80::1");
});

Deno.test("scanFleet and mitigate: clashing data names are refused before any connection", async () => {
  const fleet = fakeContext();
  const fleetRan = await withCommands(
    (cmd) => vulnerableHost(cmd, "root"),
    async (ran) => {
      await assertRejects(
        () =>
          model.methods.scanFleet.execute(
            { hosts: "10.0.0.5:22,10.0.0.5-22" },
            fleet.context,
          ),
        Error,
        "would share the data name",
      );
      return ran;
    },
  );
  assertEquals(fleetRan, []);

  const mit = fakeContext();
  const mitRan = await withCommands(
    (cmd) => vulnerableHost(cmd, "root"),
    async (ran) => {
      await assertRejects(
        () =>
          model.methods.mitigate.execute(
            { dryRun: true, hosts: "web,web-log" },
            mit.context,
          ),
        Error,
        "would share the data name",
      );
      return ran;
    },
  );
  assertEquals(mitRan, []);
});

// --- version comparators (ported from http2shell) ---

Deno.test("compareDebVersions: epochs, tilde and Ubuntu kernel ABIs", () => {
  const lt = (a: string, b: string) => {
    assert(compareDebVersions(a, b) < 0, `${a} < ${b}`);
    assert(compareDebVersions(b, a) > 0, `${b} > ${a}`);
  };
  lt("6.8.0-124.124", "6.8.0-136.146");
  lt("6.8.0-110.110", "6.8.0-124.124");
  lt("6.8.0-124.124", "6.8.0-151.161");
  lt("6.8.0-99.99", "6.8.0-100.100");
  lt("6.8.0-124.124~22.04.1", "6.8.0-124.124");
  lt("1.0~rc1-1", "1.0-1");
  lt("9.0-1", "1:1.0-1");
  lt("1:2.0-1", "2:0.1-1");
  lt("6.1.119-1", "6.1.170-1");
  lt("6.1.170-1", "6.1.170-1+deb12u1");
  assertEquals(compareDebVersions("6.8.0-124.124", "6.8.0-124.124"), 0);
  assertEquals(compareDebVersions("0:6.8.0-124.124", "6.8.0-124.124"), 0);
});

Deno.test("compareRpmVersions: epochs, tilde and RHEL/SUSE kernels", () => {
  const lt = (a: string, b: string) => {
    assert(compareRpmVersions(a, b) < 0, `${a} < ${b}`);
    assert(compareRpmVersions(b, a) > 0, `${b} > ${a}`);
  };
  lt("5.14.0-570.12.1.el9_6", "5.14.0-570.49.1.el9_6");
  lt("5.14.0-570.49.1.el9_6", "5.14.0-611.5.1.el9_7");
  lt("6.4.0-36.1", "6.4.0-37.1");
  lt("6.4.0-9.1", "6.4.0-36.1");
  lt("1.0~rc1-1", "1.0-1");
  lt("9.0-1", "1:1.0-1");
  assertEquals(compareRpmVersions("6.4.0-36.1", "6.4.0-36.1"), 0);
  assertEquals(compareRpmVersions("0:6.4.0-36.1", "6.4.0-36.1"), 0);
});

// --- kernel patch state (#5326) ---

Deno.test("parseOsRelease: ID and VERSION_ID, quoted or not", () => {
  assertEquals(
    parseOsRelease(
      'PRETTY_NAME="Ubuntu 24.04.2 LTS"\nNAME="Ubuntu"\nVERSION_ID="24.04"\nID=ubuntu\nID_LIKE=debian\n',
    ),
    { id: "ubuntu", versionId: "24.04" },
  );
  assertEquals(parseOsRelease("ID='sl-micro'\nVERSION_ID='6.1'"), {
    id: "sl-micro",
    versionId: "6.1",
  });
  assertEquals(parseOsRelease("ID=debian\n"), {
    id: "debian",
    versionId: "",
  });
  assertEquals(parseOsRelease(""), null);
});

Deno.test("parseKernelPackages: dpkg and rpm lines, signed packages named after their kernel", () => {
  assertEquals(parseKernelPackages("dpkg linux 6.8.0-136.146\n"), [
    { manager: "dpkg", name: "linux", version: "6.8.0-136.146" },
  ]);
  // The linux-image fallback comes from a linux-signed* source package.
  assertEquals(parseKernelPackages("dpkg linux-signed 6.8.0-136.146"), [
    { manager: "dpkg", name: "linux", version: "6.8.0-136.146" },
  ]);
  assertEquals(parseKernelPackages("dpkg linux-signed-aws 6.8.0-1030.32"), [
    { manager: "dpkg", name: "linux-aws", version: "6.8.0-1030.32" },
  ]);
  assertEquals(parseKernelPackages("dpkg linux-signed-amd64 6.1.170+1"), [
    { manager: "dpkg", name: "linux", version: "6.1.170-1" },
  ]);
  assertEquals(
    parseKernelPackages(
      "rpm kernel-core 5.14.0-570.12.1.el9_6\nrpm kernel-modules-core 5.14.0-570.12.1.el9_6\nfile /lib/modules/x is not owned by any package\n",
    ),
    [
      {
        manager: "rpm",
        name: "kernel-core",
        version: "5.14.0-570.12.1.el9_6",
      },
      {
        manager: "rpm",
        name: "kernel-modules-core",
        version: "5.14.0-570.12.1.el9_6",
      },
    ],
  );
  assertEquals(parseKernelPackages(""), []);
});

Deno.test("KERNEL_PACKAGE_CHECK reads os-release, then linux-modules, linux-image or rpm -qf", () => {
  assertStringIncludes(KERNEL_PACKAGE_CHECK, "/etc/os-release");
  assertStringIncludes(KERNEL_PACKAGE_CHECK, '"linux-modules-$r"');
  assertStringIncludes(KERNEL_PACKAGE_CHECK, '"linux-image-$r"');
  assertStringIncludes(KERNEL_PACKAGE_CHECK, "${source:Package}");
  assertStringIncludes(KERNEL_PACKAGE_CHECK, '"/lib/modules/$r"');
  assertStringIncludes(KERNEL_PACKAGE_CHECK, "%{VERSION}-%{RELEASE}");
});

const UBUNTU_2404: OsRelease = { id: "ubuntu", versionId: "24.04" };

// The running build is the installed dpkg package's unless a test says not.
const judge = (
  facts: Omit<Parameters<typeof judgeKernelPatch>[0], "running"> & {
    running?: string | null;
  },
  cve: Parameters<typeof judgeKernelPatch>[1],
  tracker?: Parameters<typeof judgeKernelPatch>[2],
) =>
  judgeKernelPatch(
    {
      running: facts.packages.find((p) => p.manager === "dpkg")?.version ??
        null,
      ...facts,
    },
    cve,
    tracker,
  );
const ubuntuLinux = (version: string): KernelPackage[] => [
  { manager: "dpkg", name: "linux", version },
];
const judgeBoth = (
  facts: Parameters<typeof judge>[0],
) => [
  judge(facts, "CVE-2026-43284").state,
  judge(facts, "CVE-2026-43500").state,
];

Deno.test("judgeKernelPatch: Ubuntu 24.04 linux at or above 6.8.0-124.124 is patched", () => {
  for (const v of ["6.8.0-124.124", "6.8.0-136.146", "6.8.0-151.161"]) {
    assertEquals(
      judgeBoth({ docker: false, os: UBUNTU_2404, packages: ubuntuLinux(v) }),
      ["patched", "patched"],
      v,
    );
  }
  const v = judge(
    { docker: false, os: UBUNTU_2404, packages: ubuntuLinux("6.8.0-136.146") },
    "CVE-2026-43500",
  );
  assertStringIncludes(v.evidence, "6.8.0-136.146");
  assertStringIncludes(
    v.evidence,
    "https://ubuntu.com/security/CVE-2026-43500",
  );
});

Deno.test("judgeKernelPatch: Ubuntu 24.04 linux below the fix is unpatched", () => {
  const facts = {
    docker: false,
    os: UBUNTU_2404,
    packages: ubuntuLinux("6.8.0-110.110"),
  };
  assertEquals(judgeBoth(facts), ["unpatched", "unpatched"]);
  assertStringIncludes(
    judge(facts, "CVE-2026-43284").evidence,
    "below the fix 6.8.0-124.124",
  );
});

Deno.test("judgeKernelPatch: unlisted flavour, unlisted distro, no package and Docker are unknown", () => {
  assertEquals(
    judgeBoth({
      docker: false,
      os: UBUNTU_2404,
      packages: [{
        manager: "dpkg",
        name: "linux-unlisted",
        version: "6.8.0-9.9",
      }],
    }),
    ["unknown", "unknown"],
  );
  // A release the tracker does not list.
  assertEquals(
    judgeBoth({
      docker: false,
      os: { id: "ubuntu", versionId: "10.04" },
      packages: ubuntuLinux("6.8.0-136.146"),
    }),
    ["unknown", "unknown"],
  );
  assertEquals(
    judgeBoth({
      docker: false,
      os: { id: "arch", versionId: "" },
      packages: [{ manager: "dpkg", name: "linux", version: "6.8.0-136.146" }],
    }),
    ["unknown", "unknown"],
  );
  assertEquals(
    judgeBoth({ docker: false, os: UBUNTU_2404, packages: [] }),
    ["unknown", "unknown"],
  );
  assertEquals(
    judgeBoth({ docker: false, os: null, packages: ubuntuLinux("6.8.0-1.1") }),
    ["unknown", "unknown"],
  );
  const docker = judge(
    { docker: true, os: UBUNTU_2404, packages: ubuntuLinux("6.8.0-136.146") },
    "CVE-2026-43284",
  );
  assertEquals(docker.state, "unknown");
  assertStringIncludes(docker.evidence, "Docker");
});

Deno.test("judgeKernelPatch: a release the vendor lists as not fixed is unpatched", () => {
  const facts = {
    docker: false,
    os: { id: "example", versionId: "1" },
    packages: [{ manager: "rpm" as const, name: "kernel", version: "9.9-9" }],
  };
  const v = judge(facts, "CVE-2026-43500", [{
    distro: "example",
    release: "1",
    manager: "rpm",
    package: "kernel",
    asOf: "2026-12-02",
    cves: {
      "CVE-2026-43500": { status: "not-fixed", reference: "https://x" },
    },
  }]);
  assertEquals(v.state, "unpatched");
  assertStringIncludes(v.evidence, "not fixed");
  // The other CVE has no entry, so it is unknown.
  assertEquals(
    judge(facts, "CVE-2026-43284", [{
      distro: "example",
      release: "1",
      manager: "rpm",
      package: "kernel",
      asOf: "2026-12-02",
      cves: {},
    }]).state,
    "unknown",
  );
});

Deno.test("KERNEL_FIX_TRACKER: every entry has a reference, an as-of date and a parseable fix", () => {
  assert(KERNEL_FIX_TRACKER.length > 0);
  for (const e of KERNEL_FIX_TRACKER) {
    assert(/^\d{4}-\d{2}-\d{2}$/.test(e.asOf), e.package);
    for (const fix of Object.values(e.cves)) {
      assert(fix.reference.startsWith("https://"), e.package);
      if (fix.status === "fixed") assert(fix.version.length > 0);
    }
  }
  const keys = KERNEL_FIX_TRACKER.map((e) =>
    `${e.distro} ${e.release} ${e.manager} ${e.package}`
  );
  assertEquals(new Set(keys).size, keys.length, "duplicate tracker entry");
});

// --- assessRisk ---

const PATCHED: PatchVerdict = { state: "patched", evidence: "fixed" };
const UNPATCHED: PatchVerdict = {
  state: "unpatched",
  evidence: "ubuntu 24.04 linux 6.8.0-110.110 is below the fix",
};
const UNKNOWN: PatchVerdict = {
  state: "unknown",
  evidence: "no fix data for rhel 9.4 kernel-core",
};

function facts(overrides: Partial<RiskFacts> = {}): RiskFacts {
  return {
    hostname: "web-01",
    espModulesLoaded: [],
    espModulesAvailable: ["esp4", "esp6"],
    rxrpcModulesLoaded: [],
    rxrpcModulesAvailable: ["rxrpc"],
    userNamespacesEnabled: true,
    espBlocklisted: false,
    rxrpcBlocklisted: false,
    suCorrupted: false,
    passwdCorrupted: false,
    esp: UNKNOWN,
    rxrpc: UNKNOWN,
    ...overrides,
  };
}

const kernelAdvice = (recs: string[]) =>
  recs.filter((r) => /kernel update|advisory|blocklist/i.test(r));

Deno.test("assessRisk: a fixed kernel with rxrpc.ko on disk and no blocklist is not vulnerable", () => {
  const r = assessRisk(facts({ esp: PATCHED, rxrpc: PATCHED }));
  assertEquals(r.vulnerable, false);
  assertEquals(r.riskLevel, "none");
  assertEquals(r.espAffected, false);
  assertEquals(r.rxrpcAffected, false);
  assertEquals(kernelAdvice(r.recommendations), []);
  assertStringIncludes(r.recommendations[0], "No action required");
  assertEquals(r.summary, "web-01 does not appear vulnerable to Dirty Frag.");
});

Deno.test("assessRisk: an unknown patch state keeps today's level and says why", () => {
  const r = assessRisk(facts());
  assertEquals(r.riskLevel, "critical");
  assertEquals(r.vulnerable, true);
  assertStringIncludes(r.summary, "ESP variant patch state unknown");
  assertStringIncludes(r.summary, "no fix data for rhel 9.4 kernel-core");
  assertStringIncludes(r.summary, "RxRPC variant patch state unknown");
  assert(!r.summary.includes("exploitable"), r.summary);
  assert(
    r.recommendations.some((x) =>
      x.includes("Check your vendor's advisory for CVE-2026-43500")
    ),
  );
  assert(!r.recommendations.some((x) => x.includes("No upstream patch")));

  // ESP only, user namespaces restricted, unknown: high, as before.
  const esp = assessRisk(facts({
    rxrpcModulesAvailable: [],
    userNamespacesEnabled: false,
  }));
  assertEquals(esp.riskLevel, "high");
});

Deno.test("assessRisk: an unpatched kernel is critical and points at the update and the blocklist", () => {
  const r = assessRisk(facts({ esp: UNPATCHED, rxrpc: UNPATCHED }));
  assertEquals(r.riskLevel, "critical");
  assertStringIncludes(r.summary, "ESP variant exploitable");
  const recs = r.recommendations.join("\n");
  assertStringIncludes(recs, "kernel update for CVE-2026-43284");
  assertStringIncludes(recs, "kernel update for CVE-2026-43500");
  assertStringIncludes(recs, "install esp4 /bin/false");
  assertStringIncludes(recs, "install rxrpc /bin/false");
});

Deno.test("assessRisk: blocklisted unpatched variants are low, as before", () => {
  const r = assessRisk(facts({
    esp: UNPATCHED,
    rxrpc: UNPATCHED,
    espBlocklisted: true,
    rxrpcBlocklisted: true,
  }));
  assertEquals(r.riskLevel, "low");
  assertEquals(r.vulnerable, false);
});

Deno.test("assessRisk: an active compromise is critical whatever the patch state", () => {
  for (const passwdCorrupted of [true, false]) {
    const r = assessRisk(facts({
      esp: PATCHED,
      rxrpc: PATCHED,
      suCorrupted: !passwdCorrupted,
      passwdCorrupted,
    }));
    assertEquals(r.riskLevel, "critical");
    assertEquals(r.vulnerable, true);
    assertStringIncludes(r.summary, "ACTIVE COMPROMISE");
    assertStringIncludes(r.recommendations[0], "IMMEDIATE");
  }
});

// --- scan and mitigate on a vendor-fixed kernel ---

// An Ubuntu 24.04 host on a fixed kernel with esp4 loaded and rxrpc.ko on
// disk, and nothing blocklisted.
function fixedUbuntuHost(cmd: string, user: string): Reply | undefined {
  if (cmd === KERNEL_PACKAGE_CHECK) {
    return {
      stdout:
        'NAME="Ubuntu"\nVERSION_ID="24.04"\nID=ubuntu\n@@kernel-package@@\nsignature Ubuntu 6.8.0-136.146-generic 6.8.12\nuname-v #146-Ubuntu SMP PREEMPT_DYNAMIC\ndpkg linux 6.8.0-136.146',
    };
  }
  if (cmd.includes("-name 'rxrpc.ko*'")) {
    return {
      stdout: "/lib/modules/6.8.0-136-generic/kernel/net/rxrpc/rxrpc.ko.zst",
    };
  }
  return vulnerableHost(cmd, user);
}

Deno.test("scan: a vendor-fixed Ubuntu kernel records patched and is not vulnerable", async () => {
  const { context, statuses } = fakeContext();
  await withCommands(
    (cmd) => fixedUbuntuHost(cmd, "root"),
    () => model.methods.scan.execute({}, context),
  );
  const status = statuses.get("localhost") as unknown as {
    vulnerable: boolean;
    riskLevel: string;
    cve202643284: { patched: boolean; patchState: string; affected: boolean };
    cve202643500: {
      patched: boolean;
      patchState: string;
      patchEvidence: string;
    };
  };
  assertEquals(status.vulnerable, false);
  assertEquals(status.riskLevel, "none");
  assertEquals(status.cve202643284.patched, true);
  assertEquals(status.cve202643284.patchState, "patched");
  assertEquals(status.cve202643284.affected, false);
  assertEquals(status.cve202643500.patchState, "patched");
  assertStringIncludes(status.cve202643500.patchEvidence, "6.8.0-124.124");
  assert(model.resources.status.schema.safeParse(status).success);
});

Deno.test("scan: a host whose package cannot be read records unknown, as risky as before", async () => {
  const { context, statuses } = fakeContext();
  await withCommands(
    (cmd) => vulnerableHost(cmd, "root"),
    () => model.methods.scan.execute({}, context),
  );
  const status = statuses.get("localhost") as unknown as {
    riskLevel: string;
    summary: string;
    cve202643284: { patched: boolean; patchState: string };
  };
  assertEquals(status.riskLevel, "critical");
  assertEquals(status.cve202643284.patched, false);
  assertEquals(status.cve202643284.patchState, "unknown");
  assertStringIncludes(status.summary, "patch state unknown");
});

Deno.test("scan: a Docker target's patch state is unknown and its packages are not read", async () => {
  const { context, statuses } = fakeContext();
  context.globalArgs.dockerContainer = "4f2a9c1b7d3e";
  const ran = await withCommands(
    (cmd) => fixedUbuntuHost(cmd, "root"),
    async (ran) => {
      await model.methods.scan.execute({}, context);
      return ran;
    },
  );
  assert(!ran.includes(KERNEL_PACKAGE_CHECK));
  const status = statuses.get("docker-4f2a9c1b7d3e") as unknown as {
    cve202643284: { patchState: string; patchEvidence: string };
  };
  assertEquals(status.cve202643284.patchState, "unknown");
  assertStringIncludes(status.cve202643284.patchEvidence, "Docker");
});

Deno.test("mitigate: a host on a vendor-fixed kernel is skipped", async () => {
  const { ran, status } = await mitigate(
    (cmd) => fixedUbuntuHost(cmd, "ubuntu"),
    false,
  );
  assertEquals(escalated(ran), []);
  assert(!ran.includes(PRIVILEGE_CHECK));
  assertStringIncludes(status.summary, "is not vulnerable — skipped");
  const s = status as unknown as {
    cve202643284: { patched: boolean; patchState: string };
  };
  assertEquals(s.cve202643284.patched, true);
  assertEquals(s.cve202643284.patchState, "patched");
});

const rpmFacts = (
  id: string,
  versionId: string,
  ...packages: [string, string][]
) => ({
  docker: false,
  os: { id, versionId },
  packages: packages.map(([name, version]) => ({
    manager: "rpm" as const,
    name,
    version,
  })),
});

Deno.test("judgeKernelPatch: SUSE Linux Micro 6.1 is fixed from kernel-default 6.4.0-43.1", () => {
  // The reporter's host: SUSE fixed both CVEs in 6.4.0-43.1.
  const old = rpmFacts("sl-micro", "6.1", ["kernel-default", "6.4.0-36.1"]);
  assertEquals(judgeBoth(old), ["unpatched", "unpatched"]);
  assertStringIncludes(
    judge(old, "CVE-2026-43284").evidence,
    "suse-su-202621636-1",
  );
  assertEquals(
    judgeBoth(rpmFacts("sl-micro", "6.1", ["kernel-default", "6.4.0-43.1"])),
    ["patched", "patched"],
  );
  // SLES 15 SP7: SUSE lists CVE-2026-43500 as not affecting kernel-default.
  const sp7 = rpmFacts("sles", "15.7", [
    "kernel-default",
    "6.4.0-150700.53.40.1",
  ]);
  assertEquals(judgeBoth(sp7), ["unpatched", "patched"]);
  assertStringIncludes(
    judge(sp7, "CVE-2026-43500").evidence,
    "not affecting",
  );
});

Deno.test("judgeKernelPatch: RHEL is judged on its own minor stream, whichever package rpm lists first", () => {
  const below = rpmFacts(
    "rhel",
    "9.6",
    ["kernel-modules-core", "5.14.0-570.112.1.el9_6"],
    ["kernel-core", "5.14.0-570.112.1.el9_6"],
  );
  assertEquals(judgeBoth(below), ["unpatched", "patched"]);
  assertStringIncludes(
    judge(below, "CVE-2026-43284").evidence,
    "kernel-core 5.14.0-570.112.1.el9_6 is below the fix 5.14.0-570.113.1.el9_6",
  );
  assertEquals(
    judgeBoth(
      rpmFacts("rhel", "9.6", ["kernel-core", "5.14.0-570.113.1.el9_6"]),
    ),
    ["patched", "patched"],
  );
  // 9.7's fix is below every 9.8 build, so a 9.8 host uses 9.8's fix.
  assertEquals(
    judgeBoth(rpmFacts("rhel", "9.8", ["kernel-core", "5.14.0-687.1.1.el9_8"])),
    ["unpatched", "patched"],
  );
  // A rebuild the tracker does not list reads unknown.
  assertEquals(
    judgeBoth(
      rpmFacts("rocky", "9.6", ["kernel-core", "5.14.0-570.113.1.el9_6"]),
    ),
    ["unknown", "unknown"],
  );
});

Deno.test("judgeKernelPatch: Ubuntu flavours are compared on their own source package", () => {
  const aws = (version: string) => ({
    docker: false,
    os: UBUNTU_2404,
    packages: [{ manager: "dpkg" as const, name: "linux-aws", version }],
  });
  assertEquals(judgeBoth(aws("6.8.0-1057.60")), ["patched", "patched"]);
  assertEquals(judgeBoth(aws("6.8.0-1050.53")), ["unpatched", "unpatched"]);
  const hwe = (version: string) => ({
    docker: false,
    os: { id: "ubuntu", versionId: "22.04" },
    packages: [{ manager: "dpkg" as const, name: "linux-hwe-6.8", version }],
  });
  assertEquals(judgeBoth(hwe("6.8.0-124.124~22.04.1")), ["patched", "patched"]);
  assertEquals(judgeBoth(hwe("6.8.0-110.110~22.04.1")), [
    "unpatched",
    "unpatched",
  ]);
  // Ubuntu marks linux-hwe-6.14 on 24.04 ignored (end of life): unknown.
  assertEquals(
    judgeBoth({
      docker: false,
      os: UBUNTU_2404,
      packages: [{
        manager: "dpkg",
        name: "linux-hwe-6.14",
        version: "6.14.0-37.37~24.04.1",
      }],
    }),
    ["unknown", "unknown"],
  );
});

Deno.test("judgeKernelPatch: Debian's signed linux-image is judged as linux", () => {
  const debian = (line: string) => ({
    docker: false,
    os: { id: "debian", versionId: "12" },
    packages: parseKernelPackages(line),
  });
  assertEquals(judgeBoth(debian("dpkg linux-signed-amd64 6.1.170+3")), [
    "patched",
    "patched",
  ]);
  assertEquals(judgeBoth(debian("dpkg linux-signed-amd64 6.1.158+1")), [
    "unpatched",
    "unpatched",
  ]);
  // A backported kernel on another line is not ordered against 6.1's fix.
  const bpo = judge(
    debian("dpkg linux 6.12.30-1~bpo12+1"),
    "CVE-2026-43284",
  );
  assertEquals(bpo.state, "unknown");
  assertStringIncludes(bpo.evidence, "not on the 6.1 line");
});

// --- the running build, bullseye's linux-6.1, SUSE base packages and empty
// data names ---

Deno.test("parseRunningBuild: Ubuntu version_signature and Debian uname -v", () => {
  const sig = (v: string) =>
    parseRunningBuild(`signature ${v}\nuname-v #1 SMP`);
  assertEquals(sig("Ubuntu 6.8.0-124.124-generic 6.8.12"), "6.8.0-124.124");
  assertEquals(
    sig("Ubuntu 6.8.0-124.124~22.04.1-generic 6.8.12"),
    "6.8.0-124.124~22.04.1",
  );
  assertEquals(sig("Ubuntu 6.8.0-134.134-lowlatency 6.8.12"), "6.8.0-134.134");
  assertEquals(sig("Ubuntu 6.8.0-1057.60-aws 6.8.12"), "6.8.0-1057.60");
  // Flavours of several words end at the version, not at their last word.
  assertEquals(
    sig("Ubuntu 5.15.0-1050.56-intel-iotg 5.15.136"),
    "5.15.0-1050.56",
  );
  assertEquals(
    sig("Ubuntu 6.8.0-1020.20-nvidia-tegra-igx 6.8.12"),
    "6.8.0-1020.20",
  );
  assertEquals(
    sig("Ubuntu 5.15.0-1060.64-xilinx-zynqmp 5.15.150"),
    "5.15.0-1060.64",
  );
  assertEquals(
    sig("Ubuntu 6.8.0-124.124+fips1-aws-fips 6.8.12"),
    "6.8.0-124.124+fips1",
  );
  assertEquals(
    parseRunningBuild(
      "signature \nuname-v #1 SMP PREEMPT_DYNAMIC Debian 6.1.170-1 (2026-05-20)",
    ),
    "6.1.170-1",
  );
  assertEquals(
    parseRunningBuild(
      "signature \nuname-v #1 SMP PREEMPT_DYNAMIC Debian 6.1.170-3~deb11u1 (2026-05-14)",
    ),
    "6.1.170-3~deb11u1",
  );
  assertEquals(
    parseRunningBuild("signature \nuname-v #146-Ubuntu SMP PREEMPT_DYNAMIC"),
    null,
  );
  assertEquals(parseRunningBuild(""), null);
});

Deno.test("judgeKernelPatch: Debian with a fixed package installed but the old build running is unpatched", () => {
  const v = judgeKernelPatch(
    {
      docker: false,
      os: { id: "debian", versionId: "12" },
      packages: parseKernelPackages("dpkg linux-signed-amd64 6.1.170+3"),
      running: "6.1.170-1",
    },
    "CVE-2026-43284",
  );
  assertEquals(v.state, "unpatched");
  assertStringIncludes(v.evidence, "running build 6.1.170-1");
  assertStringIncludes(v.evidence, "installed 6.1.170-3");
  assertStringIncludes(v.evidence, "a reboot is pending");
});

Deno.test("judgeKernelPatch: Ubuntu is judged on the running build, not the installed package", () => {
  const facts = (running: string | null) => ({
    docker: false,
    os: UBUNTU_2404,
    packages: ubuntuLinux("6.8.0-124.124"),
    running,
  });
  const stale = judgeKernelPatch(facts("6.8.0-110.110"), "CVE-2026-43500");
  assertEquals(stale.state, "unpatched");
  assertStringIncludes(stale.evidence, "a reboot is pending");
  assertEquals(
    judgeKernelPatch(facts("6.8.0-124.124"), "CVE-2026-43500").state,
    "patched",
  );
  const unread = judgeKernelPatch(facts(null), "CVE-2026-43284");
  assertEquals(unread.state, "unknown");
  assertStringIncludes(unread.evidence, "6.8.0-124.124 is installed");
  assertStringIncludes(unread.evidence, "running build could not be confirmed");
  // A lowlatency package's extra .N names the same build its signature shows.
  assertEquals(
    judgeKernelPatch({
      docker: false,
      os: UBUNTU_2404,
      packages: [{
        manager: "dpkg",
        name: "linux-lowlatency",
        version: "6.8.0-134.134.1",
      }],
      running: "6.8.0-134.134",
    }, "CVE-2026-43284").state,
    "patched",
  );
  // A fixed lowlatency build still running after a newer package installed
  // is compared by build, so it is not read as below 6.8.0-134.134.1.
  const lowlatency = (running: string) =>
    judgeKernelPatch({
      docker: false,
      os: UBUNTU_2404,
      packages: [{
        manager: "dpkg",
        name: "linux-lowlatency",
        version: "6.8.0-140.140.1",
      }],
      running,
    }, "CVE-2026-43284");
  assertEquals(lowlatency("6.8.0-134.134").state, "patched");
  assertStringIncludes(
    lowlatency("6.8.0-134.134").evidence,
    "reboot is pending",
  );
  assertEquals(lowlatency("6.8.0-130.130").state, "unpatched");
  // So does a FIPS package's +fipsN.
  assertEquals(
    judgeKernelPatch({
      docker: false,
      os: UBUNTU_2404,
      packages: [{
        manager: "dpkg",
        name: "linux-fips",
        version: "6.8.0-124.124+fips1",
      }],
      running: "6.8.0-124.124",
    }, "CVE-2026-43284").state,
    "patched",
  );
  // RPM kernels install side by side, so no running build is needed.
  assertEquals(
    judgeKernelPatch({
      ...rpmFacts("rhel", "9.6", ["kernel-core", "5.14.0-570.113.1.el9_6"]),
      running: null,
    }, "CVE-2026-43284").state,
    "patched",
  );
});

Deno.test("parseKernelPackages and judgeKernelPatch: bullseye's linux-signed-6.1-amd64 is linux-6.1", () => {
  const packages = parseKernelPackages(
    "dpkg linux-signed-6.1-amd64 6.1.170+3~deb11u1",
  );
  assertEquals(packages, [
    { manager: "dpkg", name: "linux-6.1", version: "6.1.170-3~deb11u1" },
  ]);
  const bullseye = (running: string) => ({
    docker: false,
    os: { id: "debian", versionId: "11" },
    packages,
    running,
  });
  assertEquals(
    judgeKernelPatch(bullseye("6.1.170-3~deb11u1"), "CVE-2026-43500").state,
    "patched",
  );
  assertEquals(
    judgeKernelPatch(bullseye("6.1.158-1~deb11u1"), "CVE-2026-43500").state,
    "unpatched",
  );
  // Ubuntu's signed flavours keep their own names.
  assertEquals(
    parseKernelPackages("dpkg linux-signed-hwe-6.8 6.8.0-124.124~22.04.1")[0]
      .name,
    "linux-hwe-6.8",
  );
});

Deno.test("judgeKernelPatch: SUSE Linux Micro's kernel-default-base is judged on its own release", () => {
  assertEquals(
    judgeBoth(
      rpmFacts("sl-micro", "6.1", ["kernel-default-base", "6.4.0-36.1.21.14"]),
    ),
    ["unpatched", "unpatched"],
  );
  assertEquals(
    judgeBoth(
      rpmFacts("sl-micro", "6.1", ["kernel-default-base", "6.4.0-43.1.21.20"]),
    ),
    ["patched", "patched"],
  );
  assertEquals(
    judgeBoth(rpmFacts("sles", "15.7", [
      "kernel-default-base",
      "6.4.0-150700.53.45.1.150700.17.29.2",
    ])),
    ["patched", "patched"],
  );
});

Deno.test("requireDataName and assertDistinctDataNames: refuse a target with an empty data name", () => {
  assertEquals(dataName(".."), "");
  assertEquals(dataName(". "), "");
  assertThrows(() => requireDataName(".."), Error, "has no data name");
  assertThrows(
    () => assertDistinctDataNames(["10.0.0.5", ". "]),
    Error,
    "has no data name",
  );
  assertEquals(requireDataName("fe80::1"), "fe80-1");
});

Deno.test("scan and mitigate: a single target with an empty data name is refused before connecting", async () => {
  const scan = fakeContext();
  scan.context.globalArgs = model.globalArguments.parse({ targetHost: ".." });
  const mit = fakeContext();
  mit.context.globalArgs = model.globalArguments.parse({ targetHost: ". " });
  const ran = await withCommands(
    (cmd) => vulnerableHost(cmd, "root"),
    async (ran) => {
      await assertRejects(
        () => model.methods.scan.execute({}, scan.context),
        Error,
        "has no data name",
      );
      await assertRejects(
        () => model.methods.mitigate.execute({ dryRun: true }, mit.context),
        Error,
        "has no data name",
      );
      return ran;
    },
  );
  assertEquals(ran, []);
});

Deno.test("judgeKernelPatch: a multi-word Ubuntu flavour's old running build is unpatched, and an unparseable one unknown", () => {
  const ubuntu2204 = { id: "ubuntu", versionId: "22.04" };
  const iotg = (running: string | null) =>
    judgeKernelPatch({
      docker: false,
      os: ubuntu2204,
      packages: [{
        manager: "dpkg",
        name: "linux-intel-iotg",
        version: "5.15.0-1104.110",
      }],
      running,
    }, "CVE-2026-43284");
  const signature = parseRunningBuild(
    "signature Ubuntu 5.15.0-1050.56-intel-iotg 5.15.136",
  );
  assertEquals(signature, "5.15.0-1050.56");
  const old = iotg(signature);
  assertEquals(old.state, "unpatched");
  assertStringIncludes(old.evidence, "a reboot is pending");
  assertEquals(iotg("5.15.0-1104.110").state, "patched");
  // A running build Ubuntu would not print is never compared raw.
  assertEquals(iotg("5.15.0-1050.56-intel").state, "unknown");
});
