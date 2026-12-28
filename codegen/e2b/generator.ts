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
  "secret.ts",
  "archive.ts",
  "template.ts",
  "volume.ts",
];

export interface Schema {
  $ref?: string;
  allOf?: Schema[];
  oneOf?: Schema[];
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
  format?: string;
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
  /** The API for the files in a volume */
  volumes: { paths?: Record<string, Record<string, unknown>> };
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
  "GET /volumes",
  "POST /volumes",
  "GET /volumes/{volumeID}",
  "DELETE /volumes/{volumeID}",
  "GET /secrets",
  "POST /secrets",
  "GET /secrets/{secretID}",
  "POST /secrets/{secretID}",
  "DELETE /secrets/{secretID}",
  "GET /v2/templates",
  "POST /v3/templates",
  "GET /v2/templates/{templateID}",
  "PATCH /v2/templates/{templateID}",
  "GET /templates/{templateID}/files/{hash}",
  "POST /v2/templates/{templateID}/builds/{buildID}",
  "GET /templates/{templateID}/builds/{buildID}/status",
  "GET /templates/{templateID}/tags",
  "POST /templates/tags",
  "DELETE /templates/tags",
];

/** Operations left out on purpose, with the reason. */
export const SKIPPED: Record<string, string> = {
  "POST /sandboxes/{sandboxID}/fork":
    "gives the copy the name of the original; fork uses a snapshot instead",
  "POST /sandboxes/{sandboxID}/refreshes": "same as timeout",
  "GET /sandboxes/metrics": "monitoring",
  "GET /sandboxes/{sandboxID}/metrics": "monitoring",
  "GET /v2/sandboxes/{sandboxID}/logs": "monitoring",
  "GET /default-templates": "E2B's own templates",
  "GET /templates/{templateID}": "same as its v2, with every build",
  "GET /templates/{templateID}/builds": "history",
  "GET /templates/{templateID}/builds/{buildID}/logs":
    "the status of a build has them too",
  "GET /templates/aliases/{alias}": "same as reading the template",
  "GET /templates/{templateID}/tags/groups": "same as the list of tags",
  "GET /templates/{templateID}/tags/count": "same as the list of tags",
  "GET /templates/{templateID}/tags/exists": "same as the list of tags",
  "GET /templates/{templateID}/tags/{tag}/assignments": "history",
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
};

