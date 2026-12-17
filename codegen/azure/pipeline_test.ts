// Pipeline tests: the merge rules between TypeSpec and Swagger models, and a
// full generateAzureModels run over a Swagger-only fixture checkout (no
// TypeSpec compiler needed).

import { assert, assertEquals, assertRejects } from "@std/assert";
import { join } from "@std/path";
import type { AzureModel } from "./extensionModelGenerator.ts";
import { ModelMerger } from "./merge.ts";
import { findProjects, generateAzureModels } from "./pipeline.ts";

function model(over: {
  key: string;
  fileName: string;
  source: "typespec" | "swagger";
  hasStable?: boolean;
  newestVersion?: string;
  knownVersions?: number;
  namespace?: string;
}): AzureModel {
  const m = {
    key: over.key,
    namespace: over.namespace ?? "widget",
    slug: over.fileName.replace(/\.ts$/, "").replace(/_/g, "-"),
    modelType: `@swamp/azure/${over.namespace ?? "widget"}/${over.fileName}`,
    fileName: over.fileName,
    globalArgNames: [],
    knownVersions: over.knownVersions ?? 1,
    hasStable: over.hasStable ?? true,
    newestVersion: over.newestVersion ?? "2025-01-01",
    report: { source: over.source },
    render: () => "",
  };
  return m as unknown as AzureModel;
}

const kept = (merger: ModelMerger, ns = "widget") =>
  [...(merger.byNamespace.get(ns)?.values() ?? [])].map((m) =>
    `${m.report.source}:${m.key}`
  ).sort();

Deno.test("merge: TypeSpec wins; Swagger only adds types TypeSpec doesn't declare", () => {
  const merger = new ModelMerger(null, new Set());
  merger.add(
    model({
      key: "Microsoft.Widget/widgets",
      fileName: "widget.ts",
      source: "typespec",
    }),
    "typespec",
  );
  merger.add(
    model({
      key: "Microsoft.Widget/widgets",
      fileName: "widget.ts",
      source: "swagger",
      knownVersions: 9,
    }),
    "swagger",
  );
  merger.add(
    model({
      key: "Microsoft.Widget/gadgets",
      fileName: "gadget.ts",
      source: "swagger",
    }),
    "swagger",
  );
  assertEquals(kept(merger), [
    "swagger:Microsoft.Widget/gadgets",
    "typespec:Microsoft.Widget/widgets",
  ]);
  assertEquals(merger.errors, []);
});

Deno.test("merge: two Swagger spellings of one name keep the stable, then newest, then widest", () => {
  const merger = new ModelMerger(null, new Set());
  merger.add(
    model({
      key: "Microsoft.Widget/sites/networkTrace",
      fileName: "site_network_trace.ts",
      source: "swagger",
      newestVersion: "2022-01-01",
    }),
    "swagger",
  );
  merger.add(
    model({
      key: "Microsoft.Widget/sites/networkTraces",
      fileName: "site_network_trace.ts",
      source: "swagger",
      newestVersion: "2024-01-01",
    }),
    "swagger",
  );
  merger.add(
    model({
      key: "Microsoft.Widget/sites/network-traces",
      fileName: "site_network_trace.ts",
      source: "swagger",
      hasStable: false,
      newestVersion: "2026-01-01-preview",
    }),
    "swagger",
  );
  assertEquals(kept(merger), ["swagger:Microsoft.Widget/sites/networkTraces"]);
  assertEquals(merger.skipped.map((s) => s.resource).sort(), [
    "Microsoft.Widget/sites/network-traces",
    "Microsoft.Widget/sites/networkTrace",
  ]);
});

Deno.test("merge: a preview-only TypeSpec predecessor yields to the stable type", () => {
  const merger = new ModelMerger(null, new Set());
  merger.add(
    model({
      key: "Microsoft.App/containerApps/labelHistory",
      fileName: "container_app_label_history.ts",
      source: "typespec",
      hasStable: false,
      namespace: "app",
    }),
    "typespec",
  );
  merger.add(
    model({
      key: "Microsoft.App/containerApps/labelHistories",
      fileName: "container_app_label_history.ts",
      source: "typespec",
      namespace: "app",
    }),
    "typespec",
  );
  assertEquals(kept(merger, "app"), [
    "typespec:Microsoft.App/containerApps/labelHistories",
  ]);
  assertEquals(
    merger.skipped[0].reason,
    "preview-only predecessor of Microsoft.App/containerApps/labelHistories",
  );
});

Deno.test("merge: two stable TypeSpec types on one name are an error", () => {
  const merger = new ModelMerger(null, new Set());
  merger.add(
    model({ key: "Microsoft.Widget/a", fileName: "x.ts", source: "typespec" }),
    "typespec",
  );
  merger.add(
    model({ key: "Microsoft.Widget/b", fileName: "x.ts", source: "typespec" }),
    "typespec",
  );
  assertEquals(merger.errors.length, 1);
  assert(merger.errors[0].includes("name clash"));
});

