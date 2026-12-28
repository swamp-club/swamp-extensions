// Checks the README and manifest text against the models, so a documented
// command cannot name a method or argument that does not exist.

import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import { parse } from "@std/yaml";
import { generateManifest } from "../shared/manifestGenerator.ts";
import {
  generateDescription,
  generateReadme,
  LABELS,
  SANDBOX_WORKFLOW,
  tokenCommands,
} from "./docs.ts";
import {
  generateExeDevModel,
  type ModelName,
} from "./extensionModelGenerator.ts";
import { generateExeDevLibFile, LIB_FILES } from "./libGenerator.ts";
import { MODELS } from "./resources.ts";
import { fixtureSchema } from "./testFixtures.ts";

// deno-lint-ignore no-explicit-any
type Json = any;

const schema = fixtureSchema();
const dir = await Deno.makeTempDir();
await Deno.mkdir(`${dir}/_lib`);
for (const name of LIB_FILES) {
  await Deno.writeTextFile(`${dir}/_lib/${name}`, generateExeDevLibFile(name));
}
const models: Record<string, Json> = {};
for (const model of Object.keys(MODELS) as ModelName[]) {
  await Deno.writeTextFile(
    `${dir}/${model}.ts`,
    generateExeDevModel({ model, schema, version: "1" }),
  );
  models[model] = (await import(`file://${dir}/${model}.ts`)).model;
}
await Deno.remove(dir, { recursive: true });

const readme = generateReadme(schema);
const description = generateDescription(schema);
const blocks = (text: string, lang: string) =>
  [...text.matchAll(new RegExp("```" + lang + "\\n([\\s\\S]*?)```", "g"))]
    .map((m) => m[1]);

Deno.test("documented commands name real models, methods and arguments", () => {
  let checked = 0;
  for (const text of [readme, description]) {
    const definitions: Record<string, Json> = {};
    const lines = blocks(text, "bash").join("\n").replaceAll("\\\n", " ")
      .split("\n");
    for (const line of lines) {
      const create = line.match(
        /model create @swamp\/exe-dev\/([\w-]+) ([\w-]+)/,
      );
      if (create) {
        const model = models[create[1]];
        assert(model, line);
        definitions[create[2]] = model;
        for (const [, arg] of line.matchAll(/--global-arg '?(\w+)=/g)) {
          assert(arg in model.globalArguments.shape, `${arg}: ${line}`);
          checked++;
        }
      }
      const run = line.match(/method run ([\w-]+) (\w+)/);
      if (run) {
        const method = definitions[run[1]]?.methods[run[2]];
        assert(method, line);
        const given = [...line.matchAll(/--input '?(\w+)(?::json)?=/g)].map((
          m,
        ) => m[1]);
        for (const arg of given) {
          assert(arg in method.arguments.shape, `${arg}: ${line}`);
        }
        const missing = Object.entries<Json>(method.arguments.shape)
          .filter(([arg, zod]) =>
            !given.includes(arg) && !zod.safeParse(undefined).success
          );
        assertEquals(missing.map(([arg]) => arg), [], line);
        checked++;
      }
    }
  }
  assert(checked > 12, `only ${checked} checked`);
});

Deno.test("the YAML examples fit the models", () => {
  const [share, integration, bucket, workflow] = blocks(readme, "yaml")
    .map((y) => parse(y) as Json);
  models.share.globalArguments.strict().parse(share.globalArguments);
  models.integration.globalArguments.strict().parse(
    integration.globalArguments,
  );
  models.integration.globalArguments.strict().parse(bucket.globalArguments);
  assertEquals(workflow, parse(SANDBOX_WORKFLOW));
  for (const job of workflow.jobs) {
    for (const { task } of job.steps) {
      models.vm.methods[task.methodName].arguments.parse(task.inputs ?? {});
    }
  }
  // Deleting after a failed create could delete a VM this run did not make.
  assertEquals(workflow.jobs.at(-1).dependsOn, [
    { job: "create", condition: { type: "succeeded" } },
    { job: "work", condition: { type: "completed" } },
  ]);
});

Deno.test("every method is listed, and the token covers every command", () => {
  for (const model of Object.values(models)) {
    for (const [method, def] of Object.entries<Json>(model.methods)) {
      for (const text of [readme, description]) {
        assertStringIncludes(text, `| \`${method}\` | ${def.description} |`);
      }
    }
  }
  for (
    const group of [["vm", "share"], ["integration"], ["ssh-key", "api-key"], [
      "domain",
    ], ["backup"]]
  ) {
    assertStringIncludes(readme, tokenCommands(...group as ModelName[]));
  }
  // The first token a reader makes must not be able to add keys.
  const first = readme.match(/--cmds="([^"]+)"/)![1];
  assertEquals(first, tokenCommands("vm", "share"));
  assert(!first.includes("ssh-key"));
});

Deno.test("README links lead to its own headings", () => {
  const headings = [...readme.matchAll(/^#+ (.+)$/gm)]
    .map((m) => m[1].toLowerCase().replace(/ /g, "-"));
  for (const [, anchor] of readme.matchAll(/\]\(#([^)]+)\)/g)) {
    assert(headings.includes(anchor), anchor);
  }
});

Deno.test("the manifest holds the description unchanged", () => {
  const manifest = parse(generateManifest({
    name: "@swamp/exe-dev",
    version: "2026.01.01.1",
    license: "MIT",
    description,
    labels: LABELS,
    modelFiles: ["vm.ts"],
  })) as Json;
  assertEquals(manifest.description.trimEnd(), description);
  assert(manifest.labels.length <= 20);
});
