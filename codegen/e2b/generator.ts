// Generates the models of @swamp/e2b. The settings and the stored fields come
// from E2B's OpenAPI document; the methods call the hand-written runtime. See
// codegen/designs/e2b.md.

import { generateCopyrightHeader } from "../shared/licenseGenerator.ts";

export const EXTENSION_NAME = "@swamp/e2b";

export const LIB_FILES = [
  "e2b.ts",
  "command.ts",
  "files.ts",
  "snapshot.ts",
  "sandbox.ts",
];

export interface Schema {
  $ref?: string;
  allOf?: Schema[];
  type?: string;
  description?: string;
  deprecated?: boolean;
  nullable?: boolean;
  properties?: Record<string, Schema>;
  required?: string[];
  additionalProperties?: Schema | boolean;
  enum?: unknown[];
  items?: Schema;
  minimum?: number;
  maximum?: number;
  minLength?: number;
  maxLength?: number;
  minItems?: number;
  maxItems?: number;
  pattern?: string;
}

interface Operation {
  deprecated?: boolean;
  requestBody?: { content?: Record<string, { schema?: Schema }> };
  responses?: Record<string, {
    content?: Record<string, { schema?: Schema }>;
  }>;
}

/** What fetch-schema stores. */
export interface E2bSchema {
  /** The commit of E2B's repository that the documents come from */
  revision?: string;
  /** The API that manages sandboxes */
  api: {
    paths?: Record<string, Record<string, unknown>>;
    components?: { schemas?: Record<string, Schema> };
  };
  /** The API of the service inside a sandbox, which copies files */
  envd: { paths?: Record<string, Record<string, unknown>> };
  /** The protocol by which that service runs commands */
  process: string;
}

/** Every operation the runtime uses. The spec must have them all. */
export const OPERATIONS = [
  "GET /v2/sandboxes",
  "POST /v2/sandboxes",
  "GET /sandboxes/{sandboxID}",
  "DELETE /sandboxes/{sandboxID}",
  "POST /v2/sandboxes/{sandboxID}/connect",
  "POST /sandboxes/{sandboxID}/pause",
  "POST /sandboxes/{sandboxID}/timeout",
  "POST /sandboxes/{sandboxID}/snapshots",
  "PUT /sandboxes/{sandboxID}/network",
  "PUT /sandboxes/{sandboxID}/paused-retention",
  "GET /snapshots",
  "DELETE /templates/{templateID}",
];

/** Operations left out on purpose, with the reason. */
export const SKIPPED: Record<string, string> = {
  "POST /sandboxes/{sandboxID}/fork":
    "gives the copy the name of the original; fork uses a snapshot instead",
  "POST /sandboxes/{sandboxID}/refreshes": "same as timeout",
  "GET /sandboxes/metrics": "monitoring",
  "GET /sandboxes/{sandboxID}/metrics": "monitoring",
  "GET /v2/sandboxes/{sandboxID}/logs": "monitoring",
};

/** Parts of the API that are left out whole, with the reason. */
export const SKIPPED_AREAS: Record<string, string> = {
  "/health": "not a resource",
  "/teams/": "monitoring of the account",
  "/unstable/": "can change without notice",
  "/admin/": "for operators of E2B itself",
  "/nodes": "for operators of E2B itself",
  "/clusters/": "for operators of E2B itself",
  "/api-keys": "management of the account",
  "/events/": "monitoring",
  "/templates": "not covered yet",
  "/v2/templates": "not covered yet",
  "/v3/templates": "not covered yet",
  "/default-templates": "not covered yet",
  "/volumes": "not covered yet",
  "/secrets": "not covered yet",
};

