// Generates the models of @swamp/daytona. The settings and the stored fields
// come from Daytona's OpenAPI document; the methods call the hand-written
// runtime. See codegen/designs/daytona.md.

import { generateCopyrightHeader } from "../shared/licenseGenerator.ts";

export const EXTENSION_NAME = "@swamp/daytona";

export const LIB_FILES = [
  "daytona.ts",
  "command.ts",
  "files.ts",
  "snapshot.ts",
  "sandbox.ts",
];

export interface Schema {
  $ref?: string;
  allOf?: Schema[];
  oneOf?: Schema[];
  anyOf?: Schema[];
  /** OpenAPI 3.1 writes a value that may be null as a list of types */
  type?: string | string[];
  description?: string;
  deprecated?: boolean;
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

interface Document {
  paths?: Record<string, Record<string, unknown>>;
  components?: { schemas?: Record<string, Schema> };
}

/** What fetch-schema stores. */
export interface DaytonaSchema {
  /** The commit of Daytona's repository that the documents come from */
  revision?: string;
  /** The API that manages sandboxes */
  api: Document;
  /** The API of the service inside a sandbox, for commands and files */
  toolbox: Document;
}

/** Which operations of a document are used, and why others are not. */
interface Coverage {
  used: string[];
  skipped: Record<string, string>;
  /** Parts that are left out whole */
  areas: Record<string, string>;
}

const LATER = "not covered yet";
const ACCOUNT = "management of the account";
const OTHER_CLASS = "for sandboxes that are not Linux on a CPU";

export const COVERAGE: Record<"api" | "toolbox", Coverage> = {
  api: {
    used: [
      "GET /sandboxes/search",
      "POST /sandboxes",
      "POST /sandboxes/from-snapshot",
      "GET /sandboxes/{sandbox_id}",
      "DELETE /sandboxes/{sandbox_id}",
      "POST /sandboxes/{sandbox_id}/start",
      "POST /sandboxes/{sandbox_id}/stop",
      "POST /sandboxes/{sandbox_id}/pause",
      "POST /sandboxes/{sandbox_id}/resume",
      "POST /sandboxes/{sandbox_id}/fork",
      "POST /sandboxes/{sandbox_id}/snapshots",
      "POST /sandboxes/{sandbox_id}/access-token",
      "PATCH /sandboxes/{sandbox_id}/lifecycle-policy",
      "PUT /sandboxes/{sandbox_id}/labels",
      "PUT /sandboxes/{sandbox_id}/network-policy",
      "PUT /sandboxes/{sandbox_id}/ports/{port}",
      "DELETE /sandboxes/{sandbox_id}/ports/{port}",
      "GET /snapshots/search",
      "GET /snapshots/{id}",
      "DELETE /snapshots/{id}",
    ],
    skipped: {
      "GET /sandboxes/batch-wait": "waits for many at once",
      "POST /sandboxes/{sandbox_id}/restart": "same as stop and start",
      "POST /sandboxes/{sandbox_id}/reset-idle-timer":
        "running a command does that",
      "POST /sandboxes/{sandbox_id}/resize": OTHER_CLASS,
      "POST /sandboxes/gpu": OTHER_CLASS,
      "POST /sandboxes/macos": OTHER_CLASS,
      "GET /sandboxes/{sandbox_id}/network-policy":
        "the rules come from the definition",
      "GET /sandboxes/{sandbox_id}/ports": "the sandbox lists them",
      "GET /sandboxes/{sandbox_id}/ports/{port}": "the sandbox lists them",
      "POST /sandboxes/{sandbox_id}/ports/{port}/preview-url":
        "returns a credential",
      "POST /sandboxes/{sandbox_id}/ports/{port}/signed-preview-urls":
        "returns a credential",
      "POST /sandboxes/{sandbox_id}/signed-preview-urls/revoke":
        "for the ones above",
      "POST /sandboxes/{sandbox_id}/access/sign": "returns a credential",
      "POST /sandboxes/{sandbox_id}/files/sign": "returns a credential",
      "POST /sandboxes/{sandbox_id}/signing-key/rotate": "for the ones above",
      "GET /sandboxes/{sandbox_id}/build-logs-url": "monitoring",
      "GET /sandboxes/{sandbox_id}/console-logs": "monitoring",
      "GET /sandboxes/{sandbox_id}/logs": "monitoring",
      "GET /sandboxes/{sandbox_id}/identity": LATER,
      "PUT /sandboxes/{sandbox_id}/identity": LATER,
      "GET /sandboxes/{sandbox_id}/secrets": LATER,
      "PUT /sandboxes/{sandbox_id}/secrets": LATER,
      "POST /sandboxes/{sandbox_id}/images": LATER,
      "GET /sandboxes/{sandbox_id}/process-exit-action": LATER,
      "POST /sandboxes/{sandbox_id}/process-exit-action": LATER,
      "DELETE /sandboxes/{sandbox_id}/process-exit-action": LATER,
    },
    areas: {
      "/images": LATER,
      "/api-keys/": ACCOUNT,
      "/orgs": ACCOUNT,
      "/projects": ACCOUNT,
      "/auth/": ACCOUNT,
      "/audit/": ACCOUNT,
      "/roles": ACCOUNT,
      "/permissions": ACCOUNT,
      "/usage/": ACCOUNT,
      "/invitations/": ACCOUNT,
      "/me": ACCOUNT,
      "/migration/": "moves sandboxes from the older platform",
      "/regions": "a list to choose from",
      "/config": "not a resource",
      "/health": "not a resource",
      "/events/": "monitoring",
      "/reservations": OTHER_CLASS,
      "/cpu-catalog": "a list to choose from",
      "/gpu-catalog": OTHER_CLASS,
      "/mac-": OTHER_CLASS,
      "/build-contexts": LATER,
      "/volumes": LATER,
      "/secrets": LATER,
      "/registries": LATER,
    },
  },
  toolbox: {
    used: [
      "GET /processes",
      "POST /processes",
      "GET /processes/{id}",
      "DELETE /processes/{id}",
      "GET /processes/{id}/wait",
      "GET /processes/{id}/logs",
      "POST /files/upload",
      "GET /files/download",
      "GET /files/info",
      "POST /files/permissions",
    ],
    skipped: {
      "GET /processes/{id}/attach": "interactive",
      "POST /processes/{id}/stdin": "interactive",
      "POST /processes/{id}/resize": "interactive",
      "POST /processes/{id}/signals": "a command ends at its timeout",
      "POST /processes:kill": "a command ends at its timeout",
    },
    areas: {
      "/files": "a command does the rest",
      "/git/": "a command does that",
      "/env": "a command has variables of its own",
      "/computeruse/": "interactive",
      "/sessions": "interactive",
      "/docker/": "monitoring",
      "/info": "monitoring",
      "/port": "monitoring",
      "/system/": "monitoring",
      "/version": "monitoring",
      "/volumes/": LATER,
    },
  },
};

const METHODS = ["get", "post", "put", "patch", "delete"];

const operationIn = (doc: Document, name: string) => {
  const [method, path] = name.split(" ");
  return doc.paths?.[path]?.[method.toLowerCase()] as Operation | undefined;
};

function operation(schema: DaytonaSchema, name: string): Operation {
  const found = operationIn(schema.api, name);
  if (!found) throw new Error(`The spec has no ${name}`);
  return found;
}

/**
 * Checks the tables above against the spec, both ways: nothing new goes
 * unnoticed, and nothing the runtime relies on has gone. One error each.
 */
export function checkCoverage(schema: DaytonaSchema): string[] {
  const errors: string[] = [];
  for (const which of ["api", "toolbox"] as const) {
    const doc = schema[which];
    const { used, skipped, areas } = COVERAGE[which];
    const report = (name: string, problem: string) =>
      errors.push(`coverage: ${which}: ${name} ${problem}`);
    for (const name of used) {
      const found = operationIn(doc, name);
      if (!found) report(name, "is no longer in the spec");
      else if (found.deprecated) report(name, "is deprecated");
    }
    for (const name of Object.keys(skipped)) {
      if (!operationIn(doc, name)) {
        report(name, "is in the skip list but gone");
      }
    }
    for (const [path, methods] of Object.entries(doc.paths ?? {})) {
      if (Object.keys(areas).some((area) => path.startsWith(area))) continue;
      for (const method of METHODS) {
        const found = methods[method] as Operation | undefined;
        const name = `${method.toUpperCase()} ${path}`;
        if (!found || found.deprecated) continue;
        if (!used.includes(name) && !(name in skipped)) {
          report(
            name,
            "is new; use or skip it in codegen/daytona/generator.ts",
          );
        }
      }
    }
  }
  return errors;
}

const str = (value: string) => JSON.stringify(value);
const key = (name: string) =>
  /^[A-Za-z_$][\w$]*$/.test(name) ? name : str(name);

const flat = (text: string) => text.replace(/\s+/g, " ").trim();

const isNull = (value: Schema) => value.type === "null";

/**
 * Follows references, joins `allOf`, and drops the choice of null: a setting
 * that is not wanted is left out, and any stored field may be null. The outer
 * text wins.
 */
function resolve(
  schema: DaytonaSchema,
  value: Schema,
  depth = 0,
): Schema & { type?: string } {
  if (depth > 20) throw new Error("The spec has a reference that goes around");
  const { $ref, allOf, oneOf, anyOf, type, ...own } = value;
  const choices = (oneOf ?? anyOf ?? []).filter((one) => !isNull(one));
  let all: Schema = {};
  const parts = [
    ...($ref
      ? [
        schema.api.components?.schemas?.[
          $ref.replace("#/components/schemas/", "")
        ],
      ]
      : []),
    ...(allOf ?? []),
    ...(choices.length === 1 ? choices : []),
  ];
  for (const part of parts) {
    if (!part) throw new Error(`The spec has no schema ${$ref}`);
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
  const types = [type ?? []].flat().filter((one) => one !== "null");
  return {
    ...all,
    ...own,
    ...(choices.length > 1 ? { oneOf: choices } : {}),
    ...(types.length ? { type: types[0] } : {}),
  } as Schema & { type?: string };
}

// --- Settings ---

/** Settings that this model gives a value when Daytona's own would surprise. */
const DEFAULTS: Record<string, string> = {
  persistent: "true",
  create_timeout_seconds: "300",
};

/** Used in place of a description in the spec that is long or misleads. */
const OWN_TEXT: Record<string, string> = {
  create_timeout_seconds:
    "Seconds allowed for the sandbox to start, waiting for free capacity included. The default here is 300; -1 uses the longest that Daytona allows.",
  env:
    "Environment variables of the sandbox. Supply secret values with vault.get(...) expressions; they are not stored in swamp's records.",
  image:
    "Name of an image in your Daytona project, or its ID. Daytona's own default image without it.",
  kvm:
    "Whether the sandbox can run virtual machines of its own. Needs persistent: false, no volumes, secrets or network_policy, and an organization that has this enabled.",
  labels: "Labels of your own, to find the sandbox by.",
  lifecycle_policy:
    "When the sandbox is paused, stopped or deleted by itself. Without a timeout, Daytona's default applies: 300 seconds, unless your project has another.",
  network_policy: "What the sandbox can reach. Everything, without it.",
  persistent:
    "Whether the sandbox can be paused, stopped and forked, and outlives its timeout. On by default here. Cannot be changed later. A sandbox from a snapshot takes it from there.",
  region_id:
    "Region to create the sandbox in. Your project's default without it.",
  secrets:
    "Secrets of your Daytona project to attach, each by its name, or with the variable to put it in. The sandbox sees only a placeholder.",
};

/** Sent by the runtime, or for something that is not covered. */
const LEFT_OUT = ["name", "idempotency_key", "wait_seconds", "desktop"];

/** The first sentences of a text, as many as fit; some of Daytona's go on. */
function shortened(text: string): string {
  if (text.length <= 450) return text;
  const end = text.slice(0, 450).lastIndexOf(". ");
  return end > 0 ? text.slice(0, end + 1) : `${text.slice(0, 447)}...`;
}

const described = (zod: string, text?: string) =>
  text ? `${zod}.describe(${str(shortened(flat(text)))})` : zod;

/** Settings that sound like a secret but hold the name of one. */
const SECRET_NAMES = ["credentials_secret"];
const NOT_A_SECRET =
  "\n// swamp-quality-ignore credentials-sensitive-field: the name of a secret\n";

/** Zod for a value to send. Objects are strict, to catch misspelled keys. */
function inputZod(schema: DaytonaSchema, value: Schema): string {
  const { type, ...s } = resolve(schema, value);
  const limit = (name: string, value?: number) =>
    value === undefined ? "" : `.${name}(${value})`;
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
  }
  if (s.properties) {
    const fields = Object.entries(s.properties).map(([name, field]) =>
      `${SECRET_NAMES.includes(name) ? NOT_A_SECRET : ""}${key(name)}: ${
        described(
          inputZod(schema, field),
          resolve(schema, field).description,
        )
      }${s.required?.includes(name) ? "" : ".optional()"}`
    );
    return `z.strictObject({ ${fields.join(", ")} })`;
  }
  const items = typeof s.additionalProperties === "object" &&
      Object.keys(s.additionalProperties).length
    ? inputZod(schema, s.additionalProperties)
    : "z.unknown()";
  return type === "object" || s.additionalProperties
    ? `z.record(z.string(), ${items})`
    : "z.unknown()";
}

export interface Setting {
  name: string;
  text: string;
  zod: string;
}

function body(schema: DaytonaSchema, name: string): Record<string, Schema> {
  const found = operation(schema, name).requestBody?.content
    ?.["application/json"]?.schema;
  const properties = found && resolve(schema, found).properties;
  if (!properties) throw new Error(`${name} takes no settings`);
  return Object.fromEntries(
    Object.entries(properties)
      .filter(([, field]) => !resolve(schema, field).deprecated)
      .sort(([a], [b]) => a < b ? -1 : 1),
  );
}

const CREATE = "POST /sandboxes";
const RESTORE = "POST /sandboxes/from-snapshot";
const LIFECYCLE = "PATCH /sandboxes/{sandbox_id}/lifecycle-policy";

/** The settings of a sandbox that the spec describes, in alphabetical order. */
export const settings = (schema: DaytonaSchema): Setting[] =>
  Object.entries(body(schema, CREATE))
    .filter(([name]) => !LEFT_OUT.includes(name))
    .map(([name, field]) => {
      const text = OWN_TEXT[name] ??
        flat(resolve(schema, field).description ?? `The sandbox's ${name}.`)
          .replace(/([^.])$/, "$1.");
      // Not marked as sensitive: swamp would refuse plain values in it.
      const zod = inputZod(schema, field);
      return {
        name,
        text,
        zod: described(zod, text) +
          (DEFAULTS[name] ? `.default(${DEFAULTS[name]})` : ".optional()"),
      };
    });

/** Settings that a sandbox made from a snapshot takes too. */
const restoreSettings = (schema: DaytonaSchema) =>
  Object.keys(body(schema, RESTORE))
    .filter((name) => !LEFT_OUT.includes(name) && name !== "snapshot");

// --- Stored fields ---

/** Answered by Daytona, but never stored */
const NOT_STORED = ["access_token", "cursor"];

/**
 * Zod for a value that Daytona returned. Every field may be missing or null and
 * unknown ones pass, so a change on Daytona's side never fails a method.
 */
function storedZod(schema: DaytonaSchema, value: Schema): string {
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
  schema: DaytonaSchema,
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
  schema: DaytonaSchema,
  name: string,
  status: string,
): Record<string, Schema> {
  const found = operation(schema, name).responses?.[status]?.content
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
  'z.string().describe("Sandbox name or Daytona ID; defaults to the name global argument.").optional()';
const WAIT =
  'z.number().min(0).max(3600).default(120).describe("How long, in seconds, to wait for the sandbox to get ready.")';

/**
 * swamp fills an input from the global argument of the same name. An input that
 * must not get the sandbox's own setting needs another name; generator_test.ts
 * has the exceptions.
 */
const sandboxMethods = (schema: DaytonaSchema): Method[] => [
  {
    name: "create",
    description:
      "Create the sandbox and wait until it runs. Refuses a name that is already taken",
    args: {},
    call: "createSandbox(context, CREATE_SETTINGS, SNAPSHOT_SETTINGS)",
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
      status:
        'z.enum(["running", "paused", "stopped", "failed"]).describe("Only sandboxes in this state.").optional()',
      withLabels:
        'z.record(z.string(), z.string()).describe("Only sandboxes with all of these labels.").optional()',
    },
    call: "listAndStoreSandboxes(context, args)",
  },
  {
    name: "delete",
    description: "Delete a sandbox with its files. Its snapshots are kept",
    kind: "action",
    args: { name: NAME },
    call: "deleteSandbox(context, args)",
  },
  {
    name: "exec",
    description:
      "Run a shell command in a sandbox and store its output, starting the sandbox if it is paused or stopped",
    args: {
      name: NAME,
      command:
        'z.string().min(1).describe("Command for sh. Pass secrets in commandEnv.")',
      cwd:
        `z.string().describe("Directory to run in; defaults to the user's home directory.").optional()`,
      commandEnv:
        'z.record(z.string(), z.string()).meta({ sensitive: true }).describe("Environment variables for this command. Supply secret values with vault.get(...) expressions.").optional()',
      runAs:
        `z.string().min(1).describe("User to run as; defaults to the sandbox's, which is root in Daytona's own image.").optional()`,
      okExitCodes:
        'z.union([z.array(z.number().int()), z.literal("any")]).default([0]).describe("Exit codes that do not fail the method, or any.")',
      timeoutSeconds:
        'z.number().positive().max(86400).default(600).describe("When to kill the command. The sandbox gets more time while it runs, as far as your plan allows.")',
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
        'z.string().startsWith("/").describe("Absolute file path in the sandbox. Directories are created.")',
      mode:
        'z.string().regex(/^[0-7]{3,4}$/).describe("Octal file mode, e.g. 755, set after the copy. Without it a replaced file keeps its mode.").optional()',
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
        'z.string().startsWith("/").describe("Absolute file path in the sandbox, at most 100MB.")',
      destination:
        'z.string().min(1).describe("Local file path; its directory must exist.")',
      waitSeconds: WAIT,
    },
    call: "downloadFile(context, args)",
  },
  {
    name: "pause",
    description:
      "Save a persistent sandbox with its memory and running programs, which ends compute charges",
    args: { name: NAME, waitSeconds: WAIT },
    call: 'restSandbox(context, args, "pause")',
  },
  {
    name: "stop",
    description:
      "Shut a persistent sandbox down, which keeps its files but ends its programs",
    args: { name: NAME, waitSeconds: WAIT },
    call: 'restSandbox(context, args, "stop")',
  },
  {
    name: "start",
    description:
      "Start a stopped sandbox, or resume a paused one with its programs",
    args: { name: NAME, waitSeconds: WAIT },
    call: "startSandbox(context, args)",
  },
  {
    name: "set_lifecycle",
    description:
      "Change when a sandbox is paused, stopped or deleted by itself. What is not given stays as it is",
    args: {
      name: NAME,
      ...Object.fromEntries(
        Object.entries(body(schema, LIFECYCLE)).map(([name, field]) => [
          name,
          described(
            inputZod(schema, field),
            resolve(schema, field).description,
          ) + ".optional()",
        ]),
      ),
    },
    call: "setLifecycle(context, args, LIFECYCLE_SETTINGS)",
  },
  {
    name: "set_labels",
    description: "Replace all labels of a sandbox",
    args: {
      name: NAME,
      labels:
        'z.record(z.string(), z.string()).describe("The new labels; defaults to the labels global argument. {} removes all.")',
    },
    call: "setLabels(context, args)",
  },
  {
    name: "update_network",
    description:
      "Replace the network rules of the sandbox with network_policy in the global arguments",
    args: {},
    call: "updateNetwork(context)",
  },
  {
    name: "expose_port",
    description: "Give a port of a sandbox a web address, and store it",
    args: {
      name: NAME,
      port:
        'z.number().int().min(1).max(65535).describe("Port in the sandbox.")',
      public:
        'z.boolean().default(false).describe("Let anyone who has the address open it. Without this, a request needs a credential of the sandbox.")',
    },
    call: "exposePort(context, args)",
  },
  {
    name: "close_port",
    description: "Take the web address of a port away",
    kind: "action",
    args: {
      name: NAME,
      port:
        'z.number().int().min(1).max(65535).describe("Port in the sandbox.")',
    },
    call: "closePort(context, args)",
  },
  {
    name: "snapshot",
    description:
      "Save a sandbox as a snapshot that others can start from, memory and running programs included. The sandbox goes on running, and is started first if it is not",
    args: {
      name: NAME,
      snapshotName:
        'z.string().regex(/^[A-Za-z0-9_-]{1,128}$/).describe("Name for the snapshot, unique in the project.")',
      waitSeconds: WAIT,
    },
    call: "snapshotSandbox(context, args)",
  },
  {
    name: "fork",
    description:
      "Start a copy of a persistent sandbox, with its files, programs, timeouts, labels and network rules. The copy of a paused or stopped one is paused or stopped too",
    args: {
      name: NAME,
      newName: 'z.string().describe("Name for the new sandbox.")',
      memory:
        'z.boolean().default(true).describe("Also copy the memory and running programs. false copies only the files.")',
      waitSeconds: WAIT,
    },
    call: "forkSandbox(context, args)",
  },
];

const SNAPSHOT_NAME =
  'z.string().describe("Snapshot name or ID; defaults to the name global argument.").optional()';

const SNAPSHOT_METHODS: Method[] = [
  {
    name: "get",
    description: "Read a snapshot and store it",
    args: { name: SNAPSHOT_NAME },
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
        'z.string().describe("Only snapshots of this sandbox, by name or Daytona ID.").optional()',
    },
    call: "listAndStoreSnapshots(context, args)",
  },
  {
    name: "delete",
    description:
      "Delete a snapshot. Daytona refuses while there are sandboxes that were made from it",
    kind: "action",
    args: { name: SNAPSHOT_NAME },
    call: "deleteSnapshot(context, args)",
  },
];