/** The calls for the files in a volume: true for those the runtime uses. */
const VOLUME_CONTENT: Record<string, boolean> = {
  "GET /volumecontent/{volumeID}/path": true,
  "DELETE /volumecontent/{volumeID}/path": true,
  "GET /volumecontent/{volumeID}/dir": true,
  "GET /volumecontent/{volumeID}/file": true,
  "PUT /volumecontent/{volumeID}/file": true,
  // An upload makes the directories it needs and sets the mode.
  "POST /volumecontent/{volumeID}/dir": false,
  "PATCH /volumecontent/{volumeID}/path": false,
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
  const content = Object.entries(schema.volumes?.paths ?? {}).flatMap((
    [path, methods],
  ) =>
    METHODS.filter((method) => methods[method])
      .map((method) => `${method.toUpperCase()} ${path}`)
  );
  for (const name of Object.keys(VOLUME_CONTENT)) {
    if (!content.includes(name)) {
      errors.push(`coverage: ${name} is gone from the API for volumes`);
    }
  }
  for (const name of content) {
    if (!(name in VOLUME_CONTENT)) {
      errors.push(
        `coverage: ${name} is new; use or skip it in ` +
          "codegen/e2b/generator.ts",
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
const DEFAULTS: Partial<Record<ModelName, Record<string, string>>> = {
  sandbox: {
    templateID: `"base"`,
    timeout: "300",
    autoPause: "true",
    pausedRetentionSeconds: "604800",
  },
};

/** Used in place of a description in the spec that would mislead. */
const OWN_TEXT: Partial<Record<ModelName, Record<string, string>>> = {
  secret: {
    value:
      "The secret itself. Wire with a vault.get(...) expression. Needed by create and update.",
    metadata: "Labels of your own, at most 32. Not secret.",
  },
  template: {
    fromImageRegistry:
      "The login for a private registry that fromImage is in. Wire the secret parts with vault.get(...) expressions.",
  },
};

/** Advice that the spec leaves out of a setting's description. */
const EXTRA_TEXT: Partial<Record<ModelName, Record<string, string>>> = {
  sandbox: {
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
      'Name or ID of a template, with a tag if you like ("my-template:v2"), or the ID of a snapshot such as "abc123:default".',
    timeout:
      "The default here is 300. exec gives the sandbox more time while a command runs.",
    volumeMounts:
      "Volumes to mount, each by its name and the directory for it. Fixed once the sandbox exists, and not part of a snapshot.",
    network:
      "Rules are not part of a snapshot, so a sandbox made from one needs them again.",
  },
  secret: {
    randomizedPlaceholder:
      "The placeholder is then stored in your swamp vault, as randomPlaceholder. See the README.",
  },
  template: {
    fromImage: "Such as python:3.12-slim. Set this or fromTemplate.",
    fromTemplate: "Such as base. Set this or fromImage.",
    startCmd:
      "Sandboxes start with this program already running, such as a server.",
    readyCmd: "Repeated until it succeeds; the template is saved then.",
    tags:
      "Without any, the build gets the tag default, which a sandbox uses unless it names another.",
  },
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
    if (s.oneOf) {
      return `z.union([${
        s.oneOf.map((one) => inputZod(schema, one)).join(", ")
      }])`;
    }
    switch (type) {
      case "boolean":
        return "z.boolean()";
      case "integer":
      case "number":
        return `z.number()${type === "integer" ? ".int()" : ""}` +
          limit("min", s.minimum) + limit("max", s.maximum);
      case "string":
        if (s.format === "password") {
          return `${SECRET}${limit("min", s.minLength)}${
            limit("max", s.maxLength)
          }`;
        }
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
        (resolve(schema, field).format === "password"
          ? undefined
          : SENSITIVE[name]) ??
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

/** The operations whose fields are the settings of a model. */
const SETTINGS_FROM: Record<ModelName, string[]> = {
  sandbox: ["POST /v2/sandboxes"],
  snapshot: [],
  secret: ["POST /secrets"],
  volume: ["POST /volumes"],
  template: [
    "POST /v3/templates",
    "POST /v2/templates/{templateID}/builds/{buildID}",
  ],
};

/** Fields that a model sets by itself or describes in its own words. */
const OWN_FIELDS: Partial<Record<ModelName, string[]>> = {
  secret: ["name"],
  volume: ["name"],
  template: ["name", "steps", "force"],
};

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

/** The settings of a model that one operation takes. */
const settingsOf = (
  schema: E2bSchema,
  model: ModelName,
  operation: string,
): Setting[] =>
  Object.entries(body(schema, operation)).filter(([name]) =>
    !OWN_FIELDS[model]?.includes(name)
  ).map(([name, field]) => {
    const text = OWN_TEXT[model]?.[name] ?? [
      flat(resolve(schema, field).description ?? `The ${model}'s ${name}.`)
        .replace(/([^.])$/, "$1."),
      EXTRA_TEXT[model]?.[name],
    ].filter(Boolean).join(" ");
    return {
      name,
      text,
      zod: described(inputZod(schema, field), text) +
        (DEFAULTS[model]?.[name]
          ? `.default(${DEFAULTS[model][name]})`
          : ".optional()"),
    };
  });

/** The settings of a model that the spec describes, in alphabetical order. */
export const settings = (
  schema: E2bSchema,
  model: ModelName = "sandbox",
): Setting[] =>
  SETTINGS_FROM[model].flatMap((name) => settingsOf(schema, model, name))
    .sort((a, b) => a.name < b.name ? -1 : 1);

// --- Stored fields ---

/** Answered by E2B, but never stored */
const NOT_STORED = [
  "envdAccessToken",
  "trafficAccessToken",
  "clientID",
  "createdBy",
];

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

/**
 * swamp fills an input from the global argument of the same name. An input that
 * must not get the sandbox's own setting needs another name; generator_test.ts
 * has the exceptions.
 */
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
      withMetadata:
        'z.record(z.string(), z.string()).describe("Only sandboxes with all of these metadata values.").optional()',
      // The name it had before. It stays in the schema because swamp drops
      // inputs that are not there without a word; see refuseOldInputs.
      metadata:
        'z.unknown().describe("Renamed to withMetadata. Passing it is an error.").optional()',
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
        'z.number().int().min(1).describe("Seconds from now until it is paused or deleted. Defaults to the timeout global argument, which stays as it is.")',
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
        'z.number().int().min(3600).max(3153600000).nullable().describe("Seconds, from 1 hour. null keeps it until it is deleted. Defaults to the pausedRetentionSeconds global argument.")',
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

const SECRET_NAME =
  'z.string().describe("Secret name or E2B ID; defaults to the name global argument.").optional()';

const SECRET_METHODS: Method[] = [
  {
    name: "create",
    description:
      "Store the secret in E2B. Refuses a name that is already taken",
    args: {},
    call: "createSecret(context)",
  },
  {
    name: "update",
    description:
      "Give the secret the value, and the metadata if set, of the global arguments. Running sandboxes use it from their next request",
    args: {},
    call: "updateSecret(context)",
  },
  {
    name: "get",
    description: "Read a secret and store what is known of it, never its value",
    args: { name: SECRET_NAME },
    call: "getSecret(context, args)",
  },
  {
    name: "sync",
    description:
      "Refresh the stored secret, recording it as not_found when it is gone",
    args: {},
    call: "syncSecret(context)",
  },
  {
    name: "list",
    description: "Store every secret of the project, without the values",
    args: {},
    call: "listAndStoreSecrets(context)",
  },
  {
    name: "delete",
    description:
      "Delete a secret. Running sandboxes stop sending it from their next request",
    kind: "action",
    args: { name: SECRET_NAME },
    call: "deleteSecret(context, args)",
  },
];

const TEMPLATE_NAME =
  'z.string().describe("Template name or E2B ID; defaults to the name global argument.").optional()';
const TAG = "z.string().regex(/^[A-Za-z0-9_.-]{1,128}$/)";

const TEMPLATE_METHODS: Method[] = [
  {
    name: "build",
    description:
      "Build the template, or build it again, and wait until it is done. Sandboxes that exist keep what they started from",
    args: {
      timeoutSeconds:
        'z.number().positive().max(86400).default(1800).describe("How long to wait. E2B goes on building after that.")',
      skipCache:
        'z.boolean().default(false).describe("Run every step again, also those that E2B has built before.")',
    },
    call: "buildTemplate(context, args, REQUEST_SETTINGS, START_SETTINGS)",
  },
  {
    name: "get",
    description: "Read a template and store it, with its tags",
    args: { name: TEMPLATE_NAME },
    call: "getTemplate(context, args)",
  },
  {
    name: "sync",
    description:
      "Refresh the stored template, recording it as not_found when it is gone",
    args: {},
    call: "syncTemplate(context)",
  },
  {
    name: "list",
    description: "Store every template of the project",
    args: {},
    call: "listAndStoreTemplates(context)",
  },
  {
    name: "delete",
    description:
      "Delete a template with all its builds. E2B refuses while a sandbox that was made from it exists",
    kind: "action",
    args: { name: TEMPLATE_NAME },
    call: "deleteTemplate(context, args)",
  },
  {
    name: "add_tags",
    description:
      "Point tags at the build that another tag points at, such as to make v2 the default",
    args: {
      name: TEMPLATE_NAME,
      from: `${TAG}.default("default").describe("Tag of the build to use.")`,
      tags:
        `z.array(${TAG}).min(1).describe("Tags to give it. One that is in use is moved. Defaults to the tags global argument.")`,
    },
    call: "addTags(context, args)",
  },
  {
    name: "remove_tags",
    description: "Remove tags. E2B refuses to remove default",
    args: {
      name: TEMPLATE_NAME,
      tags:
        `z.array(${TAG}).min(1).describe("Tags to remove. Defaults to the tags global argument.")`,
    },
    call: "removeTags(context, args)",
  },
  {
    name: "set_public",
    description:
      "Let every E2B user start sandboxes from the template, or only your project",
    args: {
      name: TEMPLATE_NAME,
      public:
        'z.boolean().describe("true shows its files to anyone who knows its name.")',
    },
    call: "setPublic(context, args)",
  },
];

const VOLUME_NAME =
  'z.string().describe("Volume name or E2B ID; defaults to the name global argument.").optional()';

const VOLUME_METHODS: Method[] = [
  {
    name: "create",
    description: "Create the volume. Refuses a name that is already taken",
    args: {},
    call: "createVolume(context)",
  },
  {
    name: "get",
    description: "Read a volume and store it; also adopts an existing one",
    args: { name: VOLUME_NAME },
    call: "getVolume(context, args)",
  },
  {
    name: "sync",
    description:
      "Refresh the stored volume, recording it as not_found when it is gone",
    args: {},
    call: "syncVolume(context)",
  },
  {
    name: "list",
    description: "Store every volume of the project",
    args: {},
    call: "listAndStoreVolumes(context)",
  },
  {
    name: "delete",
    description:
      "Delete a volume with everything in it. Refuses while a sandbox has it mounted, unless forced",
    kind: "action",
    args: {
      name: VOLUME_NAME,
      force:
        'z.boolean().default(false).describe("Delete it under running and paused sandboxes too. Their programs then fail to read it.")',
    },
    call: "deleteVolume(context, args)",
  },
  {
    name: "upload",
    description:
      "Copy a local file to a volume, replacing one that is there. No sandbox is needed",
    args: {
      name: VOLUME_NAME,
      source: 'z.string().min(1).describe("Local file, at most 100MB.")',
      destination:
        'z.string().min(1).describe("File path in the volume, from its top. Directories are created.")',
      mode:
        'z.string().regex(/^[0-7]{3,4}$/).describe("Octal file mode, e.g. 755. E2B uses 666 without it.").optional()',
    },
    call: "uploadToVolume(context, args)",
  },
  {
    name: "download",
    description:
      "Copy a file from a volume to a local file, replacing it once complete",
    args: {
      name: VOLUME_NAME,
      source:
        'z.string().min(1).describe("File path in the volume, from its top, at most 100MB.")',
      destination:
        'z.string().min(1).describe("Local file path; its directory must exist.")',
    },
    call: "downloadFromVolume(context, args)",
  },
  {
    name: "list_files",
    description: "Store what is in a directory of a volume",
    args: {
      name: VOLUME_NAME,
      path:
        'z.string().min(1).default("/").describe("Directory in the volume.")',
      depth:
        'z.number().int().min(1).max(100).default(1).describe("How many levels to go down.")',
    },
    call: "listFiles(context, args)",
  },
  {
    name: "delete_path",
    description:
      "Delete a file, or a directory with everything in it, from a volume",
    args: {
      name: VOLUME_NAME,
      path: 'z.string().min(1).describe("File or directory in the volume.")',
    },
    call: "deletePath(context, args)",
  },
];

export const MODEL_NAMES = [
  "sandbox",
  "snapshot",
  "template",
  "secret",
  "volume",
] as const;
export type ModelName = typeof MODEL_NAMES[number];

const ALL_METHODS: Record<ModelName, Method[]> = {
  sandbox: SANDBOX_METHODS,
  snapshot: SNAPSHOT_METHODS,
  template: TEMPLATE_METHODS,
  secret: SECRET_METHODS,
  volume: VOLUME_METHODS,
};
export const methods = (model: ModelName): Method[] => ALL_METHODS[model];

// --- Model files ---

const CONNECTION: Record<string, string> = {
  apiKey:
    'z.string().meta({ sensitive: true }).describe("E2B API key. Defaults to the E2B_API_KEY environment variable. Wire with a vault.get(...) expression.").optional()',
  domain:
    'z.string().regex(/^[A-Za-z0-9.-]+(:[0-9]+)?$/).describe("Domain of a self-hosted E2B. Defaults to the E2B_DOMAIN environment variable, or else e2b.app.").optional()',
};

const USER = 'z.string().min(1).describe("User, such as root.")';
/** E2B's own form of a step is a type and a list of words. */
const STEPS = `z.array(z.union([
  z.strictObject({ run: z.string().min(1).describe("Shell command."), user: ${USER}.optional() }),
  z.strictObject({
    copy: z.string().min(1).describe("Local file or directory, at most 100MB."),
    to: z.string().min(1).describe("Where to. A file goes into a directory if this ends in a slash; the content of a directory goes into this one."),
    user: ${USER}.optional(),
    mode: z.string().regex(/^[0-7]{3,4}$/).describe("Octal file mode, e.g. 755.").optional(),
    exclude: z.array(z.string().min(1)).describe("Names to leave out, such as .git, node_modules or *.log. With a slash, a path below the directory.").optional(),
  }),
  z.strictObject({ env: z.record(z.string(), z.string()).describe("Environment variables for the steps that follow. Sandboxes do not get them.") }),
  z.strictObject({ workdir: z.string().min(1).describe("Directory for the steps that follow, and for commands in sandboxes.") }),
  z.strictObject({ user: ${USER} }),
])).describe("What to do on top of the image or template, in order. Do not put secrets here: they would be in the template and in its log.").optional()`;

/** What a definition stands for, and the settings that are not in the spec. */
const OWN_ARGS: Record<ModelName, Record<string, string>> = {
  sandbox: {
    name:
      'z.string().max(128).regex(/^[a-zA-Z0-9_-]+$/).describe("Name of the sandbox, unique among those of the API key. Kept in its metadata, since E2B gives sandboxes only an ID. Needed by create.").optional()',
  },
  snapshot: {
    snapshotId:
      'z.string().describe("Snapshot that sync, and by default get and delete, act on, such as abc123:default.").optional()',
  },
  template: {
    name:
      'z.string().regex(/^[a-z0-9][a-z0-9_-]{0,127}$/).describe("Name of the template, unique in the project, without a tag. Needed by build.").optional()',
    steps: STEPS,
  },
  secret: {
    name:
      'z.string().regex(/^[A-Za-z0-9_-]{1,128}$/).describe("Name of the secret, unique in the project. E2B keeps it in lower case. Needed by create and update.").optional()',
  },
  volume: {
    name:
      'z.string().regex(/^[A-Za-z0-9_-]{1,128}$/).describe("Name of the volume, unique in the project. Needed by create.").optional()',
  },
};

export const globalArgs = (
  schema: E2bSchema,
  model: ModelName,
): Record<string, string> => ({
  ...CONNECTION,
  ...OWN_ARGS[model],
  ...Object.fromEntries(
    settings(schema, model).map(({ name, zod }) => [name, zod]),
  ),
});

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
  if (model === "secret") {
    const { placeholder, ...secret } = answer(
      schema,
      "GET /secrets/{secretID}",
      "200",
    );
    if (!placeholder) throw new Error("A secret has no placeholder any more");
    return resource(
      "state",
      "A secret, without its value",
      `z.looseObject({ ${
        storedFields(schema, secret)
      }, placeholder: z.string().nullish(), randomPlaceholder: z.string().optional().meta({ sensitive: true }), status: z.string().nullish(), ${GONE_FIELDS} })`,
    );
  }
  if (model === "volume") {
    const volume = storedFields(schema, answer(schema, "GET /volumes", "200"));
    return [
      resource(
        "state",
        "A volume",
        `z.looseObject({ ${volume}, status: z.string().nullish(), ${GONE_FIELDS} })`,
      ),
      resource(
        "file",
        "The last file copied to or from the volume",
        `z.looseObject({
        volume: z.string(),
        direction: z.enum(["upload", "download"]),
        source: z.string(),
        destination: z.string(),
        size: z.number(),
        sha256: z.string(),
        copiedAt: z.string(),
      })`,
      ),
      resource(
        "files",
        "The last list of files",
        `z.looseObject({
        volume: z.string(),
        path: z.string(),
        depth: z.number(),
        files: z.array(z.looseObject({ path: z.string().nullish(), type: z.string().nullish(), size: z.number().nullish(), mode: z.number().nullish(), mtime: z.string().nullish() })),
        truncated: z.boolean(),
        listedAt: z.string(),
      })`,
      ),
    ].join("\n");
  }
  if (model === "template") {
    const tag = storedFields(
      schema,
      answer(schema, "GET /templates/{templateID}/tags", "200"),
    );
    return [
      resource(
        "state",
        "A template and its tags",
        `z.looseObject({ name: z.string(), ${
          storedFields(
            schema,
            answer(schema, "GET /v2/templates/{templateID}", "200"),
          )
        }, tags: z.array(z.looseObject({ ${tag} })).nullish(), status: z.string().nullish(), ${GONE_FIELDS} })`,
      ),
      resource(
        "build",
        "The last build, with its log",
        `z.looseObject({
        template: z.string(),
        templateID: z.string(),
        buildID: z.string(),
        status: z.string(),
        tags: z.array(z.string()).nullish(),
        reason: z.string().nullish(),
        log: z.string(),
        startedAt: z.string(),
        durationMs: z.number(),
      })`,
      ),
    ].join("\n");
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
  template: `/**
 * Swamp extension model for E2B templates.
 *
 * What a sandbox starts from: an image or another template, and the steps done
 * on top of it. \`build\` runs them in E2B; no Docker is needed. Use the
 * template's name as the \`templateID\` of a sandbox.
 *
 * @module
 */`,
  volume: `/**
 * Swamp extension model for E2B volumes.
 *
 * Storage that outlives sandboxes and that several can use at once. A sandbox
 * mounts one with its \`volumeMounts\` setting. Files can be copied to and from
 * a volume without a sandbox.
 *
 * @module
 */`,
  secret: `/**
 * Swamp extension model for secrets stored in E2B.
 *
 * E2B puts the value into requests as they leave a sandbox, where a network
 * rule of the sandbox says so. Code in the sandbox never sees it.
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
  template: `import {
  addTags,
  buildTemplate,
  deleteTemplate,
  getTemplate,
  listAndStoreTemplates,
  removeTags,
  setPublic,
  syncTemplate,
} from "./_lib/template.ts";`,
  volume: `import {
  createVolume,
  deletePath,
  deleteVolume,
  downloadFromVolume,
  getVolume,
  listAndStoreVolumes,
  listFiles,
  syncVolume,
  uploadToVolume,
} from "./_lib/volume.ts";`,
  secret: `import {
  createSecret,
  deleteSecret,
  getSecret,
  listAndStoreSecrets,
  syncSecret,
  updateSecret,
} from "./_lib/secret.ts";`,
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
  const sent: Partial<Record<ModelName, string[]>> = {
    sandbox: [
      list("CREATE_SETTINGS", settings(schema).map(({ name }) => name)),
      list("NETWORK_SETTINGS", Object.keys(body(schema, NETWORK))),
    ],
    template: ["REQUEST_SETTINGS", "START_SETTINGS"].map((name, i) =>
      list(
        name,
        settingsOf(schema, model, SETTINGS_FROM.template[i])
          .map(({ name }) => name),
      )
    ),
  };
  const tables = sent[model]
    ? `/** Global arguments that are sent to E2B. */\n${
      sent[model].join("\n")
    }\n\n`
    : "";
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
