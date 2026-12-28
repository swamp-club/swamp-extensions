import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import { parse } from "@std/yaml";
import {
  generateDescription,
  generateReadme,
  SANDBOX_WORKFLOW,
} from "./docs.ts";
import {
  checkCoverage,
  COVERAGE,
  type DaytonaSchema,
  generateDaytonaModel,
  globalArgs,
  methods,
  MODEL_NAMES,
  type Schema,
  settings,
} from "./generator.ts";
import { generateDaytonaModels } from "./pipeline.ts";
import { redact } from "./runtime/daytona.ts";
import { FIXTURE_SCHEMA } from "./testFixtures.ts";
import { formatFile } from "../shared/version.ts";

const changed = (change: (schema: DaytonaSchema) => void): DaytonaSchema => {
  const schema = structuredClone(FIXTURE_SCHEMA);
  change(schema);
  return schema;
};

const setting = (schema: DaytonaSchema, name: string) =>
  settings(schema).find((setting) => setting.name === name);

Deno.test("coverage reports drift in both directions", () => {
  assertEquals(checkCoverage(FIXTURE_SCHEMA), []);
  const schema = changed(({ api, toolbox }) => {
    delete api.paths!["/sandboxes/{sandbox_id}/pause"];
    delete api.paths!["/sandboxes/batch-wait"];
    Object.assign(api.paths!["/sandboxes"].post as object, {
      deprecated: true,
    });
    api.paths!["/sandboxes/{sandbox_id}/teleport"] = { post: {} };
    // Left out: deprecated, or in an area that is skipped.
    api.paths!["/sandboxes/old"] = { get: { deprecated: true } };
    api.paths!["/roles/new"] = { get: {} };
    delete toolbox.paths!["/files/upload"];
    toolbox.paths!["/robots"] = { get: {}, parameters: [] };
  });
  const note = "is new; use or skip it in codegen/daytona/generator.ts";
  assertEquals(checkCoverage(schema).map((e) => e.replace("coverage: ", "")), [
    "api: POST /sandboxes is deprecated",
    "api: POST /sandboxes/{sandbox_id}/pause is no longer in the spec",
    "api: GET /sandboxes/batch-wait is in the skip list but gone",
    `api: POST /sandboxes/{sandbox_id}/teleport ${note}`,
    "toolbox: POST /files/upload is no longer in the spec",
    `toolbox: GET /robots ${note}`,
  ]);
});

Deno.test("every operation listed is used by the runtime", async () => {
  let source = "";
  for await (
    const file of Deno.readDir(new URL("./runtime", import.meta.url))
  ) {
    source += await Deno.readTextFile(
      new URL(`./runtime/${file.name}`, import.meta.url),
    );
  }
  for (const operation of [...COVERAGE.api.used, ...COVERAGE.toolbox.used]) {
    const last = operation.split("/").at(-1)!;
    // The last part of a path is spelled out unless it is an ID.
    if (!last.startsWith("{")) {
      assert(source.includes(`/${last}`) || source.includes(`"${last}"`), last);
    }
  }
});

