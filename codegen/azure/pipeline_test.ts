// Pipeline tests: the merge rules between TypeSpec and Swagger models, and a
// full generateAzureModels run over a Swagger-only fixture checkout (no
// TypeSpec compiler needed).

import {
  assert,
  assertEquals,
  assertRejects,
  assertStringIncludes,
} from "@std/assert";
import { join } from "@std/path";
import type { AzureModel } from "./extensionModelGenerator.ts";
import { ModelMerger } from "./merge.ts";
import {
  fileLimitError,
  findProjects,
  generateAzureModels,
  SPARSE_PATTERNS,
} from "./pipeline.ts";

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
    const first = await generateAzureModels({
      outputDir,
      schemaPath,
      namesPath: join(outputDir, "names.json"),
    });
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
    const second = await generateAzureModels({
      outputDir,
      schemaPath,
      namesPath: join(outputDir, "names.json"),
    });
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
      () =>
        generateAzureModels({
          outputDir,
          schemaPath,
          services: ["gadgt"],
          namesPath: join(outputDir, "names.json"),
        }),
      Error,
      "No Azure namespace named gadgt",
    );
    const ok = await generateAzureModels({
      outputDir,
      schemaPath,
      namesPath: join(outputDir, "names.json"),
      services: ["gadget"],
    });
    assertEquals([...ok.namespaces.keys()], ["gadget"]);
  } finally {
    await Deno.remove(schemaPath, { recursive: true });
    await Deno.remove(outputDir, { recursive: true });
  }
});

Deno.test("a published name is kept even when the naming rules would now say otherwise", async () => {
  const schemaPath = await fixtureSpecs();
  const outputDir = await Deno.makeTempDir();
  const namesPath = join(outputDir, "names.json");
  try {
    const first = await generateAzureModels({
      outputDir,
      schemaPath,
      namesPath,
    });
    assertEquals(first.errors, []);
    const record = JSON.parse(first.names.sourceCode) as Record<
      string,
      { type: string; file: string }
    >;
    const [id] = Object.keys(record).filter((k) =>
      record[k].type === "@swamp/azure/gadget/gadget"
    );
    assert(id, "the gadget model is recorded");
    // Pretend it was published under an older name.
    record[id] = {
      type: "@swamp/azure/gadget/legacy-gadget",
      file: "legacy_gadget.ts",
    };
    await Deno.writeTextFile(namesPath, JSON.stringify(record));
    const second = await generateAzureModels({
      outputDir,
      schemaPath,
      namesPath,
    });
    assertEquals(second.errors, []);
    const files = second.namespaces.get("gadget")!.models.map((m) =>
      m.filePath
    );
    assertEquals(files, ["extensions/models/legacy_gadget.ts"]);
    assert(
      second.namespaces.get("gadget")!.models[0].sourceCode.includes(
        `type: "@swamp/azure/gadget/legacy-gadget"`,
      ),
    );
  } finally {
    await Deno.remove(schemaPath, { recursive: true });
    await Deno.remove(outputDir, { recursive: true });
  }
});

Deno.test("a published model gone from the specs is kept and reported, not deleted", async () => {
  const schemaPath = await fixtureSpecs();
  const outputDir = await Deno.makeTempDir();
  const namesPath = join(outputDir, "names.json");
  try {
    await Deno.writeTextFile(
      namesPath,
      JSON.stringify({
        "Microsoft.Gadget/widgets /subscriptions/{}/resourcegroups/{}/providers/microsoft.gadget/widgets/{}":
          { type: "@swamp/azure/gadget/widget", file: "widget.ts" },
      }),
    );
    // As published: the retired model's file is on disk.
    const models = join(outputDir, "azure", "gadget", "extensions", "models");
    await Deno.mkdir(models, { recursive: true });
    await Deno.writeTextFile(join(models, "widget.ts"), "// published\n");
    const run = await generateAzureModels({ outputDir, schemaPath, namesPath });
    assertEquals(run.retired.map((e) => e.type), [
      "@swamp/azure/gadget/widget",
    ]);
    assertEquals(run.namespaces.get("gadget")!.keptModelFileNames, [
      "widget.ts",
    ]);
    // The record keeps it, marked retired, and adds the model this run
    // generated.
    const record = JSON.parse(run.names.sourceCode) as Record<
      string,
      { retired?: boolean }
    >;
    assertEquals(Object.keys(record).length, 2);
    assertEquals(Object.values(record).filter((e) => e.retired).length, 1);
    assertEquals(run.changeReport.retired, ["@swamp/azure/gadget/widget"]);
    // The next run still keeps it, but no longer reports it as breaking.
    await Deno.writeTextFile(namesPath, run.names.sourceCode);
    const next = await generateAzureModels({
      outputDir,
      schemaPath,
      namesPath,
    });
    assertEquals(next.retired.map((e) => e.type), [
      "@swamp/azure/gadget/widget",
    ]);
    assertEquals(next.changeReport.retired, []);
  } finally {
    await Deno.remove(schemaPath, { recursive: true });
    await Deno.remove(outputDir, { recursive: true });
  }
});

