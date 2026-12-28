// Small documents in the shape of Daytona's OpenAPI specs, for tests: every
// operation that is used or skipped, with a few fields. Not Daytona's own text.

import { COVERAGE, type DaytonaSchema, type Schema } from "./generator.ts";

const text = (description?: string): Schema => ({
  type: "string",
  description,
});
const number: Schema = { type: "integer" };
const flag: Schema = { type: "boolean" };
const maybe = (schema: Schema): Schema => ({
  oneOf: [{ type: "null" }, schema],
});
const list: Schema = { type: ["array", "null"], items: { type: "string" } };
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
  Action: { type: "string", enum: ["stop", "pause", "delete"] },
  Lifecycle: object({
    timeout_seconds: {
      type: ["integer", "null"],
      minimum: 1,
      description: "Seconds\n before the action",
    },
    on_timeout: maybe(ref("Action")),
  }),
  Network: object({
    allow_domains: list,
    block_all: { type: ["boolean", "null"] },
  }),
  SecretRef: {
    oneOf: [
      { type: "string" },
      { ...object({ name: text(), env: text() }), required: ["name"] },
    ],
  },
  New: object({
    name: { type: ["string", "null"] },
    idempotency_key: text(),
    wait_seconds: number,
    create_timeout_seconds: { type: ["integer", "null"] },
    cpu: { type: ["number", "null"], description: "Reserved\n  CPU" },
    env: { ...map, type: ["object", "null"] },
    image: text(),
    labels: map,
    lifecycle_policy: maybe(ref("Lifecycle")),
    network_policy: maybe(ref("Network")),
    persistent: flag,
    secrets: { type: "array", items: ref("SecretRef") },
    volumes: {
      type: "array",
      items: {
        ...object({ volume: text(), mount_path: text() }),
        required: ["volume", "mount_path"],
      },
    },
    user: text(),
    old: { type: "string", deprecated: true },
  }),
  Restore: object({
    name: text(),
    snapshot: text(),
    idempotency_key: text(),
    create_timeout_seconds: number,
    labels: map,
    lifecycle_policy: maybe(ref("Lifecycle")),
  }),
  Sandbox: object({
    id: text(),
    name: { type: ["string", "null"] },
    access_token: text(),
    status: { type: "string", enum: ["running", "paused"] },
    persistent: flag,
    labels: map,
    lifecycle_policy: ref("Lifecycle"),
    network_policy: maybe(ref("Network")),
  }),
  Snapshot: object({ id: text(), name: text(), status: text() }),
  Image: object({ id: text(), name: text(), status: text(), error: text() }),
  NewImage: object({
    context_upload_id: text(),
    cpu_arch: text(),
    dockerfile: text(),
    idle_expiry_seconds: number,
    name: text(),
    source: {
      oneOf: [{ type: "null" }, {
        oneOf: [
          {
            ...object({
              type: { type: "string", enum: ["registry"] },
              ref: text(),
            }),
            required: ["type", "ref"],
          },
          {
            ...object({
              type: { type: "string", enum: ["named"] },
              name: text(),
            }),
            required: ["type", "name"],
          },
        ],
      }],
    },
  }),
  Secret: object({
    name: text(),
    kind: text(),
    description: text(),
    allowed_domains: list,
  }),
  NewSecret: object({
    allowed_domains: list,
    aws: {
      ...object({
        access_key_id: text(),
        secret_access_key: text(),
        session_token: text(),
      }),
      required: ["access_key_id", "secret_access_key"],
    },
    description: text(),
    value: text(),
  }),
  Volume: object({ id: text(), name: text(), type: text(), status: text() }),
  NewVolume: object({
    name: text(),
    type: maybe({ type: "string", enum: ["disk", "bucket"] }),
    size_gib: number,
    bucket: maybe(object({
      name: text(),
      region: text(),
      credentials: maybe(
        object({ access_key_secret: text(), secret_key_secret: text() }),
      ),
    })),
  }),
  Registry: object({ host: text(), username: text(), kind: text() }),
  NewRegistry: object({
    username: text(),
    password: text(),
    kind: { type: "string", enum: ["basic", "ecr_role"] },
    description: text(),
  }),
  Attached: object({
    secrets: list,
    bindings: { type: "array", items: object({ name: text(), env: text() }) },
    status: text(),
    error: text(),
  }),
  Port: object({ port: number, public: flag, url: text() }),
};

const BODIES: Record<string, Schema> = {
  "POST /sandboxes": ref("New"),
  "POST /sandboxes/from-snapshot": ref("Restore"),
  "PATCH /sandboxes/{sandbox_id}/lifecycle-policy": ref("Lifecycle"),
  "POST /images": ref("NewImage"),
  "PUT /secrets/{name}": ref("NewSecret"),
  "POST /volumes": ref("NewVolume"),
  "PUT /registries/{host}": ref("NewRegistry"),
};
const ANSWERS: Record<string, Schema> = {
  "GET /sandboxes/{sandbox_id}": ref("Sandbox"),
  "GET /snapshots/{id}": ref("Snapshot"),
  "PUT /sandboxes/{sandbox_id}/ports/{port}": ref("Port"),
  "GET /sandboxes/{sandbox_id}/secrets": ref("Attached"),
  "GET /images/{id}": ref("Image"),
  "GET /secrets/{name}": ref("Secret"),
  "GET /volumes/{id}": ref("Volume"),
  "GET /registries/{host}": ref("Registry"),
};

export const FIXTURE_SCHEMA: DaytonaSchema = {
  revision: "0123456789abcdef0123456789abcdef01234567",
  api: { paths: {}, components: { schemas } },
  toolbox: { paths: {} },
};
for (const which of ["api", "toolbox"] as const) {
  const { used, skipped } = COVERAGE[which];
  for (const operation of [...used, ...Object.keys(skipped)]) {
    const [method, path] = operation.split(" ");
    const json = (schema: Schema = object({ any: number })) => ({
      content: { "application/json": { schema } },
    });
    (FIXTURE_SCHEMA[which].paths![path] ??= {})[method.toLowerCase()] = {
      requestBody: json(BODIES[operation]),
      responses: { "200": json(ANSWERS[operation]) },
    };
  }
}