Deno.test("merge: Swagger does not stand in for a namespace whose TypeSpec failed", () => {
  const merger = new ModelMerger(null, new Set(["widget"]));
  merger.add(
    model({
      key: "Microsoft.Widget/widgets",
      fileName: "widget.ts",
      source: "swagger",
    }),
    "swagger",
  );
  assertEquals(kept(merger), []);
  assert(merger.skipped[0].reason.includes("TypeSpec failed"));
});

Deno.test("merge: the namespace filter applies to both sources", () => {
  const merger = new ModelMerger(new Set(["other"]), new Set());
  merger.add(
    model({
      key: "Microsoft.Widget/widgets",
      fileName: "widget.ts",
      source: "typespec",
    }),
    "typespec",
  );
  assertEquals(merger.byNamespace.size, 0);
});

// ------------------------------------------------------------ end to end

const GADGET =
  "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Gadget/gadgets/{gadgetName}";

async function fixtureSpecs(): Promise<string> {
  const root = await Deno.makeTempDir();
  const dir = join(
    root,
    "azure-rest-api-specs",
    "specification",
    "gadget",
    "resource-manager",
    "Microsoft.Gadget",
    "stable",
    "2024-01-01",
  );
  await Deno.mkdir(dir, { recursive: true });
  await Deno.writeTextFile(
    join(dir, "gadget.json"),
    JSON.stringify({
      swagger: "2.0",
      paths: {
        [GADGET]: {
          get: {
            operationId: "Gadgets_Get",
            responses: { "200": { schema: { $ref: "#/definitions/Gadget" } } },
          },
          put: {
            operationId: "Gadgets_CreateOrUpdate",
            parameters: [{
              name: "body",
              in: "body",
              schema: { $ref: "#/definitions/Gadget" },
            }],
            responses: { "200": { schema: { $ref: "#/definitions/Gadget" } } },
          },
        },
      },
      definitions: {
        Gadget: {
          required: ["location"],
          properties: {
            id: { type: "string", readOnly: true },
            location: { type: "string" },
            properties: { properties: { colour: { type: "string" } } },
          },
        },
      },
    }),
  );
  return root;
}

Deno.test("generateAzureModels builds Swagger-only namespaces and is stable on a second run", async () => {
  const schemaPath = await fixtureSpecs();
  const outputDir = await Deno.makeTempDir();
  try {
    assertEquals(
      await findProjects(join(schemaPath, "azure-rest-api-specs")),
      [],
    );
    const first = await generateAzureModels({ outputDir, schemaPath });
    assertEquals(first.errors, []);
    const ns = first.namespaces.get("gadget")!;
    assertEquals(ns.models.map((m) => m.filePath), [
      "extensions/models/gadget.ts",
    ]);
    assertEquals(ns.modelChanges[0].status, "new");
    assertEquals(first.reports[0].source, "swagger");
    assert(
      ns.models[0].sourceCode.includes(`type: "@swamp/azure/gadget/gadget"`),
    );

    // Write the output as the generate command does, then generate again.
    const out = join(outputDir, "azure", "gadget");
    for (
      const f of [
        ns.libFile,
        ...ns.models,
        ns.manifest,
        ns.readmeFile,
        ns.licenseFile,
        ns.denoConfigFile,
      ]
    ) {
      const p = join(out, f.filePath);
      await Deno.mkdir(p.slice(0, p.lastIndexOf("/")), { recursive: true });
      await Deno.writeTextFile(p, f.sourceCode);
    }
    // The writer formats its output; version detection compares formatted text.
    const fmt = await new Deno.Command(Deno.execPath(), {
      args: ["fmt", "--no-config", out],
    }).output();
    assert(fmt.success, new TextDecoder().decode(fmt.stderr));
    const second = await generateAzureModels({ outputDir, schemaPath });
    const again = second.namespaces.get("gadget")!;
    assertEquals(again.modelChanges.map((c) => c.status), ["unchanged"]);
    assertEquals(again.models[0].sourceCode, ns.models[0].sourceCode);
    assertEquals(again.hasChanges, false);
  } finally {
    await Deno.remove(schemaPath, { recursive: true });
    await Deno.remove(outputDir, { recursive: true });
  }
});

Deno.test("a namespace filter that matches nothing is an error, not an empty run", async () => {
  const schemaPath = await fixtureSpecs();
  const outputDir = await Deno.makeTempDir();
  try {
    await assertRejects(
      () => generateAzureModels({ outputDir, schemaPath, services: ["gadgt"] }),
      Error,
      "No Azure namespace named gadgt",
    );
    const ok = await generateAzureModels({
      outputDir,
      schemaPath,
      services: ["gadget"],
    });
    assertEquals([...ok.namespaces.keys()], ["gadget"]);
  } finally {
    await Deno.remove(schemaPath, { recursive: true });
    await Deno.remove(outputDir, { recursive: true });
  }
});