Deno.test("a new model whose name is published for another model fails generation", async () => {
  const schemaPath = await fixtureSpecs();
  const outputDir = await Deno.makeTempDir();
  const namesPath = join(outputDir, "names.json");
  try {
    await Deno.writeTextFile(
      namesPath,
      JSON.stringify({
        "Microsoft.Other/things /subscriptions/{}/providers/microsoft.other/things/{}":
          { type: "@swamp/azure/gadget/gadget", file: "gadget.ts" },
      }),
    );
    const run = await generateAzureModels({ outputDir, schemaPath, namesPath });
    assertEquals(run.errors.length, 1);
    assertStringIncludes(
      run.errors[0],
      "which is published for Microsoft.Other/things",
    );
  } finally {
    await Deno.remove(schemaPath, { recursive: true });
    await Deno.remove(outputDir, { recursive: true });
  }
});

Deno.test("a record that is not valid JSON stops generation instead of being re-seeded", async () => {
  const schemaPath = await fixtureSpecs();
  const outputDir = await Deno.makeTempDir();
  const namesPath = join(outputDir, "names.json");
  try {
    await Deno.writeTextFile(namesPath, "{ not json");
    await assertRejects(
      () => generateAzureModels({ outputDir, schemaPath, namesPath }),
      Error,
      "is not valid JSON",
    );
  } finally {
    await Deno.remove(schemaPath, { recursive: true });
    await Deno.remove(outputDir, { recursive: true });
  }
});

