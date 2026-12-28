// Generates the two models of @swamp/vercel/sandboxes. The settings and the
// stored fields come from Vercel's OpenAPI document; the methods call the
// hand-written runtime. See codegen/designs/vercel.md.

import { generateCopyrightHeader } from "../../shared/licenseGenerator.ts";

export const EXTENSION_NAME = "@swamp/vercel/sandboxes";

export const LIB_FILES = [
  "sandbox_api.ts",
  "command.ts",
  "files.ts",
  "snapshot.ts",
  "sandbox.ts",
];

export interface Schema {
  type?: string;
  description?: string;
  properties?: Record<string, Schema>;
  required?: string[];
  oneOf?: Schema[];
  anyOf?: Schema[];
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

export interface Spec {
  paths?: Record<string, Record<string, unknown>>;
}

/** Every operation the runtime uses. The spec must have them all. */
export const OPERATIONS = [
  "GET /v2/sandboxes",
  "POST /v4/sandboxes",
  "GET /v2/sandboxes/{name}",
  "PATCH /v2/sandboxes/{name}",
  "DELETE /v2/sandboxes/{name}",
  "POST /v3/sandboxes/{name}/fork",
  "POST /v2/sandboxes/sessions/{sessionId}/stop",
  "POST /v2/sandboxes/sessions/{sessionId}/extend-timeout",
  "POST /v2/sandboxes/sessions/{sessionId}/network-policy",
  "POST /v3/sandboxes/sessions/{sessionId}/snapshot",
  "POST /v2/sandboxes/sessions/{sessionId}/cmd",
  "GET /v2/sandboxes/sessions/{sessionId}/cmd/{cmdId}",
  "GET /v2/sandboxes/sessions/{sessionId}/cmd/{cmdId}/logs",
  "POST /v2/sandboxes/sessions/{sessionId}/fs/write",
  "POST /v2/sandboxes/sessions/{sessionId}/fs/read",
  "GET /v2/sandboxes/snapshots",
  "GET /v2/sandboxes/snapshots/{snapshotId}",
  "DELETE /v2/sandboxes/snapshots/{snapshotId}",
];

function operation(spec: Spec, name: string): Operation | undefined {
  const [method, path] = name.split(" ");
  return spec.paths?.[path]?.[method.toLowerCase()] as Operation | undefined;
}

/** One error for each operation the runtime relies on that has gone. */
export function checkOperations(spec: Spec): string[] {
  return OPERATIONS.flatMap((name) => {
    const found = operation(spec, name);
    if (!found) return [`sandboxes: ${name} is no longer in the spec`];
    return found.deprecated ? [`sandboxes: ${name} is deprecated`] : [];
  });
}

const str = (value: string) => JSON.stringify(value);
const key = (name: string) =>
  /^[A-Za-z_$][\w$]*$/.test(name) ? name : str(name);

/** The first alternative that says what type it is. */
function resolve(schema: Schema): Schema {
  const options = schema.oneOf ?? schema.anyOf;
  const typed = options?.find((option) =>
    option.type && option.type !== "null"
  );
  if (!typed) return schema;
  return { ...typed, description: schema.description ?? typed.description };
}

// --- Settings ---

/** Fields of a request body that are not a setting of the sandbox. */
const NOT_SETTINGS: Record<string, string> = {
  name: "declared for every method",
  projectId: "a connection setting",
  runtime: "deprecated by Vercel in favor of image",
  currentSnapshotId: "an argument of update",
};

/**
 * Header values can hold a key. Only they are marked: swamp refuses literal
 * text anywhere inside a value that is, and domains are written out.
 */
const SECRET_HEADERS =
  "z.record(z.string(), z.string().meta({ sensitive: true }).describe(\"Must be one expression that reads a vault, such as ${{ 'Bearer ' + vault.get('my-vault', 'KEY') }}.\"))";

/**
 * Settings whose schema says less than their documentation, or that need more
 * than a type: secrets, values that turn a limit off, and alternatives.
 */
const OVERRIDES: Record<string, string> = {
  credentials: `z.strictObject({
    aiGateway: z.boolean().describe("The sandbox can call AI Gateway models.").optional(),
    npm: z.boolean().describe("The sandbox can install the team's private npm packages.").optional(),
  })`,
  env: "z.record(z.string(), z.string())",
  keepLastSnapshots: `z.strictObject({
    count: z.number().int().min(1).max(10).describe("Number of most recent snapshots to keep."),
    expiration: z.number().int().min(0).describe("Expiration time in milliseconds for kept snapshots. Falls back to snapshotExpiration.").optional(),
    deleteEvicted: z.boolean().describe("Whether to immediately delete evicted snapshots. Defaults to true.").optional(),
  }).nullable()`,
  mounts: `z.record(z.string(), z.strictObject({
    drive: z.string().max(64).describe("Name of the drive to mount. The drive must already exist."),
    snapshot: z.string().max(64).describe("Named snapshot from the drive to mount as read-only.").optional(),
    mode: z.enum(["snapshot", "read-write"]).optional(),
  }))`,
  // Strict, because a misspelled key would otherwise be dropped and leave the
  // sandbox more open than it was meant to be.
  networkPolicy: `z.strictObject({
    mode: z.enum(["allow-all", "deny-all", "custom", "default-allow", "default-deny"]).optional(),
    allowedDomains: z.array(z.string()).describe("Domains the sandbox can connect to, for mode custom. *.example.com matches every subdomain.").optional(),
    allowedCIDRs: z.array(z.string()).describe("Address ranges the sandbox can connect to, for mode custom.").optional(),
    deniedCIDRs: z.array(z.string()).describe("Address ranges the sandbox cannot connect to, whatever else is allowed.").optional(),
    injectionRules: z.array(z.strictObject({
      domain: z.string(),
      headers: ${SECRET_HEADERS},
      match: z.record(z.string(), z.unknown()).optional(),
    })).describe("Headers Vercel adds to requests on their way out, so that code in the sandbox can use a service without its key.").optional(),
    allow: z.union([
      z.array(z.string()),
      z.record(z.string(), z.array(z.strictObject({
        match: z.record(z.string(), z.unknown()).optional(),
        transform: z.array(z.strictObject({ headers: ${SECRET_HEADERS}.optional() })).optional(),
        forwardURL: z.string().optional(),
        response: z.record(z.string(), z.unknown()).optional(),
      }))),
    ]).describe("Without mode: domains the sandbox can connect to, or the rules for each.").optional(),
    subnets: z.strictObject({
      allow: z.array(z.string()).optional(),
      deny: z.array(z.string()).optional(),
    }).describe("With allow: address ranges to allow or deny.").optional(),
  }).refine(
    (policy) => policy.mode === undefined ? policy.allow !== undefined || policy.subnets !== undefined : policy.allow === undefined && policy.subnets === undefined,
    { message: "Give either mode with its lists, or allow and subnets" },
  )`,
  networkId: "z.string().max(255).nullable()",
  snapshotExpiration: "z.number().int().min(0)",
  // One object, not a union: swamp treats all of a union as secret when one of
  // its forms has a secret field, and then refuses a plain URL.
  source: `z.strictObject({
    type: z.enum(["git", "tarball", "snapshot"]),
    url: z.string().describe("The Git repository to clone, or the gzipped tarball to extract.").optional(),
    username: z.string().describe("For a private Git repository.").optional(),
    password: z.string().meta({ sensitive: true }).describe("Password or token for a private Git repository. Wire with a vault.get(...) expression.").optional(),
    depth: z.number().int().min(1).describe("Number of commits to fetch, for a shallow clone.").optional(),
    revision: z.string().describe("Commit, branch or tag to check out.").optional(),
    snapshotId: z.string().describe("ID of the snapshot to start from.").optional(),
  }).superRefine((source, ctx) => {
    const needed = source.type === "snapshot" ? "snapshotId" : "url";
    const allowed = source.type === "git"
      ? ["type", "url", "username", "password", "depth", "revision"]
      : ["type", needed];
    if (source[needed] === undefined) {
      ctx.addIssue({ code: "custom", path: [needed], message: "Required for type " + source.type });
    }
    for (const [key, value] of Object.entries(source)) {
      if (value !== undefined && !allowed.includes(key)) {
        ctx.addIssue({ code: "custom", path: [key], message: "Not for type " + source.type });
      }
    }
  })`,
  tags: "z.record(z.string(), z.string().max(256))",
};

/** Advice that the spec leaves out of a setting's description. */
const EXTRA_TEXT: Record<string, string> = {
  env:
    "Supply secret values with vault.get(...) expressions; Vercel does not return them.",
  image:
    'Such as "vercel/sandbox/node:24", or one of your own from the Vercel Container Registry. Vercel uses its universal Ubuntu image by default.',
  networkId: "null removes it.",
  timeout:
    "The default is 5 minutes. exec extends the session while a command runs.",
};

/** Zod for a value to send. Limits are Vercel's own. */
function inputZod(schema: Schema): string {
  const { type, ...s } = resolve(schema);
  const limit = (name: string, value?: number) =>
    value === undefined ? "" : `.${name}(${value})`;
  switch (type) {
    case "boolean":
      return "z.boolean()";
    case "integer":
    case "number":
      return `z.number()${type === "integer" ? ".int()" : ""}` +
        limit("min", s.minimum) + limit("max", s.maximum);
    case "string":
      if (s.enum) return `z.enum([${s.enum.map(String).map(str).join(", ")}])`;
      return `z.string()${limit("min", s.minLength)}${
        limit("max", s.maxLength)
      }` + (s.pattern ? `.regex(new RegExp(${str(s.pattern)}))` : "");
    case "array":
      return `z.array(${inputZod(s.items ?? {})})${limit("min", s.minItems)}${
        limit("max", s.maxItems)
      }`;
    case "object": {
      if (!s.properties) return "z.record(z.string(), z.unknown())";
      const fields = Object.entries(s.properties).map(([name, field]) =>
        `${key(name)}: ${
          described(inputZod(field), resolve(field).description)
        }${s.required?.includes(name) ? "" : ".optional()"}`
      );
      return `z.strictObject({ ${fields.join(", ")} })`;
    }
    default:
      return "z.unknown()";
  }
}

const described = (zod: string, text?: string) =>
  text ? `${zod}.describe(${str(text.replace(/\s+/g, " ").trim())})` : zod;

export interface Setting {
  name: string;
  text: string;
  zod: string;
}

/** The settings that an operation accepts, in alphabetical order. */
export function settings(spec: Spec, name: string): Setting[] {
  const schema = operation(spec, name)?.requestBody?.content
    ?.["application/json"]?.schema;
  if (!schema?.properties) throw new Error(`${name} takes no settings`);
  return Object.entries(schema.properties)
    .filter(([field]) => !(field in NOT_SETTINGS))
    .sort(([a], [b]) => a < b ? -1 : 1)
    .map(([field, fieldSchema]) => {
      const text = [
        (resolve(fieldSchema).description ?? `The sandbox's ${field}.`)
          .replace(/\s+/g, " ").trim().replace(/([^.])$/, "$1."),
        EXTRA_TEXT[field],
      ].filter(Boolean).join(" ");
      return {
        name: field,
        text,
        zod: described(OVERRIDES[field] ?? inputZod(fieldSchema), text) +
          ".optional()",
      };
    });
}

/**
 * An input under the name it had before. It stays in the schema because swamp
 * drops inputs that are not there without a word; see refuseOldInputs.
 */
const oldInput = (now: string, sensitive = false) =>
  `z.unknown()${sensitive ? ".meta({ sensitive: true })" : ""}.describe(${
    JSON.stringify(`Renamed to ${now}. Passing it is an error.`)
  }).optional()`;

const CREATE = "POST /v4/sandboxes";
const FORK = "POST /v3/sandboxes/{name}/fork";
const UPDATE = "PATCH /v2/sandboxes/{name}";

/** The settings that `update` applies: those that `create` can also set. */
export function updatable(spec: Spec): string[] {
  const create = settings(spec, CREATE).map(({ name }) => name);
  return settings(spec, UPDATE).map(({ name }) => name)
    .filter((name) => create.includes(name));
}

// --- Stored fields ---

/**
 * Zod for a value that Vercel returned. Every field may be missing or null
 * and unknown ones pass, so a change on Vercel's side never fails a method.
 */
function storedZod(schema: Schema): string {
  const { type, ...s } = resolve(schema);
  switch (type) {
    case "boolean":
    case "string":
      return `z.${type}()`;
    case "integer":
    case "number":
      return "z.number()";
    case "array":
      return `z.array(${storedZod(s.items ?? {})})`;
    case "object":
      return s.properties
        ? `z.looseObject({ ${storedFields(s.properties)} })`
        : "z.record(z.string(), z.unknown())";
    default:
      return "z.unknown()";
  }
}

const storedFields = (properties: Record<string, Schema>) =>
  Object.entries(properties)
    .map(([name, field]) => `${key(name)}: ${storedZod(field)}.nullish()`)
    .join(", ");

/** The fields of one part of an operation's successful answer. */
function answer(
  spec: Spec,
  name: string,
  part: string,
): Record<string, Schema> {
  const schema = operation(spec, name)?.responses?.["200"]?.content
    ?.["application/json"]?.schema;
  const found = schema?.properties?.[part];
  const fields = found && resolve(found);
  const properties = fields?.type === "array"
    ? fields.items?.properties
    : fields?.properties;
  if (!properties) throw new Error(`${name} does not describe its ${part}`);
  return properties;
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
  'z.string().describe("Sandbox name; defaults to the name global argument.").optional()';
const WAIT =
  'z.number().min(0).max(3600).default(120).describe("How long, in seconds, to wait for a sandbox that is starting or stopping.")';

/**
 * swamp fills an input from the global argument of the same name. An input that
 * must not get the sandbox's own setting needs another name; generator_test.ts
 * has the exceptions.
 */
function sandboxMethods(spec: Spec): Method[] {
  return [
    {
      name: "create",
      description:
        "Create the sandbox. Refuses a name that is already taken in the project",
      args: {},
      call: "createSandbox(context, CREATE_SETTINGS)",
    },
    {
      name: "get",
      description:
        "Read a sandbox and store it, without starting it; also adopts an existing one",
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
      description: "Store every sandbox of the project",
      args: {
        namePrefix:
          'z.string().min(1).describe("Only sandboxes whose name starts with this.").optional()',
        tag:
          'z.string().regex(/^[^:]+:/).describe("Only sandboxes with this tag, as key:value.").optional()',
        status:
          'z.enum(["running", "stopping", "stopped"]).describe("Only sandboxes in this state.").optional()',
      },
      call: "listAndStoreSandboxes(context, args)",
    },
    {
      name: "update",
      description:
        "Apply the settings that can change. The network policy, ports and tags take effect at once, the rest when the sandbox next starts",
      args: {
        currentSnapshotId:
          'z.string().max(128).describe("Roll back: start next from this snapshot instead of the latest.").optional()',
      },
      call: "updateSandbox(context, args, UPDATE_SETTINGS)",
    },
    {
      name: "delete",
      description:
        "Stop and delete a sandbox. Its snapshots are kept unless asked",
      kind: "action",
      args: {
        name: NAME,
        deleteSnapshots:
          'z.boolean().default(false).describe("Also delete its snapshots that no other sandbox uses. Vercel charges for the storage of those that stay, until they expire.")',
      },
      call: "deleteSandbox(context, args)",
    },
    {
      name: "exec",
      description:
        "Run a shell command in a sandbox and store its output, starting the sandbox if it is stopped",
      args: {
        name: NAME,
        command:
          'z.string().min(1).describe("Command for sh. Vercel stores it, so pass secrets in commandEnv.")',
        cwd:
          `z.string().describe("Directory to run in; defaults to the sandbox's working directory.").optional()`,
        commandEnv:
          'z.record(z.string(), z.string()).meta({ sensitive: true }).describe("Environment variables for this command. Supply secret values with vault.get(...) expressions.").optional()',
        env: oldInput("commandEnv", true),
        sudo: 'z.boolean().default(false).describe("Run as root.")',
        okExitCodes:
          'z.union([z.array(z.number().int()), z.literal("any")]).default([0]).describe("Exit codes that do not fail the method, or any.")',
        timeoutSeconds:
          'z.number().positive().max(18000).default(600).describe("When to kill the command. The session is extended while it runs, up to the longest your plan allows.")',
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
          `z.string().min(1).describe("File path in the sandbox; relative to its working directory unless absolute. The directory must exist.")`,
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
          `z.string().min(1).describe("File path in the sandbox, at most 100MB; relative to its working directory unless absolute.")`,
        destination:
          'z.string().min(1).describe("Local file path; its directory must exist.")',
        waitSeconds: WAIT,
      },
      call: "downloadFile(context, args)",
    },
    {
      name: "stop",
      description:
        "Stop a sandbox, which ends compute charges. A persistent one saves its files first",
      args: { name: NAME, waitSeconds: WAIT },
      call: "stopSandbox(context, args)",
    },
    {
      name: "resume",
      description: "Start a stopped sandbox from its latest snapshot",
      args: { name: NAME, waitSeconds: WAIT },
      call: "resumeSandbox(context, args)",
    },
    {
      name: "extend_timeout",
      description: "Give a running sandbox more time before Vercel stops it",
      args: {
        name: NAME,
        duration:
          'z.number().int().min(1000).describe("Milliseconds to add to this session. The timeout setting stays as it is.")',
      },
      call: "extendTimeout(context, args)",
    },
    {
      name: "snapshot",
      description:
        "Save a sandbox's files as a snapshot that others can start from. Vercel stops the sandbox to do so",
      args: {
        name: NAME,
        expiration:
          'z.number().int().min(0).describe("Milliseconds without use after which Vercel deletes the snapshot. 0 keeps it for good; the default is the setting of the sandbox, or else 7 days.").optional()',
        waitSeconds: WAIT,
      },
      call: "snapshotSandbox(context, args)",
    },
    {
      name: "fork",
      description:
        "Create a new sandbox from the settings and latest snapshot of another",
      args: {
        name: NAME,
        newName: 'z.string().describe("Name for the new sandbox.")',
        settings: `z.strictObject({ ${
          settings(spec, FORK).map(({ name, zod }) => `${name}: ${zod}`)
            .join(", ")
        } }).describe("Settings that differ from those of the original.").optional()`,
        ...Object.fromEntries(
          settings(spec, FORK).map(({ name, zod }) => [
            name,
            oldInput(`settings.${name}`, zod.includes("sensitive: true")),
          ]),
        ),
      },
      call: "forkSandbox(context, args, FORK_SETTINGS)",
    },
  ];
}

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
    description: "Store every snapshot of the project, or of one sandbox",
    args: {
      sandbox:
        'z.string().describe("Only snapshots of the sandbox with this name.").optional()',
    },
    call: "listAndStoreSnapshots(context, args)",
  },
  {
    name: "delete",
    description:
      "Delete a snapshot. Sandboxes that would start from it no longer can",
    kind: "action",
    args: { id: SNAPSHOT_ID },
    call: "deleteSnapshot(context, args)",
  },
];

