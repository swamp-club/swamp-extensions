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
  Port: object({ port: number, public: flag, url: text() }),
};

const BODIES: Record<string, Schema> = {
  "POST /sandboxes": ref("New"),
  "POST /sandboxes/from-snapshot": ref("Restore"),
  "PATCH /sandboxes/{sandbox_id}/lifecycle-policy": ref("Lifecycle"),
};
const ANSWERS: Record<string, Schema> = {
  "GET /sandboxes/{sandbox_id}": ref("Sandbox"),
  "GET /snapshots/{id}": ref("Snapshot"),
  "PUT /sandboxes/{sandbox_id}/ports/{port}": ref("Port"),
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
