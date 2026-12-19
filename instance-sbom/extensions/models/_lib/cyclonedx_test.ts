import { assertEquals, assertNotEquals } from "jsr:@std/assert@1.0.19";
import {
  buildInstanceSbom,
  type CycloneDxBom,
  type Inventory,
  licenses,
  type MachineFacts,
  REF,
  type SbomInput,
  worstCompleteness,
} from "./cyclonedx.ts";

const MACHINE: MachineFacts = {
  instanceId: "0b6f6f8e-7d1c-4a55-9d2e-1f0a2b3c4d5e",
  os: "linux",
  arch: "x86_64",
  kernel: "6.1.0-18-amd64",
  osName: "debian",
  osVersion: "12",
  osPrettyName: "Debian GNU/Linux 12 (bookworm)",
  cpuCount: 8,
  memoryBytes: 16_000_000_000,
  runtime: "container",
};

const INVENTORY: Inventory = {
  extensions: [
    {
      name: "@swamp/serve-hub",
      version: "2026.11.29.2",
      license: "AGPL-3.0-or-later",
      packages: {
        packages: [],
        apps: [{
          name: "@swamp/serve-hub",
          packages: [
            { registry: "npm", name: "d3-array", version: "3.2.5" },
            { registry: "npm", name: "@types/react", version: "19.3.3" },
          ],
          problems: [],
        }],
        completeness: "complete",
      },
    },
    {
      name: "@swamp/git",
      version: "2026.12.01.1",
      packages: {
        packages: [
          {
            registry: "jsr",
            name: "@std/path",
            version: "1.1.4",
            direct: true,
            locked: true,
          },
          { registry: "npm", name: "zod", version: "4.6.7", direct: true },
        ],
        completeness: "versions-unknown",
        unversioned: ["left-pad"],
      },
    },
  ],
  local: {
    packages: [{
      registry: "jsr",
      name: "@std/path",
      version: "1.1.4",
      direct: false,
    }],
    completeness: "complete",
  },
};

function input(overrides: Partial<SbomInput> = {}): SbomInput {
  return {
    toolVersion: "2026.12.18.1",
    swampVersion: "20261218.014708.0",
    denoVersion: "2.9.9",
    machine: MACHINE,
    inventory: INVENTORY,
    ...overrides,
  };
}

function component(bom: CycloneDxBom, ref: string) {
  return bom.components.find((c) => c["bom-ref"] === ref);
}

function prop(
  c: { properties?: { name: string; value: string }[] } | undefined,
  name: string,
) {
  return c?.properties?.find((p) => p.name === name)?.value;
}

Deno.test("buildInstanceSbom: CycloneDX 1.6 operations document with no volatile fields", () => {
  const bom = buildInstanceSbom(input());
  assertEquals(bom.bomFormat, "CycloneDX");
  assertEquals(bom.specVersion, "1.6");
  assertEquals(bom.metadata.lifecycles, [{ phase: "operations" }]);
  assertEquals(bom.metadata.tools.components[0].name, "@swamp/instance-sbom");
  const text = JSON.stringify(bom);
  assertEquals(text.includes("timestamp"), false);
  assertEquals(text.includes("serialNumber"), false);
  assertEquals(
    prop(bom.metadata.component, "swamp:instanceId"),
    MACHINE.instanceId,
  );
  assertEquals(prop(bom.metadata.component, "swamp:runtime"), "container");
  const deno = component(bom, REF.deno);
  assertEquals(deno?.version, "2.9.9");
  assertEquals(deno?.purl, "pkg:github/denoland/deno@v2.9.9");
  assertEquals(deno?.cpe, "cpe:2.3:a:deno:deno:2.9.9:*:*:*:*:*:*:*");
  assertEquals(
    prop(bom.metadata.component, "swamp:completeness"),
    "versions-unknown",
  );
});

Deno.test("buildInstanceSbom: the same facts in another order give the same bytes", () => {
  const a = JSON.stringify(buildInstanceSbom(input()));
  const shuffled: Inventory = {
    extensions: [...INVENTORY.extensions].reverse().map((e) => ({
      ...e,
      packages: { ...e.packages, packages: [...e.packages.packages].reverse() },
    })),
    local: INVENTORY.local,
  };
  const b = JSON.stringify(buildInstanceSbom(input({ inventory: shuffled })));
  assertEquals(a, b);
  const changed = JSON.stringify(
    buildInstanceSbom(input({ swampVersion: "20261219.000000.0" })),
  );
  assertNotEquals(a, changed);
});

