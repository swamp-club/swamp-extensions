import {
  assertEquals,
  assertInstanceOf,
  assertRejects,
} from "jsr:@std/assert@1.0.19";
import { type CommandResult, denoHost, type Host } from "./_lib/collect.ts";
import { collectSbom, model } from "./sbom.ts";

function host(list: CommandResult): Host {
  return {
    run(_cmd, args) {
      if (args[0] === "--version") {
        return Promise.resolve({
          code: 0,
          stdout: "swamp 20261218.014708.0-sha.c66f0828\n",
          stderr: "",
          signal: null,
        });
      }
      return Promise.resolve(list);
    },
    readTextFile: () => Promise.resolve(null),
    exists: () => Promise.resolve(false),
    env: () => undefined,
    execPath: () => "/usr/local/bin/swamp",
    os: "linux",
    arch: "x86_64",
    osRelease: () => "6.1.0",
    cpuCount: () => 4,
    memoryBytes: () => 8_000_000_000,
  };
}

const LIST = JSON.stringify({
  extensions: [{
    name: "@swamp/git",
    version: "2026.12.01.1",
    packages: {
      packages: [{ registry: "npm", name: "zod", version: "4.6.7" }],
      completeness: "complete",
    },
  }],
  local: { packages: [], completeness: "complete" },
});

Deno.test("collectSbom: an instance's extensions and packages, under its instance id", async () => {
  const bom = await collectSbom(
    host({ code: 0, stdout: LIST, stderr: "", signal: null }),
    "id-1",
    "/repo",
  );
  assertEquals(
    bom.components.map((c) => c["bom-ref"]),
    [
      "deno",
      "os",
      "pkg:generic/swamp/swamp/git@2026.12.01.1",
      "pkg:npm/zod@4.6.7",
      "swamp",
    ],
  );
  assertEquals(
    bom.metadata.component.properties?.find((p) =>
      p.name === "swamp:instanceId"
    )?.value,
    "id-1",
  );
  assertEquals(model.resources.sbom.schema.safeParse(bom).success, true);
});

const SECRET = "/home/alice/repo https://serve.internal.example:7443 }";

const FAILURES: [string, Partial<Host>, string][] = [
  [
    "spawn failure",
    {
      run: () =>
        Promise.reject(new Error(`No such file or directory: ${SECRET}`)),
    },
    "swamp --version could not start",
  ],
  [
    "non-zero exit",
    {
      run: (_cmd, args) =>
        Promise.resolve(
          args[0] === "--version"
            ? { code: 0, stdout: "swamp 1.0.0\n", stderr: "", signal: null }
            : { code: 2, stdout: "", stderr: SECRET, signal: null },
        ),
    },
    "swamp extension list exited with code 2",
  ],
  [
    "unparseable JSON",
    {
      run: (_cmd, args) =>
        Promise.resolve(
          args[0] === "--version"
            ? { code: 0, stdout: "swamp 1.0.0\n", stderr: "", signal: null }
            : { code: 0, stdout: `{ ${SECRET}`, stderr: SECRET, signal: null },
        ),
    },
    "swamp extension list printed output that could not be read",
  ],
  [
    "timeout",
    {
      run: (_cmd, args) =>
        Promise.resolve(
          args[0] === "--version"
            ? { code: 0, stdout: "swamp 1.0.0\n", stderr: "", signal: null }
            : { code: 143, stdout: "", stderr: SECRET, signal: "SIGTERM" },
        ),
    },
    "swamp extension list timed out",
  ],
  [
    "a failed version read",
    {
      run: (_cmd, args) =>
        Promise.resolve(
          args[0] === "--version"
            ? { code: 1, stdout: "", stderr: SECRET, signal: null }
            : { code: 0, stdout: LIST, stderr: "", signal: null },
        ),
    },
    "swamp --version exited with code 1",
  ],
];

for (const [label, override, message] of FAILURES) {
  Deno.test(`collectSbom: an inventory failure (${label}) throws a fixed reason with no stderr text`, async () => {
    const error = await assertRejects(() =>
      collectSbom(
        {
          ...host({ code: 0, stdout: LIST, stderr: "", signal: null }),
          ...override,
        },
        "id-1",
        "/repo",
      )
    );
    assertInstanceOf(error, Error);
    assertEquals(error.message, message);
    for (const part of ["alice", "internal.example", "}"]) {
      assertEquals(error.message.includes(part), false, part);
    }
  });
}

Deno.test("model: a failed inventory fails the method and writes nothing", async () => {
  const original = denoHost.run;
  let writes = 0;
  denoHost.run = () =>
    Promise.resolve({ code: 3, stdout: "", stderr: SECRET, signal: null });
  try {
    await assertRejects(
      () =>
        model.methods.collect.execute({}, {
          repoDir: "/repo",
          writeResource: () => {
            writes++;
            return Promise.resolve({});
          },
        }),
      Error,
      "exited with code 3",
    );
  } finally {
    denoHost.run = original;
  }
  assertEquals(writes, 0);
});

Deno.test("model: VERSION and the model version equal the manifest's", async () => {
  const manifest = await Deno.readTextFile(
    new URL("../../manifest.yaml", import.meta.url),
  );
  const version = /^version:\s*"([^"]+)"/m.exec(manifest)?.[1];
  assertEquals(model.version, version);
  const bom = await collectSbom(
    host({ code: 0, stdout: LIST, stderr: "", signal: null }),
    "id-1",
    "/repo",
  );
  assertEquals(bom.metadata.tools.components[0].version, version);
});

Deno.test("model: collect takes no arguments and writes the declared resource", () => {
  assertEquals(model.type, "@swamp/instance-sbom");
  assertEquals(Object.keys(model.methods), ["collect"]);
  assertEquals(model.methods.collect.arguments.safeParse({}).success, true);
  assertEquals("sbom" in model.resources, true);
});
