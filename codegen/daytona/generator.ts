// Generates the models of @swamp/daytona. The settings and the stored fields
// come from Daytona's OpenAPI document; the methods call the hand-written
// runtime. See codegen/designs/daytona.md.

import { generateCopyrightHeader } from "../shared/licenseGenerator.ts";

export const EXTENSION_NAME = "@swamp/daytona";

export const LIB_FILES = [
  "daytona.ts",
  "archive.ts",
  "command.ts",
  "files.ts",
  "image.ts",
  "records.ts",
  "registry.ts",
  "sandbox.ts",
  "secret.ts",
  "snapshot.ts",
  "volume.ts",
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
      "GET /sandboxes/{sandbox_id}/secrets",
      "PUT /sandboxes/{sandbox_id}/secrets",
      "POST /sandboxes/{sandbox_id}/images",
      "PUT /sandboxes/{sandbox_id}/ports/{port}",
      "DELETE /sandboxes/{sandbox_id}/ports/{port}",
      "GET /snapshots/search",
      "GET /snapshots/{id}",
      "DELETE /snapshots/{id}",
      "GET /images/search",
      "POST /images",
      "GET /images/{id}",
      "DELETE /images/{id}",
      "GET /secrets/search",
      "PUT /secrets/{name}",
      "PATCH /secrets/{name}",
      "GET /secrets/{name}",
      "DELETE /secrets/{name}",
      "GET /volumes/search",
      "POST /volumes",
      "GET /volumes/{id}",
      "DELETE /volumes/{id}",
      "GET /registries",
      "PUT /registries/{host}",
      "GET /registries/{host}",
      "DELETE /registries/{host}",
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
      "GET /sandboxes/{sandbox_id}/process-exit-action": LATER,
      "POST /sandboxes/{sandbox_id}/process-exit-action": LATER,
      "DELETE /sandboxes/{sandbox_id}/process-exit-action": LATER,
      "PATCH /images/{id}": "names an image that has none, and all here have",
      "GET /images/{id}/build-logs-url":
        "a failed image has the log, and the address needs a credential",
      "GET /images/{id}/builds": "the image has its last build",
      "POST /images/{id}/convert":
        "for images of the older platform; a sandbox does it when it starts",
      "POST /images/{id}/disk-sizes": OTHER_CLASS,
      "POST /build-contexts": "for builds with more than 64 MiB of files",
      "POST /build-contexts/{id}/complete": "for the one above",
    },
    areas: {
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
      "/volumes/": "a volume needs no help from inside a sandbox",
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

/** The operation that makes one, which says what settings there are. */
const CREATE = {
  sandbox: "POST /sandboxes",
  image: "POST /images",
  secret: "PUT /secrets/{name}",
  volume: "POST /volumes",
  registry: "PUT /registries/{host}",
} as const;
export type WithSettings = keyof typeof CREATE;

/** Settings that get a value here when Daytona's own would surprise. */
const DEFAULTS: Record<string, string> = {
  "sandbox.persistent": "true",
  "sandbox.create_timeout_seconds": "300",
};

/** Used in place of a description in the spec that is long or misleads. */
const OWN_TEXT: Record<string, Record<string, string>> = {
  sandbox: {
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
      "Secrets of your Daytona project to attach, each by its name, or with the variable to put it in. The sandbox sees only a placeholder. set_secrets changes them later.",
    volumes:
      "Volumes to mount, at most one mount each. A sandbox with a volume cannot be paused, forked or saved as a snapshot, and is stopped when its time is up. Cannot be changed later.",
  },
  image: {
    create_timeout_seconds:
      "Seconds that a build may wait for a free builder. Daytona's own limit without it.",
    dockerfile:
      "Content of a Dockerfile to build. With context it is the path of the Dockerfile in there instead, and Dockerfile if left out.",
    source:
      "An image to import instead of building one: { type: registry, ref: python:3.12-slim } from a registry, or { type: named, name: my-image } from your project.",
  },
  secret: {
    allowed_domains:
      'Hosts that the secret may be sent to, such as api.example.com or *.example.com. ["*"] allows every host. Needed by create.',
    aws:
      "An AWS key pair, in place of value. A sandbox signs its AWS requests with a stand-in key, and Daytona signs them again with this one.",
    description: "A note of your own. Not secret.",
    value:
      "The secret itself, at most 64 KiB. Wire with a vault.get(...) expression. Needed by create, unless aws is set.",
  },
  volume: {
    bucket:
      "A bucket of your own to use, on S3 or a service like it. Without it Daytona makes one.",
    size_gib: "Size in GiB, for the type disk only. 100 without it.",
    type:
      "bucket stores files as objects, and many sandboxes can mount it. disk is a file system, which Daytona has to enable for your organization. Daytona takes disk when this is left out.",
  },
  registry: {
    description: "A note of your own. Not secret.",
    kind:
      "How to log in: basic for most registries. For ecr_role the username is the ARN of a role, and there is no password.",
    password:
      "Password or token. Wire with a vault.get(...) expression. Needed by set, except for ecr_role.",
    username: "User name. Needed by set.",
  },
};

/** Sent by the runtime, or for something that is not covered. */
const LEFT_OUT = [
  "name",
  "idempotency_key",
  "wait_seconds",
  "desktop",
  "context_upload_id",
  "idle_expiry_seconds",
];

/** Never stored, and never shown by swamp. */
const SENSITIVE = [
  "secret.value",
  "secret.aws.access_key_id",
  "secret.aws.secret_access_key",
  "secret.aws.session_token",
  "registry.password",
];

/** The first sentences of a text, as many as fit; some of Daytona's go on. */
function shortened(text: string): string {
  if (text.length <= 450) return text;
  const end = text.slice(0, 450).lastIndexOf(". ");
  return end > 0 ? text.slice(0, end + 1) : `${text.slice(0, 447)}...`;
}

const described = (zod: string, text?: string) =>
  text ? `${zod}.describe(${str(shortened(flat(text)))})` : zod;

/** Settings that sound like a secret but hold the name of one. */
const SECRET_NAMES = [
  "credentials",
  "credentials_secret",
  "access_key_secret",
  "secret_key_secret",
];
const NOT_A_SECRET =
  "\n// swamp-quality-ignore credentials-sensitive-field: the name of a secret\n";

/** Zod for a value to send. Objects are strict, to catch misspelled keys. */
function inputZod(schema: DaytonaSchema, value: Schema, path = ""): string {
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
      }` + (s.pattern ? `.regex(new RegExp(${str(s.pattern)}))` : "") +
        (SENSITIVE.includes(path) ? ".meta({ sensitive: true })" : "");
    case "array":
      return `z.array(${inputZod(schema, s.items ?? {})})${
        limit("min", s.minItems)
      }${limit("max", s.maxItems)}`;
  }
  if (s.properties) {
    const fields = Object.entries(s.properties).map(([name, field]) =>
      `${SECRET_NAMES.includes(name) ? NOT_A_SECRET : ""}${key(name)}: ${
        described(
          inputZod(schema, field, `${path}.${name}`),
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

const RESTORE = "POST /sandboxes/from-snapshot";
const LIFECYCLE = "PATCH /sandboxes/{sandbox_id}/lifecycle-policy";

/** The settings of a model that the spec describes, in alphabetical order. */
export const settings = (
  schema: DaytonaSchema,
  model: WithSettings = "sandbox",
): Setting[] =>
  Object.entries(body(schema, CREATE[model]))
    .filter(([name]) => !LEFT_OUT.includes(name))
    .map(([name, field]) => {
      const path = `${model}.${name}`;
      const text = OWN_TEXT[model][name] ??
        flat(resolve(schema, field).description ?? `The ${model}'s ${name}.`)
          .replace(/([^.])$/, "$1.");
      // env is not marked as sensitive: swamp would refuse plain values in it.
      const zod = inputZod(schema, field, path);
      return {
        name,
        text,
        zod: described(zod, text) +
          (DEFAULTS[path] ? `.default(${DEFAULTS[path]})` : ".optional()"),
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
    name: "set_secrets",
    description:
      "Replace the secrets that are attached to a sandbox. Programs started from then on have them",
    args: {
      name: NAME,
      secrets: `${
        inputZod(schema, body(schema, CREATE.sandbox).secrets)
      }.describe("All secrets to attach, by name or as { name, env }; defaults to the secrets global argument. [] removes all.")`,
      waitSeconds:
        'z.number().min(0).max(3600).default(60).describe("How long, in seconds, to wait for a running sandbox to take the change.")',
    },
    call: "setSecrets(context, args)",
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
    name: "capture_image",
    description:
      "Save the files of a sandbox as an image that others can start from, without its memory and programs. The sandbox goes on running, and is started first if it is not. Avoid it on a sandbox with a volume",
    args: {
      name: NAME,
      imageName:
        'z.string().regex(/^[A-Za-z0-9_-][A-Za-z0-9._-]{0,127}$/).describe("Name for the image, unique in the project.")',
      waitSeconds:
        'z.number().min(0).max(3600).default(600).describe("How long, in seconds, to wait for the image to be ready. This can take a minute.")',
    },
    call: "captureImage(context, args)",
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

/** The methods that differ only in what they are about. */
function commonMethods(
  what: string,
  own: { listed: string; deleted: string; deleteArgs?: Record<string, string> },
  arg = "name",
): Method[] {
  const Title = what[0].toUpperCase() + what.slice(1);
  const plural = what.replace(/y$/, "ie") + "s";
  const plurals = plural[0].toUpperCase() + plural.slice(1);
  const id = what === "image" || what === "volume" ? " or Daytona ID" : "";
  const which =
    `z.string().describe("${Title} ${arg}${id}; defaults to the ${arg} global argument.").optional()`;
  return [
    {
      name: "get",
      description: `Read a ${what} and store what is known of it`,
      args: { [arg]: which },
      call: `get${Title}(context, args)`,
    },
    {
      name: "sync",
      description:
        `Refresh the stored ${what}, recording it as not_found when it is gone`,
      args: {},
      call: `sync${Title}(context)`,
    },
    {
      name: "list",
      description: own.listed,
      args: {},
      call: `listAndStore${plurals}(context)`,
    },
    {
      name: "delete",
      description: own.deleted,
      kind: "action",
      args: { [arg]: which, ...own.deleteArgs },
      call: `delete${Title}(context, args)`,
    },
  ];
}

const LET_GO =
  'z.number().min(0).max(3600).default(30).describe("How long, in seconds, to wait for sandboxes that were deleted to let go of it.")';

const IMAGE_METHODS: Method[] = [
  {
    name: "create",
    description:
      "Import the image, or build it from a Dockerfile, and wait until it is ready. The same definition again changes nothing, or tries again if it had failed",
    args: {
      waitSeconds:
        'z.number().min(0).max(86400).default(1800).describe("How long, in seconds, to wait for the image to be ready. Daytona goes on after that.")',
    },
    call: "createImage(context, args, SETTINGS)",
  },
  ...commonMethods("image", {
    listed: "Store every named image of the project, without Daytona's own",
    deleted:
      "Delete an image. Daytona refuses while there are sandboxes that were made from it",
  }),
];

const SECRET_METHODS: Method[] = [
  {
    name: "create",
    description: "Store the secret in Daytona. Refuses a name that is taken",
    args: {},
    call: "createSecret(context, SETTINGS)",
  },
  {
    name: "update",
    description:
      "Change the secret to what the global arguments set, and leave the rest. Hosts can only be added together with the value",
    args: {},
    call: "updateSecret(context, SETTINGS)",
  },
  ...commonMethods("secret", {
    listed: "Store every secret of the project, without the values",
    deleted: "Delete a secret. Daytona refuses while a sandbox has it",
    deleteArgs: { waitSeconds: LET_GO },
  }),
];

const VOLUME_METHODS: Method[] = [
  {
    name: "create",
    description: "Create the volume. Refuses a name that is already taken",
    args: {},
    call: "createVolume(context, SETTINGS)",
  },
  ...commonMethods("volume", {
    listed: "Store every volume of the project",
    deleted:
      "Delete a volume, with its files if Daytona made the bucket. Daytona refuses while a sandbox has it",
    deleteArgs: { waitSeconds: LET_GO },
  }),
];

const REGISTRY_METHODS: Method[] = [
  {
    name: "set",
    description:
      "Store the login for the registry, in place of one that is there",
    args: {},
    call: "setRegistry(context, SETTINGS)",
  },
  ...commonMethods("registry", {
    listed: "Store every registry of the project, without the passwords",
    deleted: "Delete the login for a registry. Images that exist stay",
  }, "host"),
];

export const MODEL_NAMES = [
  "sandbox",
  "snapshot",
  "image",
  "secret",
  "volume",
  "registry",
] as const;
export type ModelName = typeof MODEL_NAMES[number];

const METHODS_OF = {
  snapshot: SNAPSHOT_METHODS,
  image: IMAGE_METHODS,
  secret: SECRET_METHODS,
  volume: VOLUME_METHODS,
  registry: REGISTRY_METHODS,
};

export const methods = (schema: DaytonaSchema, model: ModelName): Method[] =>
  model === "sandbox" ? sandboxMethods(schema) : METHODS_OF[model];

// --- Model files ---

const API_KEY =
  'z.string().meta({ sensitive: true }).describe("Daytona API key. Defaults to the DAYTONA_API_KEY environment variable. Wire with a vault.get(...) expression.").optional()';

const NAME_ARG: Record<ModelName, Record<string, string>> = {
  sandbox: {
    name:
      'z.string().regex(/^[A-Za-z0-9_-]{1,128}$/).describe("Name of the sandbox, unique in the project. Needed by create.").optional()',
    snapshot:
      'z.string().min(1).describe("Name or ID of a snapshot to start from. The image, size, variables and network rules then come from the snapshot and cannot be set.").optional()',
  },
  snapshot: {
    name:
      'z.string().describe("Name of the snapshot that sync, and by default get and delete, act on.").optional()',
  },
  image: {
    name:
      'z.string().regex(/^[A-Za-z0-9_-][A-Za-z0-9._-]{0,127}$/).describe("Name of the image, unique in the project, without a tag. Needed by create.").optional()',
    context:
      'z.string().min(1).describe("Local directory with the files that the Dockerfile copies, at most 64 MiB. A .dockerignore in it works, but its files are sent.").optional()',
    exclude:
      'z.array(z.string().min(1)).describe("Files and directories of context not to send, such as node_modules or *.log. One with a slash is a path from the top of context.").optional()',
  },
  secret: {
    name:
      'z.string().regex(/^[A-Za-z_][A-Za-z0-9_-]{0,127}$/).describe("Name of the secret, unique in the project, and its variable in a sandbox unless that sets another. Needed by create and update.").optional()',
  },
  volume: {
    name:
      'z.string().regex(/^[A-Za-z0-9_-]{1,128}$/).describe("Name of the volume, unique in the project. Needed by create.").optional()',
  },
  registry: {
    host:
      'z.string().describe("Host of the registry, such as ghcr.io. Needed by set.").optional()',
  },
};

export const globalArgs = (
  schema: DaytonaSchema,
  model: ModelName,
): Record<string, string> => ({
  apiKey: API_KEY,
  ...NAME_ARG[model],
  ...(model === "snapshot" ? {} : Object.fromEntries(
    settings(schema, model).map(({ name, zod }) => [name, zod]),
  )),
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

/** The operation that reads one, and what one is called. */
const READ: Record<Exclude<ModelName, "sandbox">, [string, string]> = {
  snapshot: ["GET /snapshots/{id}", "A snapshot"],
  image: ["GET /images/{id}", "An image. A failed one has its log in error"],
  secret: ["GET /secrets/{name}", "A secret, without its value"],
  volume: ["GET /volumes/{id}", "A volume"],
  registry: ["GET /registries/{host}", "A registry, without its password"],
};

function resources(schema: DaytonaSchema, model: ModelName): string {
  const fields = (name: string) =>
    storedFields(schema, answer(schema, name, "200"));
  if (model !== "sandbox") {
    const [name, description] = READ[model];
    return resource(
      "state",
      description,
      `z.looseObject({ ${fields(name)}, ${GONE_FIELDS}${
        // Neither has a status in Daytona, but one that is gone has it here.
        model === "secret" || model === "registry"
          ? ", status: z.string().nullish()"
          : ""} })`,
    );
  }
  const port = fields("PUT /sandboxes/{sandbox_id}/ports/{port}");
  return [
    resource(
      "state",
      "A sandbox",
      `z.looseObject({ ${
        fields("GET /sandboxes/{sandbox_id}")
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
      `z.looseObject({ ${
        fields("GET /snapshots/{id}")
      }, sandbox: z.string() })`,
    ),
    resource(
      "image",
      "The last image made of the sandbox",
      `z.looseObject({ ${fields("GET /images/{id}")}, sandbox: z.string() })`,
    ),
    resource(
      "secrets",
      "The secrets attached to the sandbox by set_secrets, without the values",
      `z.looseObject({ ${
        fields("GET /sandboxes/{sandbox_id}/secrets")
      }, sandbox: z.string(), sandboxId: z.string() })`,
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
  image: `/**
 * Swamp extension model for images that Daytona sandboxes start from.
 *
 * An image comes from a registry, or is built from a Dockerfile. The
 * \`capture_image\` method of the sandbox model makes one of a sandbox.
 *
 * @module
 */`,
  secret: `/**
 * Swamp extension model for the secrets of a Daytona project.
 *
 * A sandbox sees a placeholder. Daytona puts the value in its place when a
 * request leaves for one of the allowed hosts.
 *
 * @module
 */`,
  volume: `/**
 * Swamp extension model for Daytona volumes, which outlive the sandboxes that
 * mount them.
 *
 * @module
 */`,
  registry: `/**
 * Swamp extension model for the logins that Daytona uses to pull images from
 * private registries.
 *
 * @module
 */`,
};

const IMPORTS: Record<ModelName, string> = {
  sandbox: `import { execInSandbox } from "./_lib/command.ts";
import { downloadFile, uploadFile } from "./_lib/files.ts";
import {
  captureImage,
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
  setSecrets,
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
  image: `import {
  createImage,
  deleteImage,
  getImage,
  listAndStoreImages,
  syncImage,
} from "./_lib/image.ts";`,
  secret: `import {
  createSecret,
  deleteSecret,
  getSecret,
  listAndStoreSecrets,
  syncSecret,
  updateSecret,
} from "./_lib/secret.ts";`,
  volume: `import {
  createVolume,
  deleteVolume,
  getVolume,
  listAndStoreVolumes,
  syncVolume,
} from "./_lib/volume.ts";`,
  registry: `import {
  deleteRegistry,
  getRegistry,
  listAndStoreRegistries,
  setRegistry,
  syncRegistry,
} from "./_lib/registry.ts";`,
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
  const lists = model === "sandbox"
    ? [
      list("CREATE_SETTINGS", settings(schema).map(({ name }) => name)),
      list("SNAPSHOT_SETTINGS", restoreSettings(schema)),
      list("LIFECYCLE_SETTINGS", Object.keys(body(schema, LIFECYCLE))),
    ]
    : model === "snapshot"
    ? []
    : [list("SETTINGS", settings(schema, model).map(({ name }) => name))];
  const tables = lists.length
    ? `/** What is sent to Daytona. */\n${lists.join("\n")}\n\n`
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