/** What the runtime needs of the service inside a sandbox. */
const PROCESS_PROTOCOL: [string, RegExp][] = [
  ["the call Start", /rpc\s+Start\s*\(/],
  ["the call Connect", /rpc\s+Connect\s*\(/],
  ["the exit code", /\bs?int32\s+exit_code\s*=/],
  ["the tag of a command", /\bstring\s+tag\s*=/],
];

const METHODS = ["get", "post", "put", "patch", "delete"];

function operation(
  schema: E2bSchema,
  name: string,
): Operation | undefined {
  const [method, path] = name.split(" ");
  return schema.api.paths?.[path]?.[method.toLowerCase()] as
    | Operation
    | undefined;
}

/**
 * Checks the tables above against the spec, both ways: nothing new goes
 * unnoticed, and nothing the runtime relies on has gone. One error each.
 */
export function checkCoverage(schema: E2bSchema): string[] {
  const errors: string[] = [];
  for (const name of OPERATIONS) {
    const found = operation(schema, name);
    if (!found) errors.push(`coverage: ${name} is no longer in the spec`);
    else if (found.deprecated) errors.push(`coverage: ${name} is deprecated`);
  }
  for (const name of Object.keys(SKIPPED)) {
    if (!operation(schema, name)) {
      errors.push(`coverage: ${name} is in the skip list but gone`);
    }
  }
  for (const [path, methods] of Object.entries(schema.api.paths ?? {})) {
    if (Object.keys(SKIPPED_AREAS).some((area) => path.startsWith(area))) {
      continue;
    }
    for (const method of METHODS) {
      const found = methods[method] as Operation | undefined;
      const name = `${method.toUpperCase()} ${path}`;
      if (!found || found.deprecated) continue;
      if (!OPERATIONS.includes(name) && !(name in SKIPPED)) {
        errors.push(
          `coverage: ${name} is new; use or skip it in ` +
            "codegen/e2b/generator.ts",
        );
      }
    }
  }
  for (const method of ["get", "post"]) {
    if (!schema.envd.paths?.["/files"]?.[method]) {
      errors.push(
        `coverage: ${method.toUpperCase()} /files is gone from the service ` +
          "inside sandboxes",
      );
    }
  }
  for (const [what, pattern] of PROCESS_PROTOCOL) {
    if (!pattern.test(schema.process)) {
      errors.push(`coverage: ${what} is gone from the process protocol`);
    }
  }
  return errors;
}

const str = (value: string) => JSON.stringify(value);
const key = (name: string) =>
  /^[A-Za-z_$][\w$]*$/.test(name) ? name : str(name);

const flat = (text: string) => text.replace(/\s+/g, " ").trim();

/** Follows references and joins `allOf`. The outer text wins. */
function resolve(schema: E2bSchema, value: Schema, depth = 0): Schema {
  if (depth > 20) throw new Error("The spec has a reference that goes around");
  const { $ref, allOf, ...own } = value;
  let all: Schema = {};
  if ($ref) {
    const name = $ref.replace("#/components/schemas/", "");
    const target = schema.api.components?.schemas?.[name];
    if (!target) throw new Error(`The spec has no schema ${$ref}`);
    all = resolve(schema, target, depth + 1);
  }
  for (const part of allOf ?? []) {
    const next = resolve(schema, part, depth + 1);
    all = {
      ...all,
      ...next,
      ...(all.properties || next.properties
        ? { properties: { ...all.properties, ...next.properties } }
        : {}),
      ...(all.required || next.required
        ? { required: [...all.required ?? [], ...next.required ?? []] }
        : {}),
    };
  }
  return { ...all, ...own };
}

// --- Settings ---

/** Settings that this model gives a value when E2B's own would surprise. */
const DEFAULTS: Record<string, string> = {
  templateID: `"base"`,
  timeout: "300",
  autoPause: "true",
  pausedRetentionSeconds: "604800",
};

/** Advice that the spec leaves out of a setting's description. */
const EXTRA_TEXT: Record<string, string> = {
  autoPause:
    "On by default here, so that files outlive the timeout. false deletes the sandbox instead.",
  envVars:
    "Supply secret values with vault.get(...) expressions; they are not stored in swamp's records.",
  mcp:
    "Supply secret values with vault.get(...) expressions; they are not stored in swamp's records.",
  metadata:
    "Labels to find the sandbox by. The key swamp-name is taken: it holds the name.",
  pausedRetentionSeconds: "The default here is 7 days.",
  templateID:
    'Name or ID of a template, or the ID of a snapshot such as "abc123:default".',
  timeout:
    "The default here is 300. exec gives the sandbox more time while a command runs.",
  network:
    "Rules are not part of a snapshot, so a sandbox made from one needs them again.",
};

/**
 * Values that can hold a key. Only they are marked, not what is around them:
 * swamp refuses literal text anywhere inside a value that is.
 */
const SECRET = "z.string().meta({ sensitive: true })";
const SECRET_HEADERS =
  `z.record(z.string(), ${SECRET}.describe("Must be one expression that reads a vault, such as \${{ 'Bearer ' + vault.get('my-vault', 'KEY') }}."))`;

const SENSITIVE: Record<string, string> = {
  headers: SECRET_HEADERS,
  password:
    `${SECRET}.max(255).describe("Wire with a vault.get(...) expression.")`,
};

const described = (zod: string, text?: string) =>
  text ? `${zod}.describe(${str(flat(text))})` : zod;

/**
 * Zod for a value to send. Objects are strict: E2B ignores a key it does not
 * know, so a misspelled one would leave a sandbox more open than was meant.
 */
function inputZod(schema: E2bSchema, value: Schema): string {
  const { type, ...s } = resolve(schema, value);
  const limit = (name: string, value?: number) =>
    value === undefined ? "" : `.${name}(${value})`;
  const zod = () => {
    switch (type) {
      case "boolean":
        return "z.boolean()";
      case "integer":
      case "number":
        return `z.number()${type === "integer" ? ".int()" : ""}` +
          limit("min", s.minimum) + limit("max", s.maximum);
      case "string":
        if (s.enum) {
          return `z.enum([${s.enum.map(String).map(str).join(", ")}])`;
        }
        return `z.string()${limit("min", s.minLength)}${
          limit("max", s.maxLength)
        }` + (s.pattern ? `.regex(new RegExp(${str(s.pattern)}))` : "");
      case "array":
        return `z.array(${inputZod(schema, s.items ?? {})})${
          limit("min", s.minItems)
        }${limit("max", s.maxItems)}`;
      case "object":
        break;
      default:
        // A map without a type, or nothing at all.
        if (!s.additionalProperties && !s.properties) return "z.unknown()";
    }
    if (!s.properties) {
      const items = typeof s.additionalProperties === "object" &&
          Object.keys(s.additionalProperties).length
        ? inputZod(schema, s.additionalProperties)
        : "z.unknown()";
      return `z.record(z.string(), ${items})`;
    }
    const fields = Object.entries(s.properties).map(([name, field]) =>
      `${key(name)}: ${
        SENSITIVE[name] ??
          described(
            inputZod(schema, field),
            resolve(schema, field).description,
          )
      }${s.required?.includes(name) ? "" : ".optional()"}`
    );
    return `z.strictObject({ ${fields.join(", ")} })`;
  };
  return zod() + (s.nullable ? ".nullable()" : "");
}

export interface Setting {
  name: string;
  text: string;
  zod: string;
}

const CREATE = "POST /v2/sandboxes";
const NETWORK = "PUT /sandboxes/{sandboxID}/network";

function body(schema: E2bSchema, name: string): Record<string, Schema> {
  const found = operation(schema, name)?.requestBody?.content
    ?.["application/json"]?.schema;
  const properties = found && resolve(schema, found).properties;
  if (!properties) throw new Error(`${name} takes no settings`);
  return Object.fromEntries(
    Object.entries(properties)
      .filter(([, field]) => !resolve(schema, field).deprecated)
      .sort(([a], [b]) => a < b ? -1 : 1),
  );
}

/** The settings of a new sandbox, in alphabetical order. */
export const settings = (schema: E2bSchema): Setting[] =>
  Object.entries(body(schema, CREATE)).map(([name, field]) => {
    const text = [
      flat(resolve(schema, field).description ?? `The sandbox's ${name}.`)
        .replace(/([^.])$/, "$1."),
      EXTRA_TEXT[name],
    ].filter(Boolean).join(" ");
    return {
      name,
      text,
      zod: described(inputZod(schema, field), text) +
        (DEFAULTS[name] ? `.default(${DEFAULTS[name]})` : ".optional()"),
    };
  });

// --- Stored fields ---

/** Answered by E2B, but never stored */
const NOT_STORED = ["envdAccessToken", "trafficAccessToken", "clientID"];

/**
 * Zod for a value that E2B returned. Every field may be missing or null and
 * unknown ones pass, so a change on E2B's side never fails a method.
 */
function storedZod(schema: E2bSchema, value: Schema): string {
  const { type, ...s } = resolve(schema, value);
  switch (type) {
    case "boolean":
    case "string":
      return `z.${type}()`;
    case "integer":
    case "number":
      return "z.number()";
    case "array":
      return `z.array(${storedZod(schema, s.items ?? {})})`;
    default:
      if (s.properties) {
        return `z.looseObject({ ${storedFields(schema, s.properties)} })`;
      }
      return type === "object" || s.additionalProperties
        ? "z.record(z.string(), z.unknown())"
        : "z.unknown()";
  }
}

const storedFields = (
  schema: E2bSchema,
  properties: Record<string, Schema>,
) =>
  Object.entries(properties)
    .filter(([name]) => !NOT_STORED.includes(name))
    .map(([name, field]) =>
      `${key(name)}: ${storedZod(schema, field)}.nullish()`
    )
    .join(", ");

/** The fields of an operation's successful answer, or of its items. */
function answer(
  schema: E2bSchema,
  name: string,
  status: string,
): Record<string, Schema> {
  const found = operation(schema, name)?.responses?.[status]?.content
    ?.["application/json"]?.schema;
  const whole = found && resolve(schema, found);
  const one = whole?.items ? resolve(schema, whole.items) : whole;
  if (!one?.properties) throw new Error(`${name} does not describe its answer`);
  return one.properties;
}

// --- Methods ---

export interface Method {
  name: string;
  description: string;
  /** Marks a delete, whose records the runtime marks one by one */
  kind?: "action";
  args: Record<string, string>;
  call: string;
}

const NAME =
  'z.string().describe("Sandbox name, or the E2B ID of a sandbox without one; defaults to the name global argument.").optional()';
const WAIT =
  'z.number().min(0).max(3600).default(120).describe("How long, in seconds, to wait for a sandbox that is pausing or resuming.")';

const SANDBOX_METHODS: Method[] = [
  {
    name: "create",
    description: "Create the sandbox. Refuses a name that is already taken",
    args: {},
    call: "createSandbox(context, CREATE_SETTINGS)",
  },
  {
    name: "get",
    description:
      "Read a sandbox and store it, without resuming it; also adopts an existing one",
    args: { name: NAME },
    call: "getSandbox(context, args)",
  },
  {
    name: "sync",
    description:
      "Refresh the stored sandbox, recording it as not_found when it is gone",
    args: {},
    call: "syncSandbox(context)",
  },
  {
    name: "list",
    description:
      "Store every sandbox that the API key can see, running or paused",
    args: {
      state:
        'z.enum(["running", "paused"]).describe("Only sandboxes in this state.").optional()',
      metadata:
        'z.record(z.string(), z.string()).describe("Only sandboxes with all of these metadata values.").optional()',
    },
    call: "listAndStoreSandboxes(context, args)",
  },
  {
    name: "delete",
    description:
      "Delete a sandbox, running or paused. Snapshots taken of it are kept unless asked",
    kind: "action",
    args: {
      name: NAME,
      deleteSnapshots:
        'z.boolean().default(false).describe("Also delete the snapshots taken of it. Fails for one that another sandbox was made from.")',
    },
    call: "deleteSandbox(context, args)",
  },
  {
    name: "exec",
    description:
      "Run a shell command in a sandbox and store its output, resuming the sandbox if it is paused",
    args: {
      name: NAME,
      command:
        'z.string().min(1).describe("Command for sh. Pass secrets in env.")',
      cwd:
        `z.string().describe("Directory to run in; defaults to the user's home directory.").optional()`,
      env:
        'z.record(z.string(), z.string()).meta({ sensitive: true }).describe("Environment variables for this command. Supply secret values with vault.get(...) expressions.").optional()',
      sudo: 'z.boolean().default(false).describe("Run as root.")',
      okExitCodes:
        'z.union([z.array(z.number().int()), z.literal("any")]).default([0]).describe("Exit codes that do not fail the method, or any.")',
      timeoutSeconds:
        'z.number().positive().max(86400).default(600).describe("When to kill the command. The sandbox gets more time while it runs, up to the longest your plan allows.")',
      waitSeconds: WAIT,
      maxOutputBytes:
        'z.number().int().positive().max(8388608).default(1048576).describe("Output kept, for stdout and stderr each.")',
    },
    call: "execInSandbox(context, args)",
  },
  {
    name: "upload",
    description:
      "Copy a local file to a sandbox, replacing the destination once complete",
    args: {
      name: NAME,
      source: 'z.string().min(1).describe("Local file, at most 100MB.")',
      destination:
        `z.string().min(1).describe("File path in the sandbox; relative to the user's home directory unless absolute. The directory must exist.")`,
      mode:
        'z.string().regex(/^[0-7]{3,4}$/).describe("Octal file mode, e.g. 755. Without it a replaced file keeps its mode.").optional()',
      sudo:
        'z.boolean().default(false).describe("Write as root, for a path that the default user cannot write to.")',
      waitSeconds: WAIT,
    },
    call: "uploadFile(context, args)",
  },
  {
    name: "download",
    description:
      "Copy a file from a sandbox to a local file, replacing it once complete",
    args: {
      name: NAME,
      source:
        `z.string().min(1).describe("File path in the sandbox, at most 100MB; relative to the user's home directory unless absolute.")`,
      destination:
        'z.string().min(1).describe("Local file path; its directory must exist.")',
      sudo:
        'z.boolean().default(false).describe("Read as root, for a file that the default user cannot read.")',
      waitSeconds: WAIT,
    },
    call: "downloadFile(context, args)",
  },
  {
    name: "pause",
    description:
      "Save a sandbox and stop it, which ends compute charges. It can be resumed until its retention is up",
    args: {
      name: NAME,
      memory:
        'z.boolean().default(true).describe("Also save the memory, so that programs go on where they were. false saves only the files, and the sandbox starts afresh from them.")',
      waitSeconds: WAIT,
    },
    call: "pauseSandbox(context, args)",
  },
  {
    name: "resume",
    description: "Resume a paused sandbox, for as long as its timeout says",
    args: { name: NAME, waitSeconds: WAIT },
    call: "resumeSandbox(context, args)",
  },
  {
    name: "set_timeout",
    description:
      "Set how long a running sandbox still runs, longer or shorter than now",
    args: {
      name: NAME,
      timeout:
        'z.number().int().min(1).describe("Seconds from now until it is paused or deleted. The timeout setting stays as it is.")',
    },
    call: "setTimeoutOf(context, args)",
  },
  {
    name: "set_retention",
    description:
      "Set how long E2B keeps a paused sandbox that nothing uses. For one that is paused, the time starts again",
    args: {
      name: NAME,
      pausedRetentionSeconds:
        'z.number().int().min(3600).max(3153600000).nullable().describe("Seconds, from 1 hour. null keeps it until it is deleted.")',
    },
    call: "setRetention(context, args)",
  },
  {
    name: "update_network",
    description:
      "Replace the network rules of the running sandbox with those in the global arguments, at once",
    args: {},
    call: "updateNetwork(context, NETWORK_SETTINGS)",
  },
  {
    name: "snapshot",
    description:
      "Save a sandbox as a snapshot that others can start from. The sandbox goes on running, and is resumed first if it is paused",
    args: {
      name: NAME,
      snapshotName:
        'z.string().min(1).describe("Name for the snapshot. One with this name that exists is replaced.").optional()',
      memory:
        'z.boolean().default(true).describe("Also save the memory and running programs. false saves only the files, which is smaller.")',
      waitSeconds: WAIT,
    },
    call: "snapshotSandbox(context, args)",
  },
  {
    name: "fork",
    description:
      "Start a copy of a sandbox, with its files, programs and network rules. The snapshot made for it is deleted with the copy",
    args: {
      name: NAME,
      newName: 'z.string().describe("Name for the new sandbox.")',
      memory:
        'z.boolean().default(true).describe("Also copy the memory and running programs. false copies only the files.")',
      waitSeconds: WAIT,
    },
    call: "forkSandbox(context, args, CREATE_SETTINGS)",
  },
];

const SNAPSHOT_ID =
  'z.string().describe("Snapshot ID; defaults to the snapshotId global argument.").optional()';

const SNAPSHOT_METHODS: Method[] = [
  {
    name: "get",
    description: "Read a snapshot and store it",
    args: { id: SNAPSHOT_ID },
    call: "getSnapshot(context, args)",
  },
  {
    name: "sync",
    description:
      "Refresh the stored snapshot, recording it as not_found when it is gone",
    args: {},
    call: "syncSnapshot(context)",
  },
  {
    name: "list",
    description: "Store every snapshot, or those of one sandbox",
    args: {
      sandbox:
        'z.string().describe("Only snapshots of this sandbox, by name or E2B ID.").optional()',
    },
    call: "listAndStoreSnapshots(context, args)",
  },
  {
    name: "delete",
    description:
      "Delete a snapshot. E2B refuses while a sandbox that was made from it exists",
    kind: "action",
    args: { id: SNAPSHOT_ID },
    call: "deleteSnapshot(context, args)",
  },
];

export const MODEL_NAMES = ["sandbox", "snapshot"] as const;
export type ModelName = typeof MODEL_NAMES[number];

export const methods = (model: ModelName): Method[] =>
  model === "sandbox" ? SANDBOX_METHODS : SNAPSHOT_METHODS;

// --- Model files ---

const CONNECTION: Record<string, string> = {
  apiKey:
    'z.string().meta({ sensitive: true }).describe("E2B API key. Defaults to the E2B_API_KEY environment variable. Wire with a vault.get(...) expression.").optional()',
  domain:
    'z.string().regex(/^[A-Za-z0-9.-]+(:[0-9]+)?$/).describe("Domain of a self-hosted E2B. Defaults to the E2B_DOMAIN environment variable, or else e2b.app.").optional()',
};

export function globalArgs(
  schema: E2bSchema,
  model: ModelName,
): Record<string, string> {
  if (model === "snapshot") {
    return {
      ...CONNECTION,
      snapshotId:
        'z.string().describe("Snapshot that sync, and by default get and delete, act on, such as abc123:default.").optional()',
    };
  }
  return {
    ...CONNECTION,
    name:
      'z.string().max(128).regex(/^[a-zA-Z0-9_-]+$/).describe("Name of the sandbox, unique among those of the API key. Kept in its metadata, since E2B gives sandboxes only an ID. Needed by create.").optional()',
    ...Object.fromEntries(settings(schema).map(({ name, zod }) => [name, zod])),
  };
}

const object = (fields: Record<string, string>) =>
  `z.object({\n${
    Object.entries(fields).map(([name, zod]) => `  ${key(name)}: ${zod},\n`)
      .join("")
  }})`;

const resource = (name: string, description: string, zod: string) =>
  `  ${name}: {
    description: ${str(description)},
    schema: ${zod},
    lifetime: "infinite",
    garbageCollection: 10,
  },`;

/** Fields a delete or sync adds to what was last known. */
const GONE_FIELDS =
  "existed: z.boolean().nullish(), deletedAt: z.string().nullish()";

function resources(schema: E2bSchema, model: ModelName): string {
  const snapshot = storedFields(
    schema,
    answer(schema, "GET /snapshots", "200"),
  );
  if (model === "snapshot") {
    return resource(
      "state",
      "A snapshot",
      `z.looseObject({ ${snapshot}, status: z.string().nullish(), ${GONE_FIELDS} })`,
    );
  }
  const sandbox = storedFields(
    schema,
    answer(schema, "GET /sandboxes/{sandboxID}", "200"),
  );
  return [
    resource(
      "state",
      "A sandbox",
      `z.looseObject({ name: z.string(), ${sandbox}, ${GONE_FIELDS} })`,
    ),
    resource(
      "exec",
      "Output of the last command run in the sandbox",
      `z.looseObject({
      sandbox: z.string(),
      sandboxID: z.string(),
      exitCode: z.number(),
      stdout: z.string(),
      stderr: z.string(),
      truncated: z.boolean(),
      timedOut: z.boolean(),
      startedAt: z.string(),
      durationMs: z.number(),
    })`,
    ),
    resource(
      "file",
      "The last file copied to or from the sandbox",
      `z.looseObject({
      sandbox: z.string(),
      direction: z.enum(["upload", "download"]),
      source: z.string(),
      destination: z.string(),
      size: z.number(),
      sha256: z.string(),
      copiedAt: z.string(),
    })`,
    ),
    resource(
      "snapshot",
      "The last snapshot that the snapshot method took",
      `z.looseObject({ sandbox: z.string(), sandboxID: z.string(), ${snapshot} })`,
    ),
  ].join("\n");
}

const INTRO: Record<ModelName, string> = {
  sandbox: `/**
 * Swamp extension model for E2B sandboxes.
 *
 * An isolated Linux microVM. E2B knows sandboxes only by an ID, so the name
 * given here is kept in the sandbox's metadata. Every method that takes
 * \`name\` can act on any sandbox; without it they act on the one in the global
 * arguments.
 *
 * When its timeout is up, or after \`pause\`, a sandbox is saved. \`exec\`,
 * \`upload\`, \`download\`, \`snapshot\` and \`fork\` resume it when they need it.
 *
 * @module
 */`,
  snapshot: `/**
 * Swamp extension model for snapshots of E2B sandboxes.
 *
 * Snapshots are made by the \`snapshot\` method of the sandbox model, and
 * outlive their sandbox.
 *
 * @module
 */`,
};

const IMPORTS: Record<ModelName, string> = {
  sandbox: `import { execInSandbox } from "./_lib/command.ts";
import { downloadFile, uploadFile } from "./_lib/files.ts";
import {
  createSandbox,
  deleteSandbox,
  forkSandbox,
  getSandbox,
  listAndStoreSandboxes,
  pauseSandbox,
  resumeSandbox,
  setRetention,
  setTimeoutOf,
  snapshotSandbox,
  syncSandbox,
  updateNetwork,
} from "./_lib/sandbox.ts";`,
  snapshot: `import {
  deleteSnapshot,
  getSnapshot,
  listAndStoreSnapshots,
  syncSnapshot,
} from "./_lib/snapshot.ts";`,
};

export function generateE2bModel(input: {
  schema: E2bSchema;
  model: ModelName;
  version: string;
  upgradesBlock?: string;
}): string {
  const { schema, model, version, upgradesBlock } = input;
  const list = (name: string, fields: string[]) =>
    `const ${name} = [${fields.map(str).join(", ")}];`;
  const tables = model === "snapshot" ? "" : [
    "/** Global arguments that are sent to E2B. */",
    list("CREATE_SETTINGS", settings(schema).map(({ name }) => name)),
    list("NETWORK_SETTINGS", Object.keys(body(schema, NETWORK))),
  ].join("\n") + "\n\n";
  const table = methods(model).map((method) => {
    const usesArgs = /\bargs\b/.test(method.call);
    return `    ${method.name}: {
      description: ${str(method.description)},
${method.kind ? `      kind: ${str(method.kind)},\n` : ""}      arguments: ${
      object(method.args)
    },
      execute: (${
      usesArgs ? "args" : "_args"
    }: any, context: any) => ${method.call},
    },`;
  }).join("\n");
  return `${generateCopyrightHeader()}

// Auto-generated extension model for ${EXTENSION_NAME}/${model}
// Do not edit manually. Re-generate with: deno task generate:e2b

// deno-lint-ignore-file no-explicit-any

${INTRO[model]}

import { z } from "npm:zod@4.6.7";
${IMPORTS[model]}

const GlobalArgsSchema = ${object(globalArgs(schema, model))};

const RESOURCES = {
${resources(schema, model)}
} as const;

${tables}/** Swamp extension model for E2B ${model}. Registered at \`${EXTENSION_NAME}/${model}\`. */
export const model = {
  type: "${EXTENSION_NAME}/${model}",
  version: "${version}",${upgradesBlock ? `\n${upgradesBlock}` : ""}
  globalArguments: GlobalArgsSchema,
  resources: RESOURCES,
  methods: {
${table}
  },
};
`;
}

/** One shared file that the models import, copied from runtime/. */
export function generateE2bLibFile(name: string): string {
  const source = Deno.readTextFileSync(
    new URL(`./runtime/${name}`, import.meta.url),
  )
    // The generated banner below replaces the source file's own header.
    .replace(/^(\/\/.*\n)+\n/, "");
  return `${generateCopyrightHeader()}

// Auto-generated shared helper for E2B extension models.
// Do not edit manually. Re-generate with: deno task generate:e2b

${source}`;
}