export const MODEL_NAMES = ["sandbox", "snapshot"] as const;
export type ModelName = typeof MODEL_NAMES[number];

export const methods = (spec: Spec, model: ModelName): Method[] =>
  model === "sandbox" ? sandboxMethods(spec) : SNAPSHOT_METHODS;

// --- Model files ---

const CONNECTION: Record<string, string> = {
  token:
    'z.string().meta({ sensitive: true }).describe("Vercel access token. Defaults to the VERCEL_TOKEN environment variable. Wire with a vault.get(...) expression.").optional()',
  teamId:
    'z.string().describe("ID of the team that owns the project. Defaults to the VERCEL_TEAM_ID or VERCEL_ORG_ID environment variable.").optional()',
  slug:
    'z.string().describe("Slug of the team, instead of teamId.").optional()',
  projectId:
    'z.string().describe("ID or name of the project that holds the sandboxes. Defaults to the VERCEL_PROJECT_ID environment variable.").optional()',
};

export function globalArgs(
  spec: Spec,
  model: ModelName,
): Record<string, string> {
  if (model === "snapshot") {
    return {
      ...CONNECTION,
      snapshotId:
        'z.string().describe("Snapshot that sync, and by default get and delete, act on.").optional()',
    };
  }
  return {
    ...CONNECTION,
    name:
      'z.string().max(128).regex(/^[a-zA-Z0-9_-]+$/).describe("Name of the sandbox, unique in the project. Needed by create.").optional()',
    ...Object.fromEntries(
      settings(spec, CREATE).map(({ name, zod }) => [name, zod]),
    ),
  };
}