Deno.test("buildInstanceSbom: a library shared by extensions and local code is one component", () => {
  const bom = buildInstanceSbom(input());
  const purl = "pkg:generic/jsr/std/path@1.1.4";
  assertEquals(bom.components.filter((c) => c.purl === purl).length, 1);
  const lib = component(bom, purl);
  assertEquals(prop(lib, "swamp:direct"), "true");
  assertEquals(prop(lib, "swamp:source"), "extension bundle, installed source");
  const introducers = bom.dependencies
    .filter((d) => d.dependsOn.includes(purl))
    .map((d) => d.ref);
  assertEquals(introducers, [
    REF.local,
    "pkg:generic/swamp/swamp/git@2026.12.01.1",
  ]);
});

Deno.test("buildInstanceSbom: the root links swamp, deno, os, extensions and local", () => {
  const bom = buildInstanceSbom(input());
  const root = bom.dependencies.find((d) => d.ref === REF.root)!;
  assertEquals(root.dependsOn, [
    REF.deno,
    REF.local,
    REF.os,
    "pkg:generic/swamp/swamp/git@2026.12.01.1",
    "pkg:generic/swamp/swamp/serve-hub@2026.11.29.2",
    REF.swamp,
  ]);
  const app = bom.dependencies.find((d) =>
    d.ref === "app:@swamp/serve-hub/@swamp/serve-hub"
  )!;
  assertEquals(app.dependsOn, [
    "pkg:npm/%40types/react@19.3.3",
    "pkg:npm/d3-array@3.2.5",
  ]);
  assertEquals(
    prop(component(bom, "pkg:npm/d3-array@3.2.5"), "swamp:source"),
    "bun.lock",
  );
  const ext = component(bom, "pkg:generic/swamp/swamp/serve-hub@2026.11.29.2");
  assertEquals(ext?.licenses, [{ license: { id: "AGPL-3.0-or-later" } }]);
  assertEquals(prop(ext, "swamp:completeness"), "complete");
  for (const d of bom.dependencies) {
    for (const ref of d.dependsOn) {
      assertEquals(component(bom, ref) !== undefined, true, ref);
    }
  }
});

Deno.test("worstCompleteness: unknown values count as worst", () => {
  assertEquals(worstCompleteness({ extensions: [], local: null }), "complete");
  assertEquals(
    worstCompleteness({
      extensions: [{
        name: "@a/b",
        version: "1",
        packages: { packages: [], completeness: "something-new" },
      }],
      local: null,
    }),
    "something-new",
  );
});

Deno.test("licenses: 1.6 ids, valid expressions, and names for the rest", () => {
  const table: [string, unknown][] = [
    ["MIT", [{ license: { id: "MIT" } }]],
    ["AGPL-3.0-or-later", [{ license: { id: "AGPL-3.0-or-later" } }]],
    ["Proprietary", [{ license: { name: "Proprietary" } }]],
    ["UNLICENSED", [{ license: { name: "UNLICENSED" } }]],
    ["BSD", [{ license: { name: "BSD" } }]],
    ["MIT OR Apache-2.0", [{ expression: "MIT OR Apache-2.0" }]],
    [
      "Apache-2.0 AND (MIT OR GPL-2.0-only)",
      [{ expression: "Apache-2.0 AND (MIT OR GPL-2.0-only)" }],
    ],
    [
      "GPL-3.0-only WITH Classpath-exception-2.0",
      [{ expression: "GPL-3.0-only WITH Classpath-exception-2.0" }],
    ],
    ["LicenseRef-acme", [{ expression: "LicenseRef-acme" }]],
    ["MIT OR LicenseRef-acme", [{ expression: "MIT OR LicenseRef-acme" }]],
    ["GPL-2.0+", [{ license: { id: "GPL-2.0+" } }]],
    ["Apache-2.0+", [{ expression: "Apache-2.0+" }]],
    ["mit or apache-2.0", [{ license: { name: "mit or apache-2.0" } }]],
    ["MIT AND", [{ license: { name: "MIT AND" } }]],
    ["Proprietary OR MIT", [{ license: { name: "Proprietary OR MIT" } }]],
    ["MIT WITH Apache-2.0", [{ license: { name: "MIT WITH Apache-2.0" } }]],
  ];
  for (const [value, expected] of table) {
    assertEquals(licenses(value), expected, value);
  }
});
