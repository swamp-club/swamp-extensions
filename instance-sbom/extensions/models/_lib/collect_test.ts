import { assertEquals, assertRejects } from "jsr:@std/assert@1.0.19";
import {
  type CommandResult,
  type Host,
  manifestLicense,
  parseJsonOutput,
  parseOsRelease,
  parseSwampVersion,
  readInventory,
  readMachine,
  readSwampVersion,
  swampCommand,
  SwampReadError,
} from "./collect.ts";

const LIST = {
  extensions: [{
    name: "@swamp/git",
    version: "2026.12.01.1",
    files: [".swamp/pulled-extensions/@swamp/git/manifest.yaml"],
    packages: {
      packages: [
        { registry: "npm", name: "zod", version: "4.6.7", direct: true },
        { registry: "pypi", name: "ignored" },
      ],
      otherCode: [],
      apps: [],
      completeness: "complete",
      unrecognised: 0,
      unversioned: [],
    },
  }],
  local: {
    packages: [],
    otherCode: [],
    apps: [],
    completeness: "complete",
    unrecognised: 0,
    unversioned: [],
  },
};

function fakeHost(opts: {
  list?: CommandResult;
  files?: Record<string, string>;
  env?: Record<string, string>;
  execPath?: string;
} = {}): Host & { calls: string[][] } {
  const calls: string[][] = [];
  return {
    calls,
    run(cmd, args) {
      calls.push([cmd, ...args]);
      if (args[0] === "--version") {
        return Promise.resolve({
          code: 0,
          stdout: "swamp 20261218.014708.0-sha.c66f0828\n",
          stderr: "",
          signal: null,
        });
      }
      if (cmd === "sw_vers") {
        return Promise.resolve({
          code: 0,
          stdout: "15.2\n",
          stderr: "",
          signal: null,
        });
      }
      return Promise.resolve(
        opts.list ?? {
          code: 0,
          stdout: `INF some log line\n${JSON.stringify(LIST)}`,
          stderr: "",
          signal: null,
        },
      );
    },
    readTextFile: (path) => Promise.resolve(opts.files?.[path] ?? null),
    exists: (path) => Promise.resolve(path in (opts.files ?? {})),
    env: (name) => opts.env?.[name],
    execPath: () => opts.execPath ?? "/usr/local/bin/swamp",
    os: "linux",
    arch: "x86_64",
    osRelease: () => "6.1.0",
    cpuCount: () => 4,
    memoryBytes: () => 8_000_000_000,
  };
}

Deno.test("parseJsonOutput: skips log lines before the JSON", () => {
  assertEquals(parseJsonOutput('WARN x\n{"a":1}'), { a: 1 });
});

Deno.test("parseJsonOutput: a log line holding a brace before the JSON is skipped", () => {
  assertEquals(
    parseJsonOutput('WRN unexpected field {x}\n{"a":1}\n'),
    { a: 1 },
  );
});

Deno.test("parseSwampVersion: reads the version and drops an empty sha", () => {
  assertEquals(
    parseSwampVersion("swamp 20261218.014708.0-sha.c66f0828\n"),
    "20261218.014708.0-sha.c66f0828",
  );
  assertEquals(
    parseSwampVersion("swamp 20260206.200442.0-sha."),
    "20260206.200442.0",
  );
  assertEquals(parseSwampVersion("nope"), null);
});

Deno.test("swampCommand: under deno run, swamp comes from PATH", () => {
  assertEquals(swampCommand(fakeHost({ execPath: "/opt/deno" })), "swamp");
  assertEquals(swampCommand(fakeHost()), "/usr/local/bin/swamp");
});

Deno.test("manifestLicense: reads the top-level license key", () => {
  assertEquals(manifestLicense('name: "@a/b"\nlicense: "MIT"\n'), "MIT");
  assertEquals(manifestLicense("license: Apache-2.0 # note\n"), "Apache-2.0");
  assertEquals(manifestLicense("description: |\n  license: nope\n"), null);
});

Deno.test("parseOsRelease: reads quoted and bare values", () => {
  assertEquals(
    parseOsRelease('ID=debian\nVERSION_ID="12"\nPRETTY_NAME="Debian 12"\n'),
    { ID: "debian", VERSION_ID: "12", PRETTY_NAME: "Debian 12" },
  );
});

Deno.test("readInventory: drops unknown registries and reads the manifest license", async () => {
  const host = fakeHost({
    files: {
      "/repo/.swamp/pulled-extensions/@swamp/git/manifest.yaml":
        'license: "AGPL-3.0-or-later"\n',
    },
  });
  const inv = await readInventory(host, "swamp", "/repo");
  assertEquals(inv.extensions[0].license, "AGPL-3.0-or-later");
  assertEquals(inv.extensions[0].packages.packages.length, 1);
  assertEquals(host.calls[0], [
    "swamp",
    "extension",
    "list",
    "--packages",
    "--no-check-updates",
    "--json",
  ]);
});

Deno.test("readInventory: a failed command names its exit code, never its stderr", async () => {
  const host = fakeHost({
    list: { code: 1, stdout: "", stderr: "boom\nno repo here", signal: null },
  });
  const error = await assertRejects(
    () => readInventory(host, "swamp", "/repo"),
    SwampReadError,
  );
  assertEquals(error.message, "swamp extension list exited with code 1");
});

Deno.test("readInventory: a JSON that is not an extension list is unreadable output", async () => {
  const host = fakeHost({
    list: { code: 0, stdout: '{"nope":1}', stderr: "", signal: null },
  });
  await assertRejects(
    () => readInventory(host, "swamp", "/repo"),
    SwampReadError,
    "swamp extension list printed output that could not be read",
  );
});

Deno.test("readSwampVersion: a timeout and an unparseable version throw fixed reasons", async () => {
  const run = (result: CommandResult): Host => ({
    ...fakeHost(),
    run: () => Promise.resolve(result),
  });
  await assertRejects(
    () =>
      readSwampVersion(
        run({ code: 143, stdout: "", stderr: "x", signal: "SIGTERM" }),
        "swamp",
        "/repo",
      ),
    SwampReadError,
    "swamp --version timed out",
  );
  await assertRejects(
    () =>
      readSwampVersion(
        run({ code: 0, stdout: "nope", stderr: "", signal: null }),
        "swamp",
        "/repo",
      ),
    SwampReadError,
    "swamp --version printed output that could not be read",
  );
});

Deno.test("readMachine: kubernetes wins over a container marker; no hostname", async () => {
  const host = fakeHost({
    files: {
      "/.dockerenv": "",
      "/etc/os-release": "ID=alpine\nVERSION_ID=3.20.1\n",
    },
    env: { KUBERNETES_SERVICE_HOST: "10.0.0.1" },
  });
  const m = await readMachine(host, "id-1", "/repo");
  assertEquals(m.runtime, "kubernetes");
  assertEquals(m.osName, "alpine");
  assertEquals(m.osVersion, "3.20.1");
  assertEquals("hostname" in m, false);
});
