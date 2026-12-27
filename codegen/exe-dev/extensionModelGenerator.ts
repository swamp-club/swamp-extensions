// Generates the exe.dev extension model files: Zod schemas from the SDK's
// flags and response types, and a method table over the runtime functions.

import { generateCopyrightHeader } from "../shared/licenseGenerator.ts";
import {
  ARG_NAMES,
  type CommandUse,
  ENV_FLAGS,
  FLAG_DESCRIPTIONS,
  MODELS,
  REDACTED_FLAGS,
  SENSITIVE_FLAGS,
} from "./resources.ts";
import type { ExeDevSchema, FlagSpec, TypeSpec } from "./types.ts";

export type ModelName = keyof typeof MODELS;

export const EXTENSION_NAME = "@swamp/exe-dev";

/** Global arguments of every model. A flag with one of these names collides. */
export const CONNECTION_ARGS = ["token", "baseUrl"];

export interface GeneratorInput {
  model: ModelName;
  schema: ExeDevSchema;
  version: string;
  upgradesBlock?: string;
}

interface GeneratedFlag {
  arg: string;
  flag: string;
  spec: FlagSpec;
}

const str = (value: string) => JSON.stringify(value);

/** The flags of a command that become arguments. */
export function generatedFlags(
  schema: ExeDevSchema,
  model: ModelName,
  path: string,
): GeneratedFlag[] {
  const use = (MODELS[model] as Record<string, CommandUse>)[path];
  const flags = Object.entries(schema.commands[path].flags)
    .filter(([flag]) => !use.ignored?.[flag])
    .map(([flag, spec]) => ({
      flag,
      spec,
      arg: ARG_NAMES[flag] ??
        flag.replace(/-([a-z0-9])/g, (_m, c: string) => c.toUpperCase()),
    }));
  for (const { arg, flag } of flags) {
    if (!/^[A-Za-z][A-Za-z0-9]*$/.test(arg)) {
      throw new Error(`${path} --${flag} does not make an argument name`);
    }
    if (CONNECTION_ARGS.includes(arg)) {
      throw new Error(`${path} --${flag} collides with a global argument`);
    }
  }
  return flags;
}

function flagZod({ flag, spec }: GeneratedFlag): string {
  let zod: string;
  if (ENV_FLAGS.includes(flag)) zod = "z.record(z.string(), z.string())";
  else if (spec.kind === "bool") zod = "z.boolean()";
  else if (spec.kind === "number") zod = "z.number().positive()";
  else if (spec.kind === "string") {
    zod = spec.enum
      ? `z.enum([${spec.enum.map(str).join(", ")}])`
      : "z.string()";
  } else zod = "z.array(z.string().min(1))";
  let text = describeFlag(flag, spec);
  if (SENSITIVE_FLAGS.includes(flag)) {
    zod += ".meta({ sensitive: true })";
    text += ". Wire with a vault.get(...) expression";
  }
  return `${zod}.describe(${str(`${text}.`)}).optional()`;
}

/** The flag's own help text, without advice that only suits the CLI. */
export function describeFlag(flag: string, spec: FlagSpec): string {
  if (FLAG_DESCRIPTIONS[flag]) return FLAG_DESCRIPTIONS[flag];
  const text = (spec.description ?? `The --${flag} option`)
    .replace(/;?\s*use \/dev\/stdin [^;)]*/g, "")
    .replace(
      /\s*\(can be specified multiple times(?: or comma-separated)?\)/g,
      "",
    )
    .replace(/\s*\(use --[^)]*\)/g, "")
    .trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function flagTable(name: string, flags: GeneratedFlag[]): string {
  const rows = flags.map(({ arg, flag, spec }) => {
    const kind = ENV_FLAGS.includes(flag) ? "env" : spec.kind;
    const secret = REDACTED_FLAGS.includes(flag) ? ", secret: true" : "";
    return `  { arg: ${str(arg)}, flag: ${str(flag)}, kind: ${
      str(kind)
    }${secret} },`;
  });
  return `const ${name}: FlagArg[] = [\n${rows.join("\n")}\n];`;
}