const object = (fields: Record<string, string>) =>
  `z.object({\n${
    Object.entries(fields).map(([name, zod]) => `  ${key(name)}: ${zod},\n`)
      .join("")
  }})`;

const COPIED = `  file: {
    description: "The last file copied to or from the sandbox",
    schema: z.looseObject({
      sandbox: z.string(),
      direction: z.enum(["upload", "download"]),
      source: z.string(),
      destination: z.string(),
      size: z.number(),
      sha256: z.string(),
      copiedAt: z.string(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },`;

const EXEC = `  exec: {
    description: "Output of the last command run in the sandbox",
    schema: z.looseObject({
      sandbox: z.string(),
      command_id: z.string(),
      exitCode: z.number(),
      stdout: z.string(),
      stderr: z.string(),
      truncated: z.boolean(),
      timedOut: z.boolean(),
      startedAt: z.string(),
      durationMs: z.number(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },`;

/** Fields a delete or sync adds to what was last known. */
const GONE_FIELDS =
  "existed: z.boolean().nullish(), deletedAt: z.string().nullish()";

function resources(spec: Spec, model: ModelName): string {
  const snapshot = storedFields(
    answer(spec, "GET /v2/sandboxes/snapshots/{snapshotId}", "snapshot"),
  );
  const state = (description: string, fields: string) =>
    `  state: {
    description: ${str(description)},
    schema: z.looseObject({ ${fields}, ${GONE_FIELDS} }),
    lifetime: "infinite",
    garbageCollection: 10,
  },`;
  if (model === "snapshot") return state("A sandbox snapshot", snapshot);
  const read = "GET /v2/sandboxes/{name}";
  const part = (name: string) => storedFields(answer(spec, read, name));
  return [
    state(
      "A sandbox, with its routes and session unless it came from list",
      `${part("sandbox")}, routes: z.array(z.looseObject({ ${
        part("routes")
      } })).nullish(), session: z.looseObject({ ${
        part("session")
      } }).nullish()`,
    ),
    EXEC,
    COPIED,
    `  snapshot: {
    description: "The last snapshot that the snapshot method took",
    schema: z.looseObject({ sandbox: z.string(), ${snapshot} }),
    lifetime: "infinite",
    garbageCollection: 10,
  },`,
  ].join("\n");
}

