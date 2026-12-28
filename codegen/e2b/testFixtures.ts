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
  Snapshot: object({ snapshotID: text(), names: list }),
};

const BODIES: Record<string, Schema> = {
  "POST /v2/sandboxes": ref("New"),
  "PUT /sandboxes/{sandboxID}/network": ref("NetworkUpdate"),
};
const ANSWERS: Record<string, Schema> = {
  "GET /sandboxes/{sandboxID}": ref("Sandbox"),
  "GET /snapshots": { type: "array", items: ref("Snapshot") },
};

export const FIXTURE_SCHEMA: E2bSchema = {
  revision: "0123456789abcdef0123456789abcdef01234567",
  api: { paths: {}, components: { schemas } },
  envd: { paths: { "/files": { get: {}, post: {} } } },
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
