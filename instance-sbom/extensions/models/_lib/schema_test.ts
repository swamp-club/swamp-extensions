// Built documents against the CycloneDX 1.6 JSON schemas, vendored from
// github.com/CycloneDX/specification at tag 1.6 (commit 55343ba1) under
// test_fixtures/cyclonedx-1.6/, so the test needs no network.

import { assert, assertEquals } from "jsr:@std/assert@1.0.19";
import { Ajv } from "npm:ajv@8.20.0";
import formats from "npm:ajv-formats@3.0.1";
import {
  buildInstanceSbom,
  type InventoryExtension,
  type MachineFacts,
} from "./cyclonedx.ts";
import { CYCLONEDX_16_SPDX_IDS } from "./spdx_ids.ts";

const FIXTURES = new URL(
  "../../../test_fixtures/cyclonedx-1.6/",
  import.meta.url,
);

async function fixture(name: string): Promise<Record<string, unknown>> {
  return JSON.parse(await Deno.readTextFile(new URL(name, FIXTURES)));
}

async function validator() {
  const ajv = new Ajv({ strict: false, allErrors: true });
  // the CommonJS module is the plugin, and carries itself as default for typings
  formats.default(ajv);
  // formats the 1.6 schema names that ajv-formats does not define
  ajv.addFormat("iri-reference", true);
  ajv.addFormat("idn-email", true);
  ajv.addSchema(await fixture("spdx.schema.json"), "spdx.schema.json");
  ajv.addSchema(await fixture("jsf-0.82.schema.json"), "jsf-0.82.schema.json");
  return ajv.compile(await fixture("bom-1.6.schema.json"));
}

function problems(
  errors: { instancePath: string; message?: string }[] | null | undefined,
): string {
  return (errors ?? []).map((e) => `${e.instancePath} ${e.message}`).join("; ");
}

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

function extension(name: string, license?: string): InventoryExtension {
  return {
    name,
    version: "2026.12.01.1",
    ...(license === undefined ? {} : { license }),
    packages: { packages: [], completeness: "complete" },
  };
}

const LICENSES = [
  "MIT",
  "Apache-2.0",
  "AGPL-3.0-or-later",
  "Proprietary",
  "UNLICENSED",
  "BSD",
  "MIT OR Apache-2.0",
  "Apache-2.0 AND (MIT OR GPL-2.0-only)",
  "GPL-3.0-only WITH Classpath-exception-2.0",
  "LicenseRef-acme",
  "mit or apache-2.0",
  "MIT AND",
  "Acme Software License, see LICENSE.txt",
];

Deno.test("schema: documents with every licence form are valid CycloneDX 1.6", async () => {
  const validate = await validator();
  for (const license of LICENSES) {
    const bom = buildInstanceSbom({
      toolVersion: "2026.12.18.1",
      swampVersion: "20261218.014708.0",
      denoVersion: "2.9.9",
      machine: MACHINE,
      inventory: {
        extensions: [extension("@acme/thing", license)],
        local: null,
      },
    });
    assert(validate(bom), `${license}: ${problems(validate.errors)}`);
  }
});

Deno.test("schema: a document with every component kind is valid CycloneDX 1.6", async () => {
  const validate = await validator();
  const bom = buildInstanceSbom({
    toolVersion: "2026.12.18.1",
    swampVersion: "20261218.014708.0",
    denoVersion: "2.9.9",
    machine: MACHINE,
    inventory: {
      extensions: [{
        ...extension("@swamp/serve-hub", "AGPL-3.0-or-later"),
        packages: {
          packages: [
            { registry: "jsr", name: "@std/path", version: "1.1.4" },
            {
              registry: "npm",
              name: "@types/react",
              version: "19.3.3",
              direct: true,
              locked: true,
            },
          ],
          otherCode: ["https://git.example.com/libs/"],
          apps: [{
            name: "@swamp/serve-hub",
            packages: [{ registry: "npm", name: "d3-array", version: "3.2.5" }],
            problems: ["bun.lock missing"],
          }],
          completeness: "versions-unknown",
          unrecognised: 2,
          unversioned: ["left-pad"],
        },
      }],
      local: {
        packages: [{ registry: "npm", name: "zod", version: "4.6.7" }],
        apps: [{ name: "local-app", packages: [] }],
        completeness: "complete",
      },
    },
  });
  const kinds = new Set(bom.components.map((c) => c.type));
  for (
    const kind of ["application", "framework", "operating-system", "library"]
  ) {
    assert(kinds.has(kind), kind);
  }
  assert(validate(bom), problems(validate.errors));
});

Deno.test("schema: the collector's SPDX ids are the 1.6 schema's enum", async () => {
  const spdx = await fixture("spdx.schema.json");
  assertEquals([...CYCLONEDX_16_SPDX_IDS], spdx.enum);
});