/**
 * Zod for a response type. Every field is optional and unknown ones pass, so
 * a server newer or older than the schema never fails a method.
 */
export function responseZod(spec: TypeSpec): string {
  let zod: string;
  switch (spec.type) {
    case "string":
    case "number":
    case "boolean":
    case "unknown":
      zod = `z.${spec.type}()`;
      break;
    case "array":
      zod = `z.array(${responseZod(spec.items ?? { type: "unknown" })})`;
      break;
    case "object":
      zod = spec.properties
        ? `z.object({${objectFields(spec.properties)}}).passthrough()`
        : `z.record(z.string(), ${
          responseZod(spec.additionalProperties ?? { type: "unknown" })
        })`;
      break;
  }
  return spec.nullable ? `${zod}.nullable()` : zod;
}

function objectFields(properties: Record<string, TypeSpec>): string {
  return Object.entries(properties).map(([name, spec]) => {
    const text = spec.description?.replace(/\s+/g, " ");
    return `${str(name)}: ${responseZod(spec)}${
      text ? `.describe(${str(text)})` : ""
    }.optional()`;
  }).join(", ");
}

/** The published response type of a command. */
export function responseType(schema: ExeDevSchema, path: string): TypeSpec {
  const name = schema.commands[path]?.response;
  if (!name) throw new Error(`"${path}" has no published response type`);
  return schema.types[name];
}

const optionalString = { type: "string" } as const;

const CONNECTION_FIELDS = `
  token: z.string().meta({ sensitive: true }).describe(
    "exe.dev API token. Overrides the EXE_TOKEN environment variable. Wire with a vault.get(...) expression.",
  ).optional(),
  baseUrl: z.string().describe(
    "exe.dev URL. Defaults to EXE_BASE_URL, then https://exe.dev.",
  ).optional(),`;

const WAIT_ARG =
  `waitSeconds: z.number().min(0).max(3600).default(60).describe("How long to wait for a VM that is still booting.")`;
const NAME_ARG =
  `name: z.string().describe("VM name; defaults to the name global argument.").optional()`;

function resource(description: string, schema: string): string {
  return `{
      description: ${str(description)},
      schema: ${schema},
      lifetime: "infinite",
      garbageCollection: 10,
    }`;
}

function method(
  name: string,
  description: string,
  args: string,
  call: string,
  kind?: "action",
): Method {
  const params = call.includes("args")
    ? "args: any, context: any"
    : "_args: any, context: any";
  const source = `    ${name}: {
      description: ${str(description)},${
    kind ? `\n      kind: ${str(kind)},` : ""
  }
      arguments: z.object({${args}}),
      execute: (${params}) => ${call},
    },`;
  return { name, description, source };
}

interface Method {
  name: string;
  description: string;
  source: string;
}

interface ModelParts {
  title: string;
  doc: string[];
  imports: string;
  declarations: string;
  globalFields: string;
  resources: string;
  methods: Method[];
}