Deno.test("settings follow the spec", () => {
  const names = settings(FIXTURE_SCHEMA).map(({ name }) => name);
  for (const name of ["old", "name", "idempotency_key", "wait_seconds"]) {
    assert(!names.includes(name), name);
  }
  assertEquals(
    setting(FIXTURE_SCHEMA, "cpu")!.zod,
    'z.number().describe("Reserved CPU.").optional()',
  );
  const lifecycle = setting(FIXTURE_SCHEMA, "lifecycle_policy")!.zod;
  assertStringIncludes(
    lifecycle,
    'timeout_seconds: z.number().int().min(1).describe("Seconds before the action").optional()',
  );
  assertStringIncludes(
    lifecycle,
    'on_timeout: z.enum(["stop", "pause", "delete"]).optional()',
  );
  assertStringIncludes(
    setting(FIXTURE_SCHEMA, "secrets")!.zod,
    "z.array(z.union([z.string(), z.strictObject({ name: z.string(), env",
  );
  assertStringIncludes(
    setting(FIXTURE_SCHEMA, "persistent")!.zod,
    ".default(true)",
  );

  const long = changed(({ api }) => {
    api.components!.schemas!.Network.properties!.block_all.description =
      `First. Second one. ${"More ".repeat(100)}.`;
  });
  assertStringIncludes(
    setting(long, "network_policy")!.zod,
    'describe("First. Second one.")',
  );

  const schema = changed(({ api }) => {
    const { New, Network, Lifecycle } = api.components!.schemas!;
    New.properties!.shiny = { type: ["string", "null"], enum: ["a", "b"] };
    Network.properties!.quic = { type: "boolean" };
    Lifecycle.properties!.on_boredom = { type: "string" };
  });
  assertEquals(
    setting(schema, "shiny")!.zod,
    'z.enum(["a", "b"]).describe("The sandbox\'s shiny.").optional()',
  );
  assertStringIncludes(
    setting(schema, "network_policy")!.zod,
    "quic: z.boolean().optional()",
  );
  const source = generateDaytonaModel({
    schema,
    model: "sandbox",
    version: "1",
  });
  assertStringIncludes(source, '"shiny"');
  // The method that changes timeouts follows as well.
  assertStringIncludes(source, "on_boredom: z.string().optional()");
  assertStringIncludes(source, '"on_boredom"');
});

Deno.test("tokens are not among the stored fields", () => {
  const source = generateDaytonaModel({
    schema: FIXTURE_SCHEMA,
    model: "sandbox",
    version: "1",
  });
  assert(!source.includes("access_token"));
});

Deno.test("models carry upgrades when they have them", () => {
  assertStringIncludes(
    generateDaytonaModel({
      schema: FIXTURE_SCHEMA,
      model: "snapshot",
      version: "2026.01.01.1",
      upgradesBlock: "  upgrades: [],",
    }),
    'version: "2026.01.01.1",\n  upgrades: [],\n  globalArguments',
  );
});

Deno.test("the example workflow uses methods and inputs that exist", () => {
  const workflow = parse(SANDBOX_WORKFLOW) as {
    jobs: { steps: { task: { methodName: string; inputs?: object } }[] }[];
  };
  const known = new Map(
    methods(FIXTURE_SCHEMA, "sandbox").map(({ name, args }) => [name, args]),
  );
  const tasks = workflow.jobs.flatMap(({ steps }) =>
    steps.map(({ task }) => task)
  );
  assertEquals(tasks.length, 4);
  for (const { methodName, inputs } of tasks) {
    const args = known.get(methodName);
    assert(args, methodName);
    for (const input of Object.keys(inputs ?? {})) assert(input in args, input);
  }
});

Deno.test("no input is filled in from a global argument by accident", () => {
  // Here the definition's own value is what an omitted input should mean.
  const meant = ["set_labels.labels", "set_secrets.secrets"];
  for (const model of MODEL_NAMES) {
    const globals = Object.keys(globalArgs(FIXTURE_SCHEMA, model));
    for (const { name, args } of methods(FIXTURE_SCHEMA, model)) {
      for (const input of Object.keys(args)) {
        if (["name", "host"].includes(input)) continue;
        if (meant.includes(`${name}.${input}`)) continue;
        assert(!globals.includes(input), `${name}.${input}`);
      }
    }
  }
});