export const MODEL_NAMES = ["sandbox", "snapshot"] as const;
export type ModelName = typeof MODEL_NAMES[number];

export const methods = (schema: DaytonaSchema, model: ModelName): Method[] =>
  model === "sandbox" ? sandboxMethods(schema) : SNAPSHOT_METHODS;

// --- Model files ---

const API_KEY =
  'z.string().meta({ sensitive: true }).describe("Daytona API key. Defaults to the DAYTONA_API_KEY environment variable. Wire with a vault.get(...) expression.").optional()';

export const globalArgs = (
  schema: DaytonaSchema,
  model: ModelName,
): Record<string, string> =>
  model === "snapshot"
    ? {
      apiKey: API_KEY,
      name:
        'z.string().describe("Name of the snapshot that sync, and by default get and delete, act on.").optional()',
    }
    : {
      apiKey: API_KEY,
      name:
        'z.string().regex(/^[A-Za-z0-9_-]{1,128}$/).describe("Name of the sandbox, unique in the project. Needed by create.").optional()',
      snapshot:
        'z.string().min(1).describe("Name or ID of a snapshot to start from. The image, size, variables and network rules then come from the snapshot and cannot be set.").optional()',
      ...Object.fromEntries(
        settings(schema).map(({ name, zod }) => [name, zod]),
      ),
    };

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