Deno.test("the sparse patterns check out specs and leave example files out", async () => {
  const dir = await Deno.makeTempDir();
  const git = async (cwd: string, ...args: string[]) => {
    const out = await new Deno.Command("git", { args, cwd }).output();
    assert(out.success, new TextDecoder().decode(out.stderr));
  };
  try {
    const src = join(dir, "src");
    const files = [
      "specification/widget/resource-manager/Microsoft.Widget/stable/2026-01-01/widget.json",
      "specification/widget/resource-manager/Microsoft.Widget/stable/2026-01-01/examples/Widget_Create.json",
      "specification/widget/resource-manager/Microsoft.Widget/Widget/main.tsp",
      "specification/widget/resource-manager/Microsoft.Widget/Widget/examples/2026-01-01/Widget_Get.json",
      "specification/common-types/resource-management/v5/types.json",
      "specification/widget/data-plane/widget.json",
    ];
    for (const f of files) {
      await Deno.mkdir(join(src, f, ".."), { recursive: true });
      await Deno.writeTextFile(join(src, f), "{}\n");
    }
    await git(src, "init", "-q");
    await git(src, "-c", "user.email=t@t", "-c", "user.name=t", "add", ".");
    await git(
      src,
      "-c",
      "user.email=t@t",
      "-c",
      "user.name=t",
      "commit",
      "-qm",
      "specs",
    );
    const clone = join(dir, "clone");
    await git(dir, "clone", "-q", "--sparse", `file://${src}`, clone);
    await git(clone, "sparse-checkout", "set", "--no-cone", ...SPARSE_PATTERNS);
    const present = (f: string) =>
      Deno.stat(join(clone, f)).then(() => true, () => false);
    assertEquals(
      await Promise.all(files.map(present)),
      [true, false, true, false, true, false],
    );
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("the file limit counts the retired models an extension keeps", () => {
  // 140 models and 6 more files fit; 5 kept retired models take it to 151.
  assertEquals(
    fileLimitError([{ name: "web", models: 140, retired: 0 }]),
    null,
  );
  const err = fileLimitError([{ name: "web", models: 140, retired: 5 }]);
  assert(err?.includes("web (151)"), err ?? "no error");
  assert(err?.includes("a published model keeps its extension"));
});

Deno.test("a replacement this run retires is reported by this run", async () => {
  const schemaPath = await fixtureSpecs();
  const outputDir = await Deno.makeTempDir();
  const namesPath = join(outputDir, "names.json");
  try {
    // A first run records the fixture's models; one of them is deprecated in
    // favour of a published widget model the specs no longer have.
    const first = await generateAzureModels({
      outputDir,
      schemaPath,
      namesPath,
    });
    const record = JSON.parse(first.names.sourceCode) as Record<
      string,
      { type: string; file: string; replacedBy?: string }
    >;
    const [id] = Object.keys(record).filter((k) =>
      record[k].type === "@swamp/azure/gadget/gadget"
    );
    record[id].replacedBy = "@swamp/azure/gadget/widget";
    record[
      "Microsoft.Gadget/widgets /subscriptions/{}/resourcegroups/{}/providers/microsoft.gadget/widgets/{}"
    ] = { type: "@swamp/azure/gadget/widget", file: "widget.ts" };
    await Deno.writeTextFile(namesPath, JSON.stringify(record));
    const models = join(outputDir, "azure", "gadget", "extensions", "models");
    await Deno.mkdir(models, { recursive: true });
    await Deno.writeTextFile(join(models, "widget.ts"), "// published\n");
    const run = await generateAzureModels({ outputDir, schemaPath, namesPath });
    assertEquals(run.retired.map((e) => e.type), [
      "@swamp/azure/gadget/widget",
    ]);
    assert(
      run.errors.some((e) =>
        e.includes("replaced by @swamp/azure/gadget/widget") &&
        e.includes("retired")
      ),
      run.errors.join("\n"),
    );
  } finally {
    await Deno.remove(schemaPath, { recursive: true });
    await Deno.remove(outputDir, { recursive: true });
  }
});

Deno.test("a model replaced by another is removed, reported and keeps its name", async () => {
  const schemaPath = await fixtureSpecs();
  const outputDir = await Deno.makeTempDir();
  const namesPath = join(outputDir, "names.json");
  try {
    // A second resource beside the gadget.
    const dir = join(
      schemaPath,
      "azure-rest-api-specs/specification/gadget/resource-manager/Microsoft.Gadget/stable/2024-01-01",
    );
    const WIDGET = GADGET.replace(
      "/gadgets/{gadgetName}",
      "/widgets/{widgetName}",
    );
    await Deno.writeTextFile(
      join(dir, "widget.json"),
      JSON.stringify({
        swagger: "2.0",
        paths: {
          [WIDGET]: {
            get: {
              operationId: "Widgets_Get",
              responses: {
                "200": { schema: { $ref: "#/definitions/Widget" } },
              },
            },
            put: {
              operationId: "Widgets_CreateOrUpdate",
              parameters: [{
                name: "body",
                in: "body",
                schema: { $ref: "#/definitions/Widget" },
              }],
              responses: {
                "200": { schema: { $ref: "#/definitions/Widget" } },
              },
            },
          },
        },
        definitions: {
          Widget: { properties: { id: { type: "string", readOnly: true } } },
        },
      }),
    );
    const first = await generateAzureModels({
      outputDir,
      schemaPath,
      namesPath,
    });
    assertEquals(first.errors, []);
    const record = JSON.parse(first.names.sourceCode) as Record<
      string,
      { type: string; file: string; replacedBy?: string }
    >;
    const [id] = Object.keys(record).filter((k) =>
      record[k].type === "@swamp/azure/gadget/gadget"
    );
    record[id].replacedBy = "@swamp/azure/gadget/widget";
    await Deno.writeTextFile(namesPath, JSON.stringify(record));
    // As published: both files on disk.
    const models = join(outputDir, "azure", "gadget", "extensions", "models");
    await Deno.mkdir(models, { recursive: true });
    for (const m of first.namespaces.get("gadget")!.models) {
      await Deno.writeTextFile(
        join(outputDir, "azure", "gadget", m.filePath),
        m.sourceCode,
      );
    }
    const run = await generateAzureModels({ outputDir, schemaPath, namesPath });
    assertEquals(run.errors, []);
    const ns = run.namespaces.get("gadget")!;
    // Not generated, so the writer prunes its file; not kept either.
    assertEquals(ns.models.map((m) => m.filePath), [
      "extensions/models/widget.ts",
    ]);
    assertEquals(ns.keptModelFileNames, []);
    assert(
      ns.manifest.sourceCode.includes(
        "Removed: @swamp/azure/gadget/gadget; use @swamp/azure/gadget/widget",
      ),
      ns.manifest.sourceCode,
    );
    assertEquals(run.changeReport.removed, [{
      type: "@swamp/azure/gadget/gadget",
      replacedBy: "@swamp/azure/gadget/widget",
    }]);
    // The record keeps the name and the replacement.
    const next = JSON.parse(run.names.sourceCode) as typeof record;
    assertEquals(next[id].replacedBy, "@swamp/azure/gadget/widget");
  } finally {
    await Deno.remove(schemaPath, { recursive: true });
    await Deno.remove(outputDir, { recursive: true });
  }
});

/** The fixture's specs plus one provider operation (a name check). */
async function fixtureWithProviderOp(): Promise<
  { root: string; file: string }
> {
  const root = await fixtureSpecs();
  const file = join(
    root,
    "azure-rest-api-specs/specification/gadget/resource-manager/Microsoft.Gadget/stable/2024-01-01/provider.json",
  );
  await Deno.writeTextFile(
    file,
    JSON.stringify({
      swagger: "2.0",
      paths: {
        "/subscriptions/{subscriptionId}/providers/Microsoft.Gadget/checkNameAvailability":
          {
            post: {
              operationId: "Gadgets_CheckNameAvailability",
              description: "Checks a gadget name.",
              parameters: [{
                name: "body",
                in: "body",
                schema: { $ref: "#/definitions/NameCheck" },
              }],
              responses: {
                "200": { schema: { $ref: "#/definitions/NameCheckResult" } },
              },
            },
          },
      },
      definitions: {
        NameCheck: { properties: { name: { type: "string" } } },
        NameCheckResult: { properties: { nameAvailable: { type: "boolean" } } },
      },
    }),
  );
  return { root, file };
}

/** Writes and formats a namespace's output, as the generate command does. */
async function writeNamespace(
  outputDir: string,
  ns: string,
  r: Awaited<ReturnType<typeof generateAzureModels>>,
) {
  const n = r.namespaces.get(ns)!;
  const out = join(outputDir, "azure", ns);
  for (
    const f of [
      n.libFile,
      ...n.models,
      n.manifest,
      n.readmeFile,
      n.licenseFile,
      n.denoConfigFile,
    ]
  ) {
    const p = join(out, f.filePath);
    await Deno.mkdir(p.slice(0, p.lastIndexOf("/")), { recursive: true });
    await Deno.writeTextFile(p, f.sourceCode);
  }
  const fmt = await new Deno.Command(Deno.execPath(), {
    args: ["fmt", "--no-config", out],
  }).output();
  assert(fmt.success, new TextDecoder().decode(fmt.stderr));
}

Deno.test("provider model: generated, recorded, stable, re-seeded, retired when its operations go", async () => {
  const { root: schemaPath, file } = await fixtureWithProviderOp();
  const outputDir = await Deno.makeTempDir();
  const namesPath = join(outputDir, "names.json");
  try {
    const first = await generateAzureModels({
      outputDir,
      schemaPath,
      namesPath,
    });
    assertEquals(first.errors, []);
    const ns = first.namespaces.get("gadget")!;
    assertEquals(ns.models.map((m) => m.filePath), [
      "extensions/models/gadget.ts",
      "extensions/models/provider.ts",
    ]);
    const provider = ns.models[1].sourceCode;
    assertStringIncludes(provider, `type: "@swamp/azure/gadget/provider"`);
    assertStringIncludes(provider, `"resourceType": "checkNameAvailability"`);
    assertStringIncludes(provider, `"checkNameAvailability": {`);
    // The README's example stays the resource model.
    assertStringIncludes(
      ns.readmeFile.sourceCode,
      "@swamp/azure/gadget/gadget",
    );
    const record = JSON.parse(first.names.sourceCode) as Record<
      string,
      { type: string; methods?: Record<string, string> }
    >;
    const id = "microsoft.gadget provider gadget";
    assertEquals(record[id].type, "@swamp/azure/gadget/provider");
    assertEquals(Object.values(record[id].methods ?? {}), [
      "checkNameAvailability",
    ]);

    // Written out, with no record on disk: the second run seeds it from the
    // files (provider model included) and changes nothing.
    await writeNamespace(outputDir, "gadget", first);
    const second = await generateAzureModels({
      outputDir,
      schemaPath,
      namesPath,
    });
    assertEquals(second.errors, []);
    assertEquals(
      second.namespaces.get("gadget")!.modelChanges.map((c) => c.status),
      ["unchanged", "unchanged"],
    );
    assertEquals(second.namespaces.get("gadget")!.hasChanges, false);
    assertEquals(
      (JSON.parse(second.names.sourceCode) as typeof record)[id].methods,
      record[id].methods,
    );

    // The operation gone from the specs: the published model is retired and
    // kept, not deleted.
    await Deno.writeTextFile(namesPath, second.names.sourceCode);
    await Deno.remove(file);
    const third = await generateAzureModels({
      outputDir,
      schemaPath,
      namesPath,
    });
    assertEquals(third.retired.map((e) => e.type), [
      "@swamp/azure/gadget/provider",
    ]);
    assertEquals(third.namespaces.get("gadget")!.keptModelFileNames, [
      "provider.ts",
    ]);
  } finally {
    await Deno.remove(schemaPath, { recursive: true });
    await Deno.remove(outputDir, { recursive: true });
  }
});

Deno.test("a filtered run leaves other extensions' provider models alone", async () => {
  const { root: schemaPath } = await fixtureWithProviderOp();
  // A second namespace with only a provider operation: a provider-only
  // extension.
  const dir = join(
    schemaPath,
    "azure-rest-api-specs/specification/rates/resource-manager/Microsoft.Rates/stable/2024-01-01",
  );
  await Deno.mkdir(dir, { recursive: true });
  await Deno.writeTextFile(
    join(dir, "rates.json"),
    JSON.stringify({
      swagger: "2.0",
      paths: {
        "/subscriptions/{subscriptionId}/providers/Microsoft.Rates/rateCard": {
          get: {
            operationId: "RateCard_Get",
            responses: {
              "200": { schema: { $ref: "#/definitions/RateCard" } },
            },
          },
        },
      },
      definitions: {
        RateCard: { properties: { currency: { type: "string" } } },
      },
    }),
  );
  const outputDir = await Deno.makeTempDir();
  const namesPath = join(outputDir, "names.json");
  try {
    const all = await generateAzureModels({ outputDir, schemaPath, namesPath });
    assertEquals(all.errors, []);
    // The provider-only namespace is an extension with just its provider model.
    assertEquals(all.namespaces.get("rates")!.models.map((m) => m.filePath), [
      "extensions/models/provider.ts",
    ]);
    // As published: its files on disk, so a wrongful retirement would show.
    await writeNamespace(outputDir, "rates", all);
    await Deno.writeTextFile(namesPath, all.names.sourceCode);
    // Generating gadget only: the rates provider model is not retired.
    const one = await generateAzureModels({
      outputDir,
      schemaPath,
      namesPath,
      services: ["gadget"],
    });
    assertEquals(one.errors, []);
    assertEquals(one.retired, []);
    const record = JSON.parse(one.names.sourceCode) as Record<
      string,
      { retired?: boolean }
    >;
    assertEquals(record["microsoft.rates provider rates"].retired, undefined);
    // Naming a provider-only extension is no typo.
    const rates = await generateAzureModels({
      outputDir,
      schemaPath,
      namesPath,
      services: ["rates"],
    });
    assertEquals([...rates.namespaces.keys()], ["rates"]);
  } finally {
    await Deno.remove(schemaPath, { recursive: true });
    await Deno.remove(outputDir, { recursive: true });
  }
});

Deno.test("an operation below a resource becomes a method of its model, and is recorded", async () => {
  const schemaPath = await fixtureSpecs();
  const dir = join(
    schemaPath,
    "azure-rest-api-specs/specification/gadget/resource-manager/Microsoft.Gadget/stable/2024-01-01",
  );
  await Deno.writeTextFile(
    join(dir, "nested.json"),
    JSON.stringify({
      swagger: "2.0",
      paths: {
        [`${GADGET}/fabrics/{fabricName}/refreshContainers`]: {
          post: {
            operationId: "Fabrics_RefreshContainers",
            description: "Refreshes a fabric's containers.",
            responses: { "202": {} },
          },
        },
      },
    }),
  );
  const outputDir = await Deno.makeTempDir();
  const namesPath = join(outputDir, "names.json");
  try {
    const run = await generateAzureModels({ outputDir, schemaPath, namesPath });
    assertEquals(run.errors, []);
    const gadget = run.namespaces.get("gadget")!.models[0].sourceCode;
    assertStringIncludes(gadget, `"refreshContainers": {`);
    // The fabric is a method argument; the gadget's own path fills from its
    // global arguments.
    assertStringIncludes(gadget, `"fabricName": z.string()`);
    assertStringIncludes(gadget, "Refreshes a fabric's containers.");
    const record = JSON.parse(run.names.sourceCode) as Record<
      string,
      { type: string; methods?: Record<string, string> }
    >;
    const gadgetMethods = Object.values(record).find((e) =>
      e.type === "@swamp/azure/gadget/gadget"
    )!.methods!;
    assert(
      Object.values(gadgetMethods).includes("refreshContainers"),
      JSON.stringify(gadgetMethods),
    );
  } finally {
    await Deno.remove(schemaPath, { recursive: true });
    await Deno.remove(outputDir, { recursive: true });
  }
});

Deno.test("a type segment that is an enum parameter becomes one model per value (DNS record sets)", async () => {
  const schemaPath = await fixtureSpecs();
  const dir = join(
    schemaPath,
    "azure-rest-api-specs/specification/gadget/resource-manager/Microsoft.Gadget/stable/2024-01-01",
  );
  const RS = `${GADGET}/{recordType}/{relativeRecordSetName}`;
  const recordType = {
    name: "recordType",
    in: "path",
    required: true,
    type: "string",
    enum: ["A", "CNAME"],
  };
  const rel = {
    name: "relativeRecordSetName",
    in: "path",
    required: true,
    type: "string",
  };
  await Deno.writeTextFile(
    join(dir, "records.json"),
    JSON.stringify({
      swagger: "2.0",
      paths: {
        [RS]: {
          get: {
            operationId: "RecordSets_Get",
            parameters: [recordType, rel],
            responses: {
              "200": { schema: { $ref: "#/definitions/RecordSet" } },
            },
          },
          put: {
            operationId: "RecordSets_CreateOrUpdate",
            parameters: [recordType, rel, {
              name: "body",
              in: "body",
              schema: { $ref: "#/definitions/RecordSet" },
            }],
            responses: {
              "200": { schema: { $ref: "#/definitions/RecordSet" } },
            },
          },
        },
      },
      definitions: {
        RecordSet: {
          properties: {
            id: { type: "string", readOnly: true },
            properties: { properties: { TTL: { type: "integer" } } },
          },
        },
      },
    }),
  );
  const outputDir = await Deno.makeTempDir();
  try {
    const run = await generateAzureModels({
      outputDir,
      schemaPath,
      namesPath: join(outputDir, "names.json"),
    });
    assertEquals(run.errors, []);
    const files = run.namespaces.get("gadget")!.models.map((m) => m.filePath);
    assertEquals(files.filter((f) => f.includes("record_set")), [
      "extensions/models/gadget_a_record_set.ts",
      "extensions/models/gadget_cname_record_set.ts",
    ]);
    const a = run.namespaces.get("gadget")!.models.find((m) =>
      m.filePath.endsWith("gadget_a_record_set.ts")
    )!.sourceCode;
    assertStringIncludes(a, `type: "@swamp/azure/gadget/gadget-a-record-set"`);
    assertStringIncludes(a, `"resourceType": "gadgets/A"`);
    assertStringIncludes(a, "/gadgets/{gadgetName}/A/{relativeRecordSetName}");
    // Versions come from the history of the parameterised path.
    assertStringIncludes(a, `"2024-01-01"`);
  } finally {
    await Deno.remove(schemaPath, { recursive: true });
    await Deno.remove(outputDir, { recursive: true });
  }
});

Deno.test("an expanded value has only the API versions that list it", async () => {
  const schemaPath = await fixtureSpecs();
  const base = join(
    schemaPath,
    "azure-rest-api-specs/specification/gadget/resource-manager/Microsoft.Gadget/stable",
  );
  const RS = `${GADGET}/{recordType}/{relativeRecordSetName}`;
  const spec = (values: string[]) =>
    JSON.stringify({
      swagger: "2.0",
      paths: {
        [RS]: {
          get: {
            operationId: "RecordSets_Get",
            parameters: [
              {
                name: "recordType",
                in: "path",
                required: true,
                type: "string",
                enum: values,
              },
              {
                name: "relativeRecordSetName",
                in: "path",
                required: true,
                type: "string",
              },
            ],
            responses: {
              "200": { schema: { $ref: "#/definitions/RecordSet" } },
            },
          },
        },
      },
      definitions: {
        RecordSet: { properties: { id: { type: "string", readOnly: true } } },
      },
    });
  // CNAME arrives in the later version.
  await Deno.mkdir(join(base, "2023-01-01"), { recursive: true });
  await Deno.writeTextFile(
    join(base, "2023-01-01", "gadget.json"),
    await Deno.readTextFile(join(base, "2024-01-01", "gadget.json")),
  );
  await Deno.writeTextFile(
    join(base, "2023-01-01", "records.json"),
    spec(["A"]),
  );
  await Deno.writeTextFile(
    join(base, "2024-01-01", "records.json"),
    spec(["A", "CNAME"]),
  );
  const outputDir = await Deno.makeTempDir();
  try {
    const run = await generateAzureModels({
      outputDir,
      schemaPath,
      namesPath: join(outputDir, "names.json"),
    });
    assertEquals(run.errors, []);
    const src = (f: string) =>
      run.namespaces.get("gadget")!.models.find((m) => m.filePath.endsWith(f))!
        .sourceCode;
    const versions = (s: string) =>
      /"knownApiVersions": (\[[^\]]*\])/.exec(s)![1].replace(/\s/g, "");
    assertEquals(
      versions(src("gadget_a_record_set.ts")),
      `["2024-01-01","2023-01-01"]`,
    );
    assertEquals(versions(src("gadget_cname_record_set.ts")), `["2024-01-01"]`);
  } finally {
    await Deno.remove(schemaPath, { recursive: true });
    await Deno.remove(outputDir, { recursive: true });
  }
});

Deno.test("operations with no model of their namespace above them become provider methods with arguments", async () => {
  const schemaPath = await fixtureSpecs();
  const dir = join(
    schemaPath,
    "azure-rest-api-specs/specification/gadget/resource-manager/Microsoft.Gadget/stable/2024-01-01",
  );
  const SUBP = "/subscriptions/{subscriptionId}/providers";
  await Deno.writeTextFile(
    join(dir, "handover.json"),
    JSON.stringify({
      swagger: "2.0",
      paths: {
        // No modelled resource above it: a catalog browsed by publisher.
        [`${SUBP}/Microsoft.Gadget/catalog/{publisherName}/types`]: {
          get: {
            operationId: "Catalog_ListTypes",
            responses: { "200": { schema: { $ref: "#/definitions/List" } } },
          },
        },
        // Another provider's operation under a gadget: Microsoft.Gizmo's.
        [`${GADGET}/providers/Microsoft.Gizmo/reports`]: {
          post: {
            operationId: "Reports_Query",
            responses: { "200": { schema: { $ref: "#/definitions/List" } } },
          },
        },
      },
      definitions: {
        List: {
          properties: { value: { type: "array", items: { type: "string" } } },
        },
      },
    }),
  );
  const outputDir = await Deno.makeTempDir();
  try {
    const run = await generateAzureModels({
      outputDir,
      schemaPath,
      namesPath: join(outputDir, "names.json"),
    });
    assertEquals(run.errors, []);
    const provider = (ns: string) =>
      run.namespaces.get(ns)?.models.find((m) =>
        m.filePath.endsWith("provider.ts")
      )?.sourceCode ?? "";
    const gadget = provider("gadget");
    assertStringIncludes(gadget, `"listTypes": {`);
    assertStringIncludes(gadget, `"publisherName": z.string()`);
    assertStringIncludes(gadget, `"resourceType": "catalog/types"`);
    // Microsoft.Gizmo has no resource of its own here: a new provider model,
    // the gadget's path parameters its method's arguments.
    const gizmo = provider("gizmo");
    assertStringIncludes(gizmo, `type: "@swamp/azure/gizmo/provider"`);
    assertStringIncludes(gizmo, `"query": {`);
    assertStringIncludes(gizmo, `"gadgetName": z.string()`);
    assertStringIncludes(gizmo, `"resourceGroupName": z.string()`);
  } finally {
    await Deno.remove(schemaPath, { recursive: true });
    await Deno.remove(outputDir, { recursive: true });
  }
});