const INTRO: Record<ModelName, string> = {
  sandbox: `/**
 * Swamp extension model for Vercel sandboxes.
 *
 * An isolated Linux microVM that belongs to a Vercel project. Its name
 * identifies it, so every method that takes \`name\` can act on any sandbox
 * of the project; without it they act on the one in the global arguments.
 *
 * A sandbox runs in sessions. When a session ends, a persistent sandbox saves
 * its files, and \`exec\`, \`upload\`, \`download\` and \`snapshot\` start a new
 * session from them when they need one.
 *
 * @module
 */`,
  snapshot: `/**
 * Swamp extension model for snapshots of Vercel sandboxes.
 *
 * Snapshots are made by the \`snapshot\` method of the sandbox model, and by
 * Vercel when a persistent sandbox stops. They outlive their sandbox.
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
  extendTimeout,
  forkSandbox,
  getSandbox,
  listAndStoreSandboxes,
  resumeSandbox,
  snapshotSandbox,
  stopSandbox,
  syncSandbox,
  updateSandbox,
} from "./_lib/sandbox.ts";`,
  snapshot: `import {
  deleteSnapshot,
  getSnapshot,
  listAndStoreSnapshots,
  syncSnapshot,
} from "./_lib/snapshot.ts";`,
};

export function generateSandboxModel(input: {
  spec: Spec;
  model: ModelName;
  version: string;
  upgradesBlock?: string;
}): string {
  const { spec, model, version, upgradesBlock } = input;
  const list = (name: string, fields: string[]) =>
    `const ${name} = [${fields.map(str).join(", ")}];`;
  const tables = model === "snapshot" ? "" : [
    "/** Global arguments that each method sends to Vercel. */",
    list("CREATE_SETTINGS", settings(spec, CREATE).map(({ name }) => name)),
    list("UPDATE_SETTINGS", updatable(spec)),
    list("FORK_SETTINGS", settings(spec, FORK).map(({ name }) => name)),
  ].join("\n") + "\n\n";
  const table = methods(spec, model).map((method) => {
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
// Do not edit manually. Re-generate with: deno task generate:vercel

// deno-lint-ignore-file no-explicit-any

${INTRO[model]}

import { z } from "npm:zod@4.6.7";
${IMPORTS[model]}

const GlobalArgsSchema = ${object(globalArgs(spec, model))};

const RESOURCES = {
${resources(spec, model)}
} as const;

${tables}/** Swamp extension model for Vercel ${model}. Registered at \`${EXTENSION_NAME}/${model}\`. */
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
export function generateSandboxLibFile(name: string): string {
  const source = Deno.readTextFileSync(
    new URL(`./runtime/${name}`, import.meta.url),
  )
    // The generated banner below replaces the source file's own header.
    .replace(/^(\/\/.*\n)+\n/, "");
  return `${generateCopyrightHeader()}

// Auto-generated shared helper for Vercel sandbox extension models.
// Do not edit manually. Re-generate with: deno task generate:vercel

${source}`;
}