function resources(schema: DaytonaSchema, model: ModelName): string {
  const snapshot = storedFields(
    schema,
    answer(schema, "GET /snapshots/{id}", "200"),
  );
  if (model === "snapshot") {
    return resource(
      "state",
      "A snapshot",
      `z.looseObject({ ${snapshot}, ${GONE_FIELDS} })`,
    );
  }
  const port = storedFields(
    schema,
    answer(schema, "PUT /sandboxes/{sandbox_id}/ports/{port}", "200"),
  );
  return [
    resource(
      "state",
      "A sandbox",
      `z.looseObject({ ${
        storedFields(
          schema,
          answer(schema, "GET /sandboxes/{sandbox_id}", "200"),
        )
      }, ${GONE_FIELDS} })`,
    ),
    resource(
      "exec",
      "The last command run in the sandbox",
      `z.looseObject({
        sandbox: z.string(),
        sandboxId: z.string(),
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
      "port",
      "A port with a web address",
      `z.looseObject({ ${port}, sandbox: z.string(), sandboxId: z.string(), deletedAt: z.string().nullish() })`,
    ),
    resource(
      "snapshot",
      "The last snapshot taken of the sandbox",
      `z.looseObject({ ${snapshot}, sandbox: z.string() })`,
    ),
  ].join("\n");
}

const INTRO: Record<ModelName, string> = {
  sandbox: `/**
 * Swamp extension model for Daytona sandboxes.
 *
 * An isolated Linux virtual machine. Every method that takes \`name\` can act
 * on any sandbox of the project; without it they act on the one in the global
 * arguments.
 *
 * When its timeout is up, or after \`pause\`, a persistent sandbox is saved.
 * \`exec\`, \`upload\`, \`download\` and \`snapshot\` start it when they need it.
 *
 * @module
 */`,
  snapshot: `/**
 * Swamp extension model for snapshots of Daytona sandboxes.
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
  closePort,
  createSandbox,
  deleteSandbox,
  exposePort,
  forkSandbox,
  getSandbox,
  listAndStoreSandboxes,
  restSandbox,
  setLabels,
  setLifecycle,
  snapshotSandbox,
  startSandbox,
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

export function generateDaytonaModel(input: {
  schema: DaytonaSchema;
  model: ModelName;
  version: string;
  upgradesBlock?: string;
}): string {
  const { schema, model, version, upgradesBlock } = input;
  const list = (name: string, fields: string[]) =>
    `const ${name} = [${fields.map(str).join(", ")}];`;
  const tables = model === "sandbox"
    ? `/** Global arguments and inputs that are sent to Daytona. */\n${
      [
        list("CREATE_SETTINGS", settings(schema).map(({ name }) => name)),
        list("SNAPSHOT_SETTINGS", restoreSettings(schema)),
        list("LIFECYCLE_SETTINGS", Object.keys(body(schema, LIFECYCLE))),
      ].join("\n")
    }\n\n`
    : "";
  const table = methods(schema, model).map((method) => {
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
// Do not edit manually. Re-generate with: deno task generate:daytona

// deno-lint-ignore-file no-explicit-any

${INTRO[model]}

import { z } from "npm:zod@4.6.7";
${IMPORTS[model]}

const GlobalArgsSchema = ${object(globalArgs(schema, model))};

const RESOURCES = {
${resources(schema, model)}
} as const;

${tables}/** Swamp extension model for Daytona ${model}. Registered at \`${EXTENSION_NAME}/${model}\`. */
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
export function generateDaytonaLibFile(name: string): string {
  const source = Deno.readTextFileSync(
    new URL(`./runtime/${name}`, import.meta.url),
  )
    // The generated banner below replaces the source file's own header.
    .replace(/^(\/\/.*\n)+\n/, "");
  return `${generateCopyrightHeader()}

// Auto-generated shared helper for Daytona extension models.
// Do not edit manually. Re-generate with: deno task generate:daytona

${source}`;
}