Deno.test("the README names methods, inputs and settings that exist", () => {
  const readme = generateReadme(FIXTURE_SCHEMA);
  const runs = [
    ...readme.matchAll(
      /method run sandbox (\w+)((?: \\\n)?(?:\s+--input '?(\w+)=)?)/g,
    ),
  ];
  assert(runs.length >= 4);
  for (const [, name, , input] of runs) {
    const method = methods(FIXTURE_SCHEMA, "sandbox").find((method) =>
      method.name === name
    );
    assert(method, name);
    if (input) assert(input in method.args, input);
  }
  const json = [
    ...readme.matchAll(/method run sandbox (\w+) \\\n {2}--input '(\{.*\})'/g),
  ];
  assertEquals(json.length, 1);
  for (const [, name, inputs] of json) {
    const method = methods(FIXTURE_SCHEMA, "sandbox").find((method) =>
      method.name === name
    )!;
    for (const input of Object.keys(JSON.parse(inputs))) {
      assert(input in method.args, input);
    }
  }
  // Each example is of the model of its section, or of a sandbox that uses it.
  let examples = 0;
  for (const section of readme.split(/\n## /)) {
    const model = MODEL_NAMES.find((name) =>
      section.startsWith(`\`@swamp/daytona/${name}\``)
    ) ?? "sandbox";
    for (const [, yaml] of section.matchAll(/```yaml\n(global[^`]*)```/g)) {
      const given = Object.keys(
        (parse(yaml) as { globalArguments: object }).globalArguments,
      );
      const fits = [model, "sandbox" as const].some((model) => {
        const args = globalArgs(FIXTURE_SCHEMA, model);
        return given.every((name) =>
          name in args
        );
      });
      assert(fits, yaml);
      examples++;
    }
  }
  assert(examples >= 9, String(examples));
});

Deno.test("both texts list every method", () => {
  for (
    const text of [
      generateReadme(FIXTURE_SCHEMA),
      generateDescription(FIXTURE_SCHEMA),
    ]
  ) {
    for (const model of MODEL_NAMES) {
      for (const { name } of methods(FIXTURE_SCHEMA, model)) {
        assertStringIncludes(text, `| \`${name}\` |`);
      }
    }
  }
});

Deno.test("a release always has notes, and drift still generates", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const schemaPath = `${dir}/schema.json`;
    const generate = async (schema: DaytonaSchema) => {
      await Deno.writeTextFile(schemaPath, JSON.stringify(schema));
      return await generateDaytonaModels({
        outputDir: `${dir}/out`,
        schemaPath,
      });
    };
    const first = await generate(FIXTURE_SCHEMA);
    assertEquals(first.errors, []);
    assertStringIncludes(first.manifest.sourceCode, "First release");
    await Deno.mkdir(`${dir}/out/extensions/models/_lib`, { recursive: true });
    for (
      const { filePath, sourceCode } of [
        ...first.models,
        ...first.supportFiles,
        first.manifest,
      ]
    ) {
      const extension = filePath.slice(filePath.lastIndexOf("."));
      await Deno.writeTextFile(
        `${dir}/out/${filePath}`,
        extension === ".txt"
          ? sourceCode
          : await formatFile(sourceCode, extension),
      );
    }
    const same = await generate(FIXTURE_SCHEMA);
    assertEquals(same.version, first.version);
    assert(same.modelChanges.every(({ status }) => status === "unchanged"));

    await Deno.remove(`${dir}/out/README.md`);
    assertStringIncludes(
      (await generate(FIXTURE_SCHEMA)).manifest.sourceCode,
      "Updated: shared code or documentation",
    );

    const drifted = await generate(changed(({ api }) => {
      api.paths!["/robots"] = { get: {} };
    }));
    assertEquals(drifted.errors.length, 1);
    assertEquals(
      drifted.models.length,
      MODEL_NAMES.length,
      "its output is complete",
    );
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});

Deno.test("a reference that goes around is an error", () => {
  const around: Schema = { $ref: "#/components/schemas/New" };
  const schema = changed(({ api }) => {
    api.components!.schemas!.New = around;
  });
  let message = "";
  try {
    settings(schema);
  } catch (error) {
    message = String(error);
  }
  assertStringIncludes(message, "goes around");
});

Deno.test("redact removes secrets but not every short value", () => {
  assertEquals(
    redact('a1b token-"x"-long token https://u:p@h/x?k=v 1', [
      'token-"x"-long',
      "1",
      "",
    ]),
    "a1b *** token https://***@h/x?*** 1",
  );
});