function vmParts(schema: ExeDevSchema): ModelParts {
  const create = generatedFlags(schema, "vm", "new");
  const copy = generatedFlags(schema, "vm", "cp");
  const stat = generatedFlags(schema, "vm", "stat");
  if (!create.some((f) => f.arg === "name")) {
    throw new Error("new has no --name flag");
  }
  const vm = responseType(schema, "ls").properties?.vms?.items;
  if (vm?.type !== "object" || !vm.properties?.vm_name) {
    throw new Error("ls does not return a list of VMs");
  }
  const state: TypeSpec = {
    type: "object",
    properties: {
      ...vm.properties,
      create_error: {
        type: "string",
        description: "A setup step that failed after the VM was created",
      },
      existed: { type: "boolean" },
      renamedTo: optionalString,
      deletedAt: optionalString,
    },
  };
  const fields = (flags: GeneratedFlag[]) =>
    flags.map((f) => `${f.arg}: ${flagZod(f)}`).join(",\n");
  return {
    title: "exe.dev VM",
    doc: [
      "A persistent Linux VM. Its name identifies it, so every method that",
      "takes `name` can act on any VM the token sees; without it they act on",
      "the VM named by the global arguments.",
      "",
      "`update` applies `cpu`, `memory`, `disk`, `egress`, `comment` and",
      "`tags`. The other global arguments only matter to `create`.",
    ],
    imports: `import type { FlagArg } from "./_lib/exe_dev.ts";
import {
  copyVm, createVm, deleteVm, execOnVm, getVm, listAndStore, powerVm,
  installShelley, renameVm, statVm, syncVm, updateVm,
} from "./_lib/vm.ts";
import { downloadFile, uploadFile } from "./_lib/files.ts";`,
    declarations: [
      flagTable("CREATE_FLAGS", create),
      flagTable("COPY_FLAGS", copy),
      flagTable("STAT_FLAGS", stat),
      `const ExecSchema = z.object({
  vm_name: z.string(),
  exitCode: z.number(),
  stdout: z.string(),
  stderr: z.string(),
  truncated: z.boolean().describe("Output went past maxOutputBytes and the rest was dropped"),
  startedAt: z.string(),
  durationMs: z.number(),
});`,
      `const FileSchema = z.object({
  vm_name: z.string(),
  direction: z.enum(["upload", "download"]),
  source: z.string(),
  destination: z.string(),
  size: z.number(),
  sha256: z.string(),
  copiedAt: z.string(),
});`,
      `const StateSchema = ${responseZod(state)};`,
    ].join("\n\n"),
    globalFields: fields(create),
    resources: [
      `state: ${resource("The VM", "StateSchema")}`,
      `resize: ${
        resource(
          "What the last resize changed, and whether the VM must restart",
          responseZod(responseType(schema, "resize")),
        )
      }`,
      `stat: ${
        resource("Usage samples", responseZod(responseType(schema, "stat")))
      }`,
      `exec: ${resource("Output of the last exec", "ExecSchema")}`,
      `file: ${
        resource("The last file copied to or from the VM", "FileSchema")
      }`,
      `shelley: ${
        resource(
          "What the last install_shelley did",
          responseZod(responseType(schema, "shelley install")),
        )
      }`,
    ].join(",\n    "),
    methods: [
      method(
        "create",
        "Create the VM. Refuses a name that is already taken",
        "",
        "createVm(context, CREATE_FLAGS)",
      ),
      method(
        "get",
        "Read a VM and store it; also adopts an existing one",
        NAME_ARG,
        "getVm(context, args)",
      ),
      method(
        "sync",
        "Refresh the stored VM, recording it as not_found when it is gone",
        "",
        "syncVm(context)",
      ),
      method(
        "list",
        "Store every VM the token sees",
        `pattern: z.string().describe("Name or pattern, such as web-*.").optional()`,
        "listAndStore(context, args)",
      ),
      method(
        "update",
        "Apply size, egress, comment and tags. Tags not listed are removed",
        `restart: z.boolean().describe("Restart the VM when its new size needs it.").optional()`,
        "updateVm(context, args)",
      ),
      method(
        "delete",
        "Delete a VM and its disk",
        NAME_ARG,
        "deleteVm(context, args)",
        // Swamp marks every record of a definition as deleted after a method
        // of kind "delete". This one deletes a single VM of the many a
        // definition may have stored, and marks that one itself.
        "action",
      ),
      method(
        "copy",
        "Copy a VM, disk included, to a new name",
        `${NAME_ARG}, newName: z.string().describe("Name of the copy."), ${
          fields(copy)
        }`,
        "copyVm(context, args, COPY_FLAGS)",
      ),
      method(
        "rename",
        "Rename a VM",
        `${NAME_ARG}, newName: z.string().describe("The new name.")`,
        "renameVm(context, args)",
      ),
      ...([
        ["pause", "Save a VM's memory to disk and free its CPU and memory"],
        ["resume", "Resume a paused VM"],
        ["restart", "Restart a VM"],
      ] as const).map(([name, text]) =>
        method(name, text, NAME_ARG, `powerVm(context, args, ${str(name)})`)
      ),
      method(
        "stat",
        "Store a VM's CPU, memory, disk and network usage",
        `${NAME_ARG}, ${fields(stat)}`,
        "statVm(context, args, STAT_FLAGS)",
      ),
      method(
        "exec",
        "Run a shell command on a VM and store its output",
        `${NAME_ARG},
        command: z.string().min(1).describe("Shell command, at most 64KB."),
        okExitCodes: z.union([z.array(z.number().int()), z.literal("any")]).default([0]).describe("Exit codes that do not fail the method, or any."),
        timeoutSeconds: z.number().positive().max(86400).default(600).describe("How long to wait for the command. It may keep running on the VM afterwards; to bound it there, run it under timeout."),
        ${WAIT_ARG},
        maxOutputBytes: z.number().int().positive().max(8388608).default(1048576).describe("Output kept, for stdout and stderr each.")`,
        "execOnVm(context, args)",
      ),
      method(
        "upload",
        "Copy a local file to a VM, replacing the destination once complete",
        `${NAME_ARG},
        source: z.string().min(1).describe("Local file, at most 100MB."),
        destination: z.string().min(1).describe("File path on the VM; relative to the home directory unless absolute."),
        mode: z.string().regex(/^[0-7]{3,4}$/).describe("Octal file mode, e.g. 755. Without it a replaced file keeps its mode.").optional(),
        ${WAIT_ARG}`,
        "uploadFile(context, args)",
      ),
      method(
        "download",
        "Copy a file from a VM to a local file, replacing it once complete",
        `${NAME_ARG},
        source: z.string().min(1).describe("File path on the VM, at most 100MB; relative to the home directory unless absolute."),
        destination: z.string().min(1).describe("Local file path; its directory must exist."),
        ${WAIT_ARG}`,
        "downloadFile(context, args)",
      ),
      method(
        "install_shelley",
        "Install or upgrade Shelley, exe.dev's coding agent, on a VM",
        NAME_ARG,
        "installShelley(context, args)",
      ),
    ],
  };
}

