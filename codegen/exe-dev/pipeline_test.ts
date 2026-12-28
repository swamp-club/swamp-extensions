// Tests for reading the SDK sources, the coverage gate and generation.

import {
  assert,
  assertEquals,
  assertStringIncludes,
  assertThrows,
} from "@std/assert";
import {
  extractGlobalArgsFieldNames,
  stripUpgradesBlock,
} from "../shared/upgradesGenerator.ts";
import {
  generateExeDevModel,
  globalArgNames,
} from "./extensionModelGenerator.ts";
import { checkCoverage } from "./pipeline.ts";
import { MODELS, SKIPPED_COMMANDS } from "./resources.ts";
import { parseSdk } from "./schemaParser.ts";
import {
  COMMANDS_SOURCE,
  fixtureSchema,
  TYPES_SOURCE,
} from "./testFixtures.ts";

Deno.test("parseSdk reads commands, flags, help text and allowed values", () => {
  const { commands } = fixtureSchema();
  assertEquals(commands.ls, {
    description: "List your VMs",
    usage: "ls [-l] [name|pattern]",
    flags: {
      group: {
        kind: "string",
        description: "group VMs by none|tag",
        enum: ["none", "tag"],
      },
      l: { kind: "bool", description: "show detailed information" },
    },
    response: "VMListResponse",
  });
  assertEquals(commands.new.response, null);
  assert(commands.rm, "documents() calls count too");
  assert(commands.ssh, "ssh has its own transport method");
});

Deno.test("parseSdk resolves references, unions, nulls and records", () => {
  const { types } = fixtureSchema();
  assertEquals(
    types.VMListResponse.properties?.vms.items?.properties?.egress_policy,
    { type: "string" },
  );
  assertEquals(types.StatResponse.properties?.points.nullable, true);
  assertEquals(types.RmResponse.properties?.errors, {
    type: "object",
    additionalProperties: { type: "string" },
  });
  // The two variants merge, and `code`, typed differently in each, widens.
  const email = types.ShareReceiveEmailResponse.properties!;
  assertEquals(email.status, { type: "string" });
  assertEquals(email.code.type, "unknown");
});

Deno.test("parseSdk refuses sources it does not understand", () => {
  const parse = (commands: string, types: string) => () =>
    parseSdk(commands, types, "test");
  assertThrows(parse(COMMANDS_SOURCE, ""), Error, "CommandResults");
  assertThrows(parse("", TYPES_SOURCE), Error, "no transport calls");
  assertThrows(
    parse(COMMANDS_SOURCE.replace('l: "bool"', 'l: "duration"'), TYPES_SOURCE),
    Error,
    "unknown kind",
  );
  assertThrows(
    parse(COMMANDS_SOURCE, TYPES_SOURCE.replace("  ls: ", '  "gone": ')),
    Error,
    '"gone"',
  );
});

Deno.test("checkCoverage reports drift in both directions", () => {
  const schema = fixtureSchema();
  const models = {
    vm: {
      ls: { used: ["l"], ignored: { group: "printing" }, reads: ["vms"] },
      new: { generated: true },
    },
  };
  const skipped = Object.fromEntries(
    Object.keys(schema.commands).filter((c) => c !== "ls" && c !== "new")
      .map((c) => [c, "test"]),
  );
  assertEquals(checkCoverage(schema, models, skipped), []);

  // New upstream: a command, a flag on a hand-written command. A flag on a
  // generated command is picked up without help.
  schema.commands.teleport = { flags: {}, response: null };
  schema.commands.ls.flags.wide = { kind: "bool" };
  schema.commands.new.flags.gpu = { kind: "number" };
  // Gone upstream: a flag, a response field, a skipped command.
  delete schema.commands.ls.flags.l;
  delete schema.types.VMListResponse.properties!.vms;
  delete schema.commands.stat;
  const errors = checkCoverage(schema, models, skipped);
  assertEquals(errors.length, 5, errors.join("\n"));
  for (
    const text of ['"teleport"', "--wide", "--l", "returns vms", '"stat"']
  ) {
    assert(errors.some((e) => e.includes(text)), `no error about ${text}`);
  }
});

Deno.test("checkCoverage wants a documented command moved once the SDK has it", () => {
  const schema = fixtureSchema();
  const models = { backup: { "backup new": {} } };
  const skipped = Object.fromEntries(
    Object.keys(schema.commands).map((path) => [path, "not needed"]),
  );
  assertEquals(checkCoverage(schema, models, skipped), []);
  schema.commands["backup new"] = { flags: {}, response: null };
  const errors = checkCoverage(schema, models, skipped);
  assertEquals(errors.length, 1);
  assertStringIncludes(errors[0], "DOCUMENTED_COMMANDS");
});

Deno.test("the skip list and the models do not overlap", () => {
  for (const commands of Object.values(MODELS)) {
    for (const path of Object.keys(commands)) {
      assert(!(path in SKIPPED_COMMANDS), path);
    }
  }
});

Deno.test("generated vm model: arguments follow the flags", () => {
  const schema = fixtureSchema();
  const code = generateExeDevModel({
    model: "vm",
    schema,
    version: "2026.01.01.1",
  });
  assertStringIncludes(code, 'egress: z.enum(["integrations", "all"])');
  assertStringIncludes(code, "env: z.record(z.string(), z.string())");
  assertStringIncludes(
    code,
    "registryAuth: z.string().meta({ sensitive: true })",
  );
  assertStringIncludes(
    code,
    '{ arg: "setupScript", flag: "setup-script", kind: "string", secret: true }',
  );
  assert(!code.includes("sandbox"), "ignored flags are left out");
  assert(!code.includes("/dev/stdin"), "CLI-only advice is left out");

  for (const model of ["vm", "share"] as const) {
    const source = generateExeDevModel({ model, schema, version: "1" });
    assertEquals(
      extractGlobalArgsFieldNames(source).sort(),
      globalArgNames(schema, model).sort(),
    );
  }
});

Deno.test("a flag that collides with a connection argument is refused", () => {
  const schema = fixtureSchema();
  schema.commands.new.flags["base-url"] = { kind: "string" };
  assertThrows(
    () => generateExeDevModel({ model: "vm", schema, version: "1" }),
    Error,
    "collides",
  );
});

Deno.test("an upgrades block does not count as a change to the model", () => {
  const input = { model: "vm", schema: fixtureSchema(), version: "1" } as const;
  const upgradesBlock = '  upgrades: [\n    { toVersion: "1" },\n  ],';
  // Otherwise every run after the first upgrade would publish a new version.
  assertEquals(
    stripUpgradesBlock(generateExeDevModel({ ...input, upgradesBlock })),
    generateExeDevModel(input),
  );
});
