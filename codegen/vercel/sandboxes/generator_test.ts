import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import { parse } from "@std/yaml";
import {
  generateDescription,
  generateReadme,
  SANDBOX_WORKFLOW,
} from "./docs.ts";
import { FIXTURE_SPEC } from "./testFixtures.ts";
import {
  checkOperations,
  generateSandboxModel,
  globalArgs,
  methods,
  MODEL_NAMES,
  OPERATIONS,
  settings,
  type Spec,
  updatable,
} from "./generator.ts";
import { generateSandboxes, hasSandboxes } from "./package.ts";
import { formatFile } from "../../shared/version.ts";

Deno.test("an operation that is gone or deprecated is an error", () => {
  assertEquals(checkOperations(FIXTURE_SPEC), []);
  const spec = structuredClone(FIXTURE_SPEC);
  delete spec.paths!["/v4/sandboxes"];
  Object.assign(spec.paths!["/v2/sandboxes/{name}"].get as object, {
    deprecated: true,
  });
  assertEquals(checkOperations(spec), [
    "sandboxes: POST /v4/sandboxes is no longer in the spec",
    "sandboxes: GET /v2/sandboxes/{name} is deprecated",
  ]);
});

Deno.test("a spec without sandboxes is left alone", () => {
  assert(hasSandboxes(FIXTURE_SPEC));
  assert(!hasSandboxes({ paths: { "/v1/drives": {} } } as Spec));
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
    if (!last.startsWith("{")) assertStringIncludes(source, last);
  }
});

Deno.test("a new setting in the spec becomes an argument", () => {
  const spec = structuredClone(FIXTURE_SPEC);
  const body = (path: string, method: string) =>
    // deno-lint-ignore no-explicit-any
    (spec.paths![path][method] as any).requestBody
      .content["application/json"].schema.properties;
  body("/v4/sandboxes", "post").shiny = {
    type: "string",
    enum: ["a", "b"],
    description: "New\n thing",
  };
  const added = settings(spec, "POST /v4/sandboxes")
    .find(({ name }) => name === "shiny")!;
  assertEquals(
    added.zod,
    'z.enum(["a", "b"]).describe("New thing.").optional()',
  );
  assert(!updatable(spec).includes("shiny"));
  body("/v2/sandboxes/{name}", "patch").shiny = { type: "string" };
  assert(updatable(spec).includes("shiny"));
});

Deno.test("runtime, which Vercel deprecated, is not offered", () => {
  assert(!("runtime" in globalArgs(FIXTURE_SPEC, "sandbox")));
  assert(!updatable(FIXTURE_SPEC).includes("runtime"));
});

Deno.test("models carry upgrades when they have them", () => {
  const source = generateSandboxModel({
    spec: FIXTURE_SPEC,
    model: "snapshot",
    version: "2026.01.01.1",
    upgradesBlock: "  upgrades: [],",
  });
  assertStringIncludes(
    source,
    'version: "2026.01.01.1",\n  upgrades: [],\n  globalArguments',
  );
});

Deno.test("the example workflow uses methods and inputs that exist", () => {
  const workflow = parse(SANDBOX_WORKFLOW) as {
    jobs: {
      steps: { task: { methodName: string; inputs?: object } }[];
    }[];
  };
  const known = new Map(
    methods(FIXTURE_SPEC, "sandbox").map(({ name, args }) => [name, args]),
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
  // Another type, so swamp refuses a call that leaves it out.
  const meant = ["upload.source", "download.source"];
  for (const model of MODEL_NAMES) {
    const globals = Object.keys(globalArgs(FIXTURE_SPEC, model));
    for (const { name, args } of methods(FIXTURE_SPEC, model)) {
      for (const [input, zod] of Object.entries(args)) {
        if (input === "name" || meant.includes(`${name}.${input}`)) continue;
        if (zod.includes('describe("Renamed to ')) continue;
        assert(!globals.includes(input), `${name}.${input}`);
      }
    }
  }
});

Deno.test("commands in the README name methods and inputs that exist", () => {
  const readme = generateReadme(FIXTURE_SPEC);
  const runs = [
    ...readme.matchAll(
      /method run sandbox (\w+)((?: \\\n)?(?:\s+--input '?(\w+)=)?)/g,
    ),
  ];
  assert(runs.length >= 4);
  for (const [, name, , input] of runs) {
    const method = methods(FIXTURE_SPEC, "sandbox")
      .find((method) => method.name === name);
    assert(method, name);
    if (input) assert(input in method.args, input);
  }
});

Deno.test("both texts list every method", () => {
  for (
    const text of [
      generateReadme(FIXTURE_SPEC),
      generateDescription(FIXTURE_SPEC),
    ]
  ) {
    for (const model of MODEL_NAMES) {
      for (const { name } of methods(FIXTURE_SPEC, model)) {
        assertStringIncludes(text, `| \`${name}\` |`);
      }
    }
  }
});

Deno.test("a release always has notes", async () => {
  const dir = await Deno.makeTempDir();
  try {
    const generate = () => generateSandboxes(FIXTURE_SPEC, dir, "2026.01.01");
    const first = await generate();
    assertStringIncludes(first.manifest.sourceCode, "First release");
    await Deno.mkdir(`${dir}/extensions/models/_lib`, { recursive: true });
    for (
      const { filePath, sourceCode } of [
        ...first.models,
        ...first.libFiles,
        first.manifest,
      ]
    ) {
      await Deno.writeTextFile(
        `${dir}/${filePath}`,
        await formatFile(sourceCode, filePath.slice(filePath.lastIndexOf("."))),
      );
    }
    // The README is missing, so only that differs.
    const second = await generate();
    assert(second.modelChanges.every(({ status }) => status === "unchanged"));
    assertStringIncludes(
      second.manifest.sourceCode,
      "Updated: shared code or documentation",
    );
  } finally {
    await Deno.remove(dir, { recursive: true });
  }
});