function shareParts(schema: ExeDevSchema): ModelParts {
  const show = structuredClone(responseType(schema, "share show"));
  const link = show.properties?.links?.items?.properties;
  if (!link?.token) throw new Error("share show links have no token");
  delete link.token;
  show.properties!.deletedAt = optionalString;
  return {
    title: "who can reach an exe.dev VM",
    doc: [
      "Web visibility, the port behind the VM's web address, and the people",
      "and team it is shared with. A VM always has these settings: `create`",
      "and `update` both apply the global arguments that are set.",
      "",
      "Setting `users` makes the list exact: anyone not in it loses access.",
      "`delete` makes the VM private and takes back every share and link.",
    ],
    imports: `import {
  addShareLink, applyShare, deleteShare, getShare, removeShareLinks,
  setReceiveEmail, syncShare,
} from "./_lib/share.ts";`,
    declarations: `const StateSchema = ${responseZod(show)};`,
    globalFields:
      `vm: z.string().describe("Name of the VM whose sharing this manages.").optional(),
  visibility: z.enum(["public", "private"]).describe("public lets anyone open the VM's web address; private requires a login.").optional(),
  port: z.number().int().min(1).max(65535).describe("Port on the VM that its web address forwards to.").optional(),
  users: z.array(z.object({
    email: z.string().min(3),
    level: z.enum(["web", "root"]).default("web").describe("web opens the web address; root also grants a root shell."),
  })).describe("Everyone the VM is shared with. People not listed lose access. exe.dev emails people who are added.").optional(),
  team: z.enum(["none", "web", "root"]).describe("Access for everyone on your team.").optional(),
  message: z.string().describe("Message to people who are added.").optional()`,
    resources: [
      `state: ${
        resource("Who can reach the VM, without link tokens", "StateSchema")
      }`,
      `link: ${
        resource(
          "The last share link created",
          `z.object({
        vm_name: z.string(),
        token: z.string().meta({ sensitive: true }),
        url: z.string().meta({ sensitive: true }),
      })`,
        )
      }`,
      `email: ${
        resource(
          "Inbound email settings",
          responseZod(responseType(schema, "share receive-email")),
        )
      }`,
    ].join(",\n    "),
    methods: [
      method(
        "create",
        "Apply the sharing settings",
        "",
        "applyShare(context)",
      ),
      method("get", "Read the sharing settings", "", "getShare(context)"),
      method(
        "sync",
        "Refresh the stored settings, recording a VM that is gone as not_found",
        "",
        "syncShare(context)",
      ),
      method(
        "update",
        "Apply the sharing settings",
        "",
        "applyShare(context)",
      ),
      method(
        "delete",
        "Make the VM private and take back every share and link",
        "",
        "deleteShare(context)",
      ),
      method(
        "add_link",
        "Create a link that gives web access to whoever signs in with it",
        "",
        "addShareLink(context)",
      ),
      method(
        "remove_links",
        "Revoke one link, or all of them. People who already used one keep access",
        // Not "token": swamp fills a method argument from the global argument
        // of the same name, which here is the API token.
        `linkToken: z.string().meta({ sensitive: true }).describe("Token of the link to revoke.").optional(),
        all: z.boolean().describe("Revoke every link.").optional()`,
        "removeShareLinks(context, args)",
      ),
      method(
        "set_receive_email",
        "Turn inbound email on or off, or read the settings when given nothing",
        `enabled: z.boolean().optional(),
        replyPolicy: z.enum(["all", "known", "owner", "none"]).describe("Who the VM may write to.").optional()`,
        "setReceiveEmail(context, args)",
      ),
    ],
  };
}

