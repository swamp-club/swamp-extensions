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
  /** What it does, for the argument's description */
  text: string;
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
    .filter(([flag]) => !use.ignored?.[flag] && !use.used?.includes(flag))
    .map(([flag, spec]) => ({
      flag,
      spec,
      text: FLAG_DESCRIPTIONS[`${path} --${flag}`] ?? describeFlag(flag, spec),
      arg: (spec.kind === "repeated" || spec.kind === "nonempty") &&
          ARG_NAMES[flag] ||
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

function flagZod({ flag, spec, text }: GeneratedFlag): string {
  let zod: string;
  if (ENV_FLAGS.includes(flag)) zod = "z.record(z.string(), z.string())";
  else if (spec.kind === "bool") zod = "z.boolean()";
  else if (spec.kind === "number") zod = "z.number().positive()";
  else if (spec.kind === "string") {
    zod = spec.enum
      ? `z.enum([${spec.enum.map(str).join(", ")}])`
      : "z.string()";
  } else zod = "z.array(z.string().min(1))";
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

const fields = (flags: GeneratedFlag[]) =>
  flags.map((f) => `${f.arg}: ${flagZod(f)}`).join(",\n");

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
  /** Names of its own global arguments, for upgrade diffing */
  args: string[];
  doc: string[];
  imports: string;
  /** Schemas the global arguments use */
  preamble?: string;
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
  return {
    title: "exe.dev VM",
    args: create.map((f) => f.arg),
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
        // It marks the one VM's record itself. Swamp before 20261227 ignores
        // that, and after a method of kind "delete" would mark every record of
        // the definition.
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
    args: ["vm", "visibility", "port", "users", "team", "message"],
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

/** Fields the models add to what exe.dev returns about one item. */
const RECORD_FIELDS: Record<string, TypeSpec> = {
  status: {
    type: "string",
    description: "active, renamed, deleted or not_found",
  },
  renamedTo: optionalString,
  deletedAt: optionalString,
};

const NAMED_ARG = (what: string) =>
  `name: z.string().describe(${
    str(`${what} name; defaults to the name global argument.`)
  }).optional()`;

/** The methods of a model whose records are named items, apart from create. */
function itemMethods(
  what: string,
  plural: string,
  call: (fn: string, args: string) => string,
  names: Record<"get" | "sync" | "list" | "rename" | "delete", string>,
  deleteText: string,
): Method[] {
  const name = NAMED_ARG(what);
  return [
    method(
      "get",
      `Read ${
        /^[AEIOS]/i.test(what) ? "an" : "a"
      } ${what} and store it; also adopts an existing one`,
      name,
      call(names.get, "context, args"),
    ),
    method(
      "sync",
      `Refresh the stored ${what}, recording it as not_found when it is gone`,
      "",
      call(names.sync, "context"),
    ),
    method("list", `Store every ${plural}`, "", call(names.list, "context")),
    method(
      "rename",
      `Rename ${/^[AEIOS]/i.test(what) ? "an" : "a"} ${what}`,
      `${name}, newName: z.string().describe("The new name.")`,
      call(names.rename, "context, args"),
    ),
    // Of kind "action" for the reason given at the vm model's delete.
    method(
      "delete",
      deleteText,
      name,
      call(names.delete, "context, args"),
      "action",
    ),
  ];
}

function integrationParts(schema: ExeDevSchema): ModelParts {
  const add = generatedFlags(schema, "integration", "integrations add");
  const edit = generatedFlags(schema, "integration", "integrations edit");
  const extra = edit.filter((e) => !add.some((a) => a.arg === e.arg));
  if (extra.length) {
    throw new Error(
      `integrations edit has flags that add lacks: ${
        extra.map((f) => f.flag).join(", ")
      }`,
    );
  }
  // Flags with their own argument, or that a method of the model handles.
  const reserved = [
    ...new Set(
      ["integrations add", "integrations edit"].flatMap((path) =>
        Object.keys(schema.commands[path].flags)
      ),
    ),
  ].filter((flag) => flag !== "webhook-url");
  const option =
    "z.union([z.string(), z.number(), z.boolean(), z.array(z.string())])";
  const state: TypeSpec = {
    type: "object",
    properties: {
      name: optionalString,
      type: optionalString,
      target: optionalString,
      comment: optionalString,
      attachments: {
        type: "array",
        items: optionalString,
        description:
          "What it is attached to; @ precedes the time access lapses",
      },
      config_summary: optionalString,
      ...RECORD_FIELDS,
    },
  };
  const name = NAMED_ARG("Integration");
  return {
    title: "exe.dev integration",
    args: [
      "name",
      "type",
      "attachments",
      ...add.map((f) => f.arg),
      "options",
      "secretOptions",
    ],
    doc: [
      "A service that VMs can use without holding its credentials: exe.dev",
      "adds them to each request on the way out.",
      "",
      "`update` applies every argument that is set except `type` and `peer`.",
      "Setting `attachments` makes the list exact.",
    ],
    imports: `import type { FlagArg } from "./_lib/exe_dev.ts";
import {
  attachIntegration, createIntegration, deleteIntegration, detachIntegration,
  getIntegration, listIntegrations, renameIntegration, syncIntegration,
  updateIntegration,
} from "./_lib/integration.ts";`,
    declarations: [
      flagTable("CREATE_FLAGS", add),
      flagTable("UPDATE_FLAGS", edit),
      `/** Flags that options may not hold. */\nconst RESERVED = ${
        JSON.stringify(reserved)
      };`,
      `const StateSchema = ${responseZod(state)};`,
    ].join("\n\n"),
    preamble: String
      .raw`const AttachmentSchema = z.string().regex(/^(?:vm:[^\s@]+|tag:[^\s@]+|auto:all)$/);`,
    globalFields:
      `name: z.string().describe("Integration name, in lowercase. VMs reach it at https://<name>.int.exe.xyz.").optional(),
  type: z.string().regex(/^[a-z0-9-]+$/).describe("Integration type, such as http-proxy, github, llm, s3, slack or reflection.").optional(),
  attachments: z.array(AttachmentSchema).describe("Everything that may use it: vm:NAME, tag:NAME or auto:all. Update detaches what is not listed.").optional(),
  ${fields(add)},
  options: z.record(z.string(), ${option}).describe("Other flags of the type, by name without dashes, such as bucket for s3.").optional(),
  secretOptions: z.record(z.string(), z.string().meta({ sensitive: true })).describe("Like options, for credentials such as openai-key. Every value must be a vault.get(...) expression.").optional()`,
    resources: `state: ${
      resource("The integration, with its secrets masked", "StateSchema")
    }`,
    methods: [
      method(
        "create",
        "Add the integration and attach it. Refuses a name that is already taken",
        "",
        "createIntegration(context, CREATE_FLAGS, RESERVED)",
      ),
      method(
        "update",
        "Apply the settings and attachments. Attachments not listed are removed",
        "",
        "updateIntegration(context, UPDATE_FLAGS, RESERVED)",
      ),
      ...itemMethods(
        "integration",
        "personal integration",
        (fn, args) => `${fn}(${args})`,
        {
          get: "getIntegration",
          sync: "syncIntegration",
          list: "listIntegrations",
          rename: "renameIntegration",
          delete: "deleteIntegration",
        },
        "Remove an integration; VMs lose access to it at once",
      ),
      method(
        "attach",
        "Let a VM, a tag or every VM use an integration, for good or for a time",
        `${name},
        to: AttachmentSchema.describe("vm:NAME, tag:NAME or auto:all."),
        duration: z.string().describe("How long access lasts, such as 2h.").optional(),
        until: z.string().describe("When access ends, such as 2027-01-31T20:00:00Z.").optional()`,
        "attachIntegration(context, args)",
      ),
      method(
        "detach",
        "Take an integration away from a VM, a tag or every VM",
        `${name}, from: AttachmentSchema.describe("vm:NAME, tag:NAME or auto:all.")`,
        "detachIntegration(context, args)",
      ),
    ],
  };
}

const KEY_STATE: Record<string, TypeSpec> = {
  name: optionalString,
  fingerprint: optionalString,
  public_key: optionalString,
  added_at: optionalString,
  last_used_at: { type: "string", nullable: true },
  expires_at: { type: "string", nullable: true },
  current: { type: "boolean", description: "The key this model signs in with" },
  ...RECORD_FIELDS,
};

function keyMethods(kind: "ssh" | "api"): Method[] {
  const what = kind === "ssh" ? "SSH key" : "API key";
  return itemMethods(
    what,
    `${what} of the account`,
    (fn, args) => `${fn}(${args}, ${str(kind)})`,
    {
      get: "getKey",
      sync: "syncKey",
      list: "listKeys",
      rename: "renameKey",
      delete: "deleteKey",
    },
    `Remove an ${what}, which stops working at once`,
  );
}

function sshKeyParts(schema: ExeDevSchema): ModelParts {
  const add = generatedFlags(schema, "ssh-key", "ssh-key add");
  return {
    title: "exe.dev SSH key",
    args: ["name", "publicKey", ...add.map((f) => f.arg)],
    doc: [
      "A public key that can sign in to your exe.dev account, or only to",
      "chosen VMs. A key cannot be changed, apart from its name.",
    ],
    imports: `import type { FlagArg } from "./_lib/exe_dev.ts";
import {
  addSshKey, deleteKey, getKey, listKeys, renameKey, syncKey,
} from "./_lib/keys.ts";`,
    declarations: [
      flagTable("CREATE_FLAGS", add),
      `const StateSchema = ${
        responseZod({
          type: "object",
          properties: {
            ...KEY_STATE,
            permissions: {
              type: "unknown",
              description: "What the key may do; known only right after create",
            },
          },
        })
      };`,
    ].join("\n\n"),
    globalFields:
      `name: z.string().describe("Key name. It replaces the comment in publicKey.").optional(),
  publicKey: z.string().describe("The public key: the one line of a .pub file.").optional(),
  ${fields(add)}`,
    resources: `state: ${resource("The key", "StateSchema")}`,
    methods: [
      method(
        "create",
        "Add the public key. Refuses a name that is already taken",
        "",
        "addSshKey(context, CREATE_FLAGS)",
      ),
      ...keyMethods("ssh"),
    ],
  };
}

function apiKeyParts(schema: ExeDevSchema): ModelParts {
  const path = "ssh-key generate-api-key";
  const create = generatedFlags(schema, "api-key", path);
  const secret = structuredClone(responseType(schema, path));
  if (!secret.properties?.token) throw new Error(`${path} returns no token`);
  delete secret.properties.token;
  const keyFields = objectFields({
    name: optionalString,
    ...secret.properties,
  });
  return {
    title: "exe.dev API key",
    args: ["name", ...create.map((f) => f.arg)],
    doc: [
      "A token for exe.dev's HTTPS API, or for one VM's HTTPS endpoints.",
      "exe.dev shows the token once, so `create` puts it in a vault.",
    ],
    imports: `import type { FlagArg } from "./_lib/exe_dev.ts";
import {
  deleteKey, generateApiKey, getKey, listKeys, renameKey, syncKey,
} from "./_lib/keys.ts";`,
    declarations: [
      flagTable("CREATE_FLAGS", create),
      `const StateSchema = ${
        responseZod({
          type: "object",
          properties: {
            ...KEY_STATE,
            api_key_hint: {
              type: "string",
              description: "The last characters of the token",
            },
          },
        })
      };`,
    ].join("\n\n"),
    globalFields: `name: z.string().describe("Key name.").optional(),
  ${fields(create)}`,
    resources: [
      `state: ${resource("The key, without its token", "StateSchema")}`,
      `key: ${
        resource(
          "The token, as create returned it",
          `z.object({token: z.string().optional().meta({ sensitive: true }), ${keyFields}}).passthrough()`,
        )
      }`,
    ].join(",\n    "),
    methods: [
      method(
        "create",
        "Generate the key and store its token in a vault. Refuses a name that is already taken",
        "",
        "generateApiKey(context, CREATE_FLAGS)",
      ),
      ...keyMethods("api"),
    ],
  };
}

const domainStatus: TypeSpec = {
  type: "string",
  description: "active, deleted or not_found",
};

function domainParts(schema: ExeDevSchema): ModelParts {
  // What is stored is a registered domain; a refusal goes to the dns record.
  const refusal = [
    "error",
    "expected",
    "delegation_name",
    "delegation_target",
  ];
  const added = Object.fromEntries(
    Object.entries(responseType(schema, "domain add").properties ?? {})
      .filter(([field]) => !refusal.includes(field)),
  );
  const domain =
    `domain: z.string().describe("Domain; defaults to the domain global argument.").optional()`;
  return {
    title: "custom domain of an exe.dev VM",
    args: ["vm", "domain", "wildcard"],
    doc: [
      "A domain of yours that serves a VM's web address, with a certificate",
      "from exe.dev. Its DNS must point at the VM first: `create` fails and",
      "stores the DNS records it needs until they exist.",
    ],
    imports: `import {
  createDomain, deleteDomain, getDomain, listDomains, syncDomain,
} from "./_lib/domain.ts";`,
    declarations: `const StateSchema = ${
      responseZod({
        type: "object",
        properties: {
          ...added,
          status: domainStatus,
          deletedAt: optionalString,
        },
      })
    };`,
    globalFields:
      `vm: z.string().describe("Name of the VM that serves the domain.").optional(),
  domain: z.string().describe("The domain, such as app.example.com, or *.app.example.com for every name one level below it.").optional(),
  wildcard: z.boolean().describe("Use one certificate for every name beside this one: *.example.com for app.example.com. Needs a team plan and an extra DNS record.").optional()`,
    resources: [
      `state: ${resource("The domain", "StateSchema")}`,
      `dns: ${
        resource(
          "DNS records that must exist before create can succeed",
          `z.object({
        vm_name: z.string(),
        domain: z.string(),
        records: z.array(z.object({
          type: z.string(),
          name: z.string(),
          value: z.string(),
        })),
      })`,
        )
      }`,
    ].join(",\n    "),
    methods: [
      method(
        "create",
        "Put the domain on the VM. Fails, and stores the DNS records to add, until its DNS is right",
        "",
        "createDomain(context)",
      ),
      method(
        "get",
        "Read a domain of the VM and store it; also adopts an existing one",
        domain,
        "getDomain(context, args)",
      ),
      method(
        "sync",
        "Refresh the stored domain, recording it as not_found when it is gone",
        "",
        "syncDomain(context)",
      ),
      method(
        "list",
        "Store the domains of every VM",
        "",
        "listDomains(context)",
      ),
      method(
        "delete",
        "Take a domain off the VM. Your DNS records stay",
        domain,
        "deleteDomain(context, args)",
        "action",
      ),
    ],
  };
}

const optionalNumber = { type: "number" } as const;

/** Fields seen on the real service, as the SDK has no backup commands. */
const JOB_FIELDS: Record<string, TypeSpec> = {
  state: {
    type: "string",
    description: "started, running, done or failed",
  },
  error: optionalString,
  started_at: optionalString,
  finished_at: optionalString,
  duration_seconds: optionalNumber,
};

function backupParts(): ModelParts {
  const wait = (seconds: number, what: string) =>
    `waitSeconds: z.number().min(0).max(86400).default(${seconds}).describe(${
      str(`How long to wait for the ${what} to end; 0 returns at once.`)
    })`;
  const jobResource = (
    description: string,
    properties: Record<string, TypeSpec>,
  ) =>
    resource(
      description,
      responseZod({
        type: "object",
        properties: { ...properties, ...JOB_FIELDS },
      }),
    );
  return {
    title: "backups of an exe.dev VM",
    args: ["vm", "bucket", "integration", "freeze"],
    doc: [
      "Copies of a VM's disk in an S3 bucket of yours, and new VMs made from",
      "them. exe.dev reaches the bucket through an integration, so this model",
      "never sees its keys.",
    ],
    imports: `import {
  createBackup, getJob, listAndStoreBackups, restoreBackup, vacuumBackups,
} from "./_lib/backup.ts";`,
    declarations: "",
    globalFields:
      `vm: z.string().describe("Name of the VM to back up.").optional(),
  bucket: z.string().describe("S3 bucket to keep backups in, optionally with a prefix: bucket/prefix.").optional(),
  integration: z.string().describe("Name of the exe.dev integration, of type s3 or wif, that can use the bucket.").optional(),
  freeze: z.boolean().describe("Pause writes in the VM while its disk is snapshotted, for a cleaner backup.").optional()`,
    resources: [
      `state: ${
        jobResource("A backup", {
          backup_id: optionalString,
          name: optionalString,
          vm_name: optionalString,
          location: optionalString,
          endpoint: optionalString,
          region: optionalString,
          disk_bytes: optionalNumber,
          bytes_read: optionalNumber,
          chunks_total: optionalNumber,
          chunks_uploaded: optionalNumber,
          bytes_uploaded: optionalNumber,
          index: optionalString,
          chunk_store: optionalString,
          status: { type: "string", description: "active or deleted" },
          deletedAt: optionalString,
        })
      }`,
      `restore: ${
        jobResource("The last restore to a VM name", {
          restore_id: optionalString,
          backup: optionalString,
          backup_id: optionalString,
          vm_name: optionalString,
          progress: optionalString,
        })
      }`,
      `vacuum: ${
        jobResource("The last vacuum", {
          vacuum_id: optionalString,
          location: optionalString,
          keep_days: optionalNumber,
          dry_run: { type: "boolean" },
          backups_deleted: optionalNumber,
          backups_kept: optionalNumber,
          chunks_deleted: optionalNumber,
          chunks_kept: optionalNumber,
          bytes_deleted: optionalNumber,
        })
      }`,
    ].join(",\n    "),
    methods: [
      method(
        "create",
        "Back up the VM and wait for it to finish",
        `vm: z.string().describe("VM to back up; defaults to the vm global argument.").optional(),
        ${wait(3600, "backup")}`,
        "createBackup(context, args)",
      ),
      method(
        "get",
        "Read a backup, restore or vacuum and store it, waiting for it to end if asked",
        `name: z.string().describe("Backup name, name of a restored VM, or vacuum ID; defaults to the VM's newest backup.").optional(),
        ${wait(0, "job")}`,
        "getJob(context, args)",
      ),
      method(
        "sync",
        "Store every backup of the VM, marking those a vacuum deleted",
        "",
        'listAndStoreBackups(context, "vm")',
      ),
      method(
        "list",
        "Store every backup you have, of any VM",
        "",
        'listAndStoreBackups(context, "account")',
      ),
      method(
        "restore",
        "Create a new VM from a backup and wait for it to finish",
        `name: z.string().describe("Backup name; defaults to the VM's newest complete backup.").optional(),
        newName: z.string().describe("Name of the VM to create."),
        readWith: z.string().describe("Integration to read the backup with, if not the one it was made with.").optional(),
        ${wait(3600, "restore")}`,
        "restoreBackup(context, args)",
      ),
      method(
        "vacuum",
        "Delete old backups from the bucket, of every VM, except each VM's newest",
        `keepDays: z.number().int().min(7).describe("Keep backups younger than this many days."),
        dryRun: z.boolean().default(false).describe("Only report what would be deleted."),
        ${wait(3600, "vacuum")}`,
        "vacuumBackups(context, args)",
        "action",
      ),
    ],
  };
}

const PARTS: Record<ModelName, (schema: ExeDevSchema) => ModelParts> = {
  vm: vmParts,
  share: shareParts,
  integration: integrationParts,
  "ssh-key": sshKeyParts,
  "api-key": apiKeyParts,
  domain: domainParts,
  backup: backupParts,
};

/** File name of a model. */
export const modelFile = (model: ModelName) =>
  `${model.replaceAll("-", "_")}.ts`;

/** A model's methods, for the README and the manifest. */
export function modelMethods(
  schema: ExeDevSchema,
  model: ModelName,
): { name: string; description: string }[] {
  return PARTS[model](schema).methods;
}

/** Generates one model file. */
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

${
    parts.preamble
      ? `${parts.preamble}\n\n`
      : ""
  }const GlobalArgsSchema = z.object({
  ${parts.globalFields},${CONNECTION_FIELDS}
});

const InputsSchema = z.object({});

${
    parts.declarations
      ? `${parts.declarations}\n\n`
      : ""
  }/** Swamp extension model for ${parts.title}. Registered at \`${type}\`. */
export const model = {
  type: ${str(type)},
  version: ${str(version)},${upgradesBlock ? `\n${upgradesBlock}` : ""}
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
  return [...PARTS[model](schema).args, ...CONNECTION_ARGS];
}
