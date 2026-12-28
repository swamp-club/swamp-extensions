// A small document in the shape of Vercel's OpenAPI spec, for tests: every
// operation the runtime uses, with a few fields each. Not Vercel's own text.

import { OPERATIONS, type Schema, type Spec } from "./generator.ts";

const text = (description?: string): Schema => ({
  type: "string",
  description,
});
const number: Schema = { type: "number" };
const object = (properties: Record<string, Schema>): Schema => ({
  type: "object",
  properties,
});

const changeable: Record<string, Schema> = {
  env: { type: "object", additionalProperties: { type: "string" } },
  keepLastSnapshots: { oneOf: [{ type: "string" }, { type: "object" }] },
  networkPolicy: { oneOf: [{ type: "object", description: "Rules" }] },
  ports: { type: "array", maxItems: 15, items: { type: "integer" } },
  tags: { type: "object", additionalProperties: { type: "string" } },
  timeout: {
    type: "integer",
    minimum: 1000,
    description: "How long\n  it runs",
  },
};
const fixed: Record<string, Schema> = {
  image: { type: "string", maxLength: 255 },
  persistent: { type: "boolean" },
  source: { oneOf: [{ type: "object" }] },
};
const name = text("Name");
const session = object({ id: text(), status: text(), timeout: number });
const sandbox = object({ name, status: text(), networkId: text() });
const snapshot = object({ id: text(), status: text(), sizeBytes: number });

const BODIES: Record<string, Record<string, Schema>> = {
  "POST /v4/sandboxes": { ...changeable, ...fixed, name, projectId: text() },
  "POST /v3/sandboxes/{name}/fork": { ...changeable, name },
  "PATCH /v2/sandboxes/{name}": {
    ...changeable,
    runtime: text(),
    currentSnapshotId: text(),
  },
};
const ANSWERS: Record<string, Record<string, Schema>> = {
  "GET /v2/sandboxes/{name}": {
    sandbox,
    session,
    routes: { type: "array", items: object({ port: number, url: text() }) },
  },
  "GET /v2/sandboxes/snapshots/{snapshotId}": { snapshot },
};

export const FIXTURE_SPEC: Spec = { paths: {} };
for (const operation of OPERATIONS) {
  const [method, path] = operation.split(" ");
  const json = (properties?: Record<string, Schema>) => ({
    content: { "application/json": { schema: object(properties ?? {}) } },
  });
  (FIXTURE_SPEC.paths![path] ??= {})[method.toLowerCase()] = {
    requestBody: json(BODIES[operation]),
    responses: { "200": json(ANSWERS[operation]) },
  };
}
