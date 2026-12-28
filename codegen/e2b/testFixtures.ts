// A small document in the shape of E2B's OpenAPI spec, for tests: every
// operation the runtime uses, with a few fields each. Not E2B's own text.

import {
  type E2bSchema,
  OPERATIONS,
  type Schema,
  SKIPPED,
} from "./generator.ts";

const text = (description?: string): Schema => ({
  type: "string",
  description,
});
const number: Schema = { type: "integer" };
const flag: Schema = { type: "boolean" };
const list: Schema = { type: "array", items: { type: "string" } };
const map: Schema = {
  type: "object",
  additionalProperties: { type: "string" },
};
const object = (properties: Record<string, Schema>): Schema => ({
  type: "object",
  properties,
});
const ref = (name: string): Schema => ({
  $ref: `#/components/schemas/${name}`,
});

const schemas: Record<string, Schema> = {
  // A map that does not say that it is one.
  EnvVars: { additionalProperties: { type: "string" } },
  Proxy: {
    ...object({ address: text(), username: text(), password: text("Secret") }),
    nullable: true,
    required: ["address"],
  },
  Rule: object({ transform: object({ headers: map }) }),
  Rules: {
    type: "object",
    additionalProperties: { type: "array", items: ref("Rule") },
  },
  Network: object({
    allowPublicTraffic: flag,
    allowOut: list,
    denyOut: list,
    egressProxy: { allOf: [ref("Proxy")] },
    rules: ref("Rules"),
  }),
  NetworkUpdate: object({
    allowOut: list,
    denyOut: list,
    egressProxy: { allOf: [ref("Proxy")] },
    rules: ref("Rules"),
    allow_internet_access: flag,
  }),
  CpuCount: { type: "integer", minimum: 1, description: "Cores" },
  New: {
    ...object({
      templateID: text("Template"),
      timeout: { type: "integer", minimum: 1, default: 15 } as Schema,
      cpuCount: { allOf: [ref("CpuCount")], description: "How many\n  cores" },
      autoPause: flag,
      pausedRetentionSeconds: {
        type: "integer",
        minimum: 3600,
        nullable: true,
      },
      allow_internet_access: flag,
      network: ref("Network"),
      metadata: map,
      envVars: ref("EnvVars"),
      mcp: { type: "object", additionalProperties: {} },
      volumeMounts: { type: "array", items: ref("Mount") },
      secure: { type: "boolean", deprecated: true },
    }),
    required: ["templateID"],
  },
  Sandbox: object({
    sandboxID: text(),
    envdAccessToken: text(),
    state: text(),
    endAt: text(),
    cpuCount: ref("CpuCount"),
    metadata: map,
    network: ref("Network"),
    pausedRetentionSeconds: { type: "integer", nullable: true },
  }),
  Volume: object({ volumeID: text(), name: text() }),
  Mount: { ...object({ name: text(), path: text() }), required: ["name"] },
  Snapshot: object({ snapshotID: text(), names: list }),
  Secret: object({
    secretID: text(),
    name: text(),
    currentVersion: number,
    metadata: map,
    randomizedPlaceholder: flag,
    placeholder: text(),
  }),
  NewSecret: object({
    name: text(),
    value: { type: "string", format: "password", description: "A marker" },
    metadata: map,
    randomizedPlaceholder: flag,
  }),
  TemplateRequest: object({
    name: text(),
    tags: list,
    cpuCount: ref("CpuCount"),
    alias: { type: "string", deprecated: true },
  }),
  Registry: {
    oneOf: [
      object({
        type: { type: "string", enum: ["registry"] },
        username: text(),
        password: { type: "string", format: "password" },
      }),
      object({
        type: { type: "string", enum: ["gcp"] },
        serviceAccountJson: { type: "string", format: "password" },
      }),
    ],
  },
  TemplateStart: object({
    fromImage: text(),
    fromTemplate: text(),
    fromImageRegistry: ref("Registry"),
    startCmd: text(),
    readyCmd: text(),
    steps: list,
    force: flag,
  }),
  Template: object({
    templateID: text(),
    names: list,
    public: flag,
    buildStatus: text(),
    createdBy: object({ email: text() }),
  }),
  Tag: object({ tag: text(), buildID: text() }),
};

const BODIES: Record<string, Schema> = {
  "POST /v2/sandboxes": ref("New"),
  "PUT /sandboxes/{sandboxID}/network": ref("NetworkUpdate"),
  "POST /volumes": object({ name: text() }),
  "POST /secrets": ref("NewSecret"),
  "POST /v3/templates": ref("TemplateRequest"),
  "POST /v2/templates/{templateID}/builds/{buildID}": ref("TemplateStart"),
};
const ANSWERS: Record<string, Schema> = {
  "GET /sandboxes/{sandboxID}": ref("Sandbox"),
  "GET /snapshots": { type: "array", items: ref("Snapshot") },
  "GET /volumes": { type: "array", items: ref("Volume") },
  "GET /secrets/{secretID}": ref("Secret"),
  "GET /v2/templates/{templateID}": ref("Template"),
  "GET /templates/{templateID}/tags": { type: "array", items: ref("Tag") },
};

export const FIXTURE_SCHEMA: E2bSchema = {
  revision: "0123456789abcdef0123456789abcdef01234567",
  api: { paths: {}, components: { schemas } },
  envd: { paths: { "/files": { get: {}, post: {} } } },
  volumes: {
    paths: {
      "/volumecontent/{volumeID}/path": { get: {}, patch: {}, delete: {} },
      "/volumecontent/{volumeID}/dir": { get: {}, post: {} },
      "/volumecontent/{volumeID}/file": { get: {}, put: {} },
    },
  },
  process: `service Process {
    rpc Connect(ConnectRequest) returns (stream ConnectResponse);
    rpc Start(StartRequest) returns (stream StartResponse);
  }
  message StartRequest { optional string tag = 3; }
  message EndEvent { sint32 exit_code = 1; }`,
};
for (const operation of [...OPERATIONS, ...Object.keys(SKIPPED)]) {
  const [method, path] = operation.split(" ");
  const json = (schema: Schema = object({ any: number })) => ({
    content: { "application/json": { schema } },
  });
  (FIXTURE_SCHEMA.api.paths![path] ??= {})[method.toLowerCase()] = {
    requestBody: json(BODIES[operation]),
    responses: { "200": json(ANSWERS[operation]) },
  };
}