/** Generates one model file. */
const PARTS: Record<ModelName, (schema: ExeDevSchema) => ModelParts> = {
  vm: vmParts,
  share: shareParts,
};

/** A model's methods, for the README and the manifest. */
export function modelMethods(
  schema: ExeDevSchema,
  model: ModelName,
): { name: string; description: string }[] {
  return PARTS[model](schema).methods;
}

export function generateExeDevModel(input: GeneratorInput): string {
  const { model, schema, version, upgradesBlock } = input;
  const parts = PARTS[model](schema);
  const type = `${EXTENSION_NAME}/${model}`;
  return `${generateCopyrightHeader()}

// Auto-generated extension model for ${type}
// Do not edit manually. Re-generate with: deno task generate:exe-dev

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for ${parts.title}.
 *
${parts.doc.map((line) => ` * ${line}`.trimEnd()).join("\n")}
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
${parts.imports}

const GlobalArgsSchema = z.object({
  ${parts.globalFields},${CONNECTION_FIELDS}
});

const InputsSchema = z.object({});

${parts.declarations}

/** Swamp extension model for ${parts.title}. Registered at \`${type}\`. */
export const model = {
  type: ${str(type)},
  version: ${str(version)},
${upgradesBlock ?? ""}
  globalArguments: GlobalArgsSchema,
  inputsSchema: InputsSchema,
  resources: {
    ${parts.resources},
  },
  methods: {
${parts.methods.map((m) => m.source).join("\n")}
  },
};
`;
}

/** Names of a model's global arguments, for upgrade diffing. */
export function globalArgNames(
  schema: ExeDevSchema,
  model: ModelName,
): string[] {
  const own = model === "vm"
    ? generatedFlags(schema, "vm", "new").map((f) => f.arg)
    : ["vm", "visibility", "port", "users", "team", "message"];
  return [...own, ...CONNECTION_ARGS];
}
