import {
  assert,
  assertEquals,
  assertRejects,
  assertStringIncludes,
} from "@std/assert";
import { parse } from "@std/yaml";
import {
  generateDescription,
  generateReadme,
  SANDBOX_WORKFLOW,
  TEMPLATE_DEFINITION,
} from "./docs.ts";
import {
  checkCoverage,
  type E2bSchema,
  generateE2bModel,
  globalArgs,
  methods,
  MODEL_NAMES,
  OPERATIONS,
  type Schema,
  settings,
} from "./generator.ts";
import { generateE2bModels } from "./pipeline.ts";
import { messages } from "./runtime/command.ts";
import { redact } from "./runtime/e2b.ts";
import { FIXTURE_SCHEMA } from "./testFixtures.ts";
import { formatFile } from "../shared/version.ts";

const changed = (change: (schema: E2bSchema) => void): E2bSchema => {
  const schema = structuredClone(FIXTURE_SCHEMA);
  change(schema);
  return schema;
};

const setting = (schema: E2bSchema, name: string) =>
  settings(schema).find((setting) => setting.name === name);

Deno.test("coverage reports drift in both directions", () => {
  assertEquals(checkCoverage(FIXTURE_SCHEMA), []);
  const schema = changed(({ api, envd, volumes }) => {
    delete api.paths!["/sandboxes/{sandboxID}/pause"];
    delete api.paths!["/sandboxes/metrics"];
    Object.assign(api.paths!["/v2/sandboxes"].post as object, {
      deprecated: true,
    });
    api.paths!["/sandboxes/{sandboxID}/teleport"] = { post: {} };
    api.paths!["/robots"] = { get: {}, parameters: [] };
    // Left out: deprecated, or in an area that is skipped.
    api.paths!["/sandboxes/old"] = { get: { deprecated: true } };
    api.paths!["/unstable/sandboxes/new"] = { get: {} };
    envd.paths = {};
    delete volumes.paths!["/volumecontent/{volumeID}/file"].put;
    volumes.paths!["/volumecontent/{volumeID}/move"] = { post: {} };
  });
  schema.process = schema.process.replace("exit_code", "status_code");
  assertEquals(checkCoverage(schema).map((e) => e.replace("coverage: ", "")), [
    "POST /v2/sandboxes is deprecated",
    "POST /sandboxes/{sandboxID}/pause is no longer in the spec",
    "GET /sandboxes/metrics is in the skip list but gone",
    "POST /sandboxes/{sandboxID}/teleport is new; use or skip it in " +
    "codegen/e2b/generator.ts",
    "GET /robots is new; use or skip it in codegen/e2b/generator.ts",
    "GET /files is gone from the service inside sandboxes",
    "POST /files is gone from the service inside sandboxes",
    "PUT /volumecontent/{volumeID}/file is gone from the API for volumes",
    "POST /volumecontent/{volumeID}/move is new; use or skip it in " +
    "codegen/e2b/generator.ts",
    "the exit code is gone from the process protocol",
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
  for (const operation of OPERATIONS) {
    const last = operation.split("/").at(-1)!;
    // The last part of a path is spelled out unless it is an ID.
    if (!last.startsWith("{")) assertStringIncludes(source, `/${last}`);
  }
});

Deno.test("settings follow the spec", () => {
  assertEquals(setting(FIXTURE_SCHEMA, "secure"), undefined, "deprecated");
  assertEquals(
    setting(FIXTURE_SCHEMA, "cpuCount")!.zod,
    'z.number().int().min(1).describe("How many cores.").optional()',
  );
  const network = setting(FIXTURE_SCHEMA, "network")!.zod;
  // Only the values that can hold a key are marked.
  assertEquals(network.match(/sensitive: true/g)!.length, 2);
  assertStringIncludes(network, "z.strictObject({ allowPublicTraffic");
  assertStringIncludes(network, "address: z.string(), username");

  const schema = changed(({ api }) => {
    const { New, Network } = api.components!.schemas!;
    New.properties!.shiny = {
      type: "string",
      enum: ["a", "b"],
      description: "New\n thing",
    };
    Network.properties!.quic = { type: "boolean" };
  });
  assertEquals(
    setting(schema, "shiny")!.zod,
    'z.enum(["a", "b"]).describe("New thing.").optional()',
  );
  assertStringIncludes(
    setting(schema, "network")!.zod,
    "quic: z.boolean().optional()",
  );
  assertStringIncludes(
    generateE2bModel({ schema, model: "sandbox", version: "1" }),
    '"shiny"',
  );
});

Deno.test("the secret parts of a registry login are marked", () => {
  const registry = settings(FIXTURE_SCHEMA, "template")
    .find(({ name }) => name === "fromImageRegistry")!.zod;
  assertStringIncludes(registry, "z.union([z.strictObject({ type");
  assertEquals(registry.match(/sensitive: true/g)!.length, 2);
  const names = Object.keys(globalArgs(FIXTURE_SCHEMA, "template"));
  assert(!names.includes("alias") && !names.includes("force"), "left out");
});

Deno.test("the example template uses settings and steps that exist", () => {
  const { globalArguments } = parse(TEMPLATE_DEFINITION) as {
    globalArguments: { steps: object[] };
  };
  const args = globalArgs(FIXTURE_SCHEMA, "template");
  for (const name of Object.keys(globalArguments)) assert(name in args, name);
  for (const step of globalArguments.steps) {
    for (const name of Object.keys(step)) {
      assertStringIncludes(args.steps, `${name}: z.`);
    }
  }
});

Deno.test("tokens are not among the stored fields", () => {
  const source = generateE2bModel({
    schema: FIXTURE_SCHEMA,
    model: "sandbox",
    version: "1",
  });
  assert(!source.includes("envdAccessToken"));
});

Deno.test("models carry upgrades when they have them", () => {
  assertStringIncludes(
    generateE2bModel({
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
    methods("sandbox").map(({ name, args }) => [name, args]),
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
  const meant = [
    "set_timeout.timeout",
    "set_retention.pausedRetentionSeconds",
    "add_tags.tags",
    "remove_tags.tags",
  ];
  for (const model of MODEL_NAMES) {
    const globals = Object.keys(globalArgs(FIXTURE_SCHEMA, model));
    for (const { name, args } of methods(model)) {
      for (const [input, zod] of Object.entries(args)) {
        if (input === "name" || meant.includes(`${name}.${input}`)) continue;
        if (zod.includes('describe("Renamed to ')) continue;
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
    const method = methods("sandbox").find((method) => method.name === name);
    assert(method, name);
    if (input) assert(input in method.args, input);
  }
  const json = [
    ...readme.matchAll(/method run sandbox (\w+) \\\n {2}--input '(\{.*\})'/g),
  ];
  assertEquals(json.length, 2);
  for (const [, name, inputs] of json) {
    const method = methods("sandbox").find((method) => method.name === name)!;
    for (const input of Object.keys(JSON.parse(inputs))) {
      assert(input in method.args, input);
    }
  }
  const args = {
    ...globalArgs(FIXTURE_SCHEMA, "sandbox"),
    ...globalArgs(FIXTURE_SCHEMA, "secret"),
  };
  for (const [, name] of readme.matchAll(/globalArguments:\n {2}(\w+):/g)) {
    assert(name in args, name);
  }
});

Deno.test("both texts list every method", () => {
  for (
    const text of [generateReadme(FIXTURE_SCHEMA), generateDescription()]
  ) {
    for (const model of MODEL_NAMES) {
      for (const { name } of methods(model)) {
        assertStringIncludes(text, `| \`${name}\` |`);
      }
    }
  }
});

Deno.test("a release always has notes, and drift still generates", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const schemaPath = `${dir}/schema.json`;
    const generate = async (schema: E2bSchema) => {
      await Deno.writeTextFile(schemaPath, JSON.stringify(schema));
      return await generateE2bModels({ outputDir: `${dir}/out`, schemaPath });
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

Deno.test("messages are read however the stream is cut up", async () => {
  const encoder = new TextEncoder();
  const frame = (flag: number, json: string) => {
    const bytes = encoder.encode(json);
    return [flag, 0, 0, 0, bytes.length, ...bytes];
  };
  const bytes = new Uint8Array([...frame(0, '{"a":"é"}'), ...frame(2, "{}")]);
  for (const size of [1, 3, 7, bytes.length]) {
    const chunks: Uint8Array[] = [];
    for (let i = 0; i < bytes.length; i += size) {
      chunks.push(bytes.slice(i, i + size));
    }
    assertEquals(await Array.fromAsync(messages(chunks)), [
      { last: false, message: { a: "é" } },
      { last: true, message: {} },
    ]);
    await assertRejects(
      () => Array.fromAsync(messages([bytes.slice(0, -1)])),
      Error,
      "cut off",
    );
  }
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
