// Integration test: runs the lookup of models generated from spec-shaped
// fixtures against a mock Cloudflare API, for the lists that differ from the
// usual `result` array (swamp-club#6312).

import { assertEquals, assertRejects } from "@std/assert";
import { generateCloudflareExtensionModel } from "./extensionModelGenerator.ts";
import { generateCloudflareLibFile } from "./libGenerator.ts";
import { parseResources } from "./pipeline.ts";

type Spec = Parameters<typeof parseResources>[0];
type Json = Record<string, unknown>;

const string = { type: "string" };
const object = (properties: Json) => ({ type: "object", properties });
const list = (properties: Json) => ({
  type: "array",
  items: object(properties),
});
const json = (schema: Json) => ({
  content: { "application/json": { schema } },
});

/** A spec holding one resource: its create arguments and its list operation. */
function specFor(
  path: string,
  idParam: string,
  args: Json,
  body: Json,
  params: Json,
): Spec {
  return {
    paths: {
      [path]: {
        post: { requestBody: json(object(args)) },
        get: {
          parameters: Object.entries(params).map(([name, maximum]) => ({
            name,
            in: "query",
            schema: { type: "integer", maximum },
          })),
          responses: { "200": json(body) },
        },
      },
      [`${path}/{${idParam}}`]: {
        get: { responses: { "200": json(object({ result: object(args) })) } },
      },
    },
  } as unknown as Spec;
}

/** Generates the model of the spec's only resource and runs its lookup. */
async function runLookup(
  spec: Spec,
  globalArgs: Json,
  respond: (query: URLSearchParams) => unknown,
  args: { allowMissing?: boolean } = {},
): Promise<{ written: Record<string, Json>; requests: string[] }> {
  const dir = await Deno.makeTempDir();
  const requests: string[] = [];
  const server = Deno.serve({ port: 0, onListen: () => {} }, (req) => {
    const url = new URL(req.url);
    if (url.pathname.endsWith("/tokens/verify")) {
      return Response.json({ success: true, result: { status: "active" } });
    }
    requests.push(url.search);
    return Response.json(respond(url.searchParams));
  });
  const written: Record<string, Json> = {};
  try {
    const [resource] = parseResources(spec).resources;
    await Deno.mkdir(`${dir}/_lib`);
    await Deno.writeTextFile(
      `${dir}/_lib/cloudflare.ts`,
      generateCloudflareLibFile().replace(
        "https://api.cloudflare.com",
        `http://localhost:${server.addr.port}`,
      ),
    );
    await Deno.writeTextFile(
      `${dir}/model.ts`,
      generateCloudflareExtensionModel({
        resource,
        extensionName: "@swamp/cloudflare/test",
        version: "2026.01.01.1",
      }),
    );
    const { model } = await import(`file://${dir}/model.ts`);
    await model.methods.lookup.execute(args, {
      globalArgs: {
        account_id: "acc",
        zone_id: "zone",
        apiToken: "t",
        ...globalArgs,
      },
      writeResource: (spec: string, _name: string, data: Json) => {
        written[spec] = data;
        return Promise.resolve({});
      },
    });
    return { written, requests };
  } finally {
    await server.shutdown();
    await Deno.remove(dir, { recursive: true });
  }
}

// The generated model fetches through the runtime's connection pool, whose
// idle connections outlive each test: sanitizeResources: false.
const test = (name: string, fn: () => Promise<void>) =>
  Deno.test({ name, sanitizeResources: false, fn });

const r2 = specFor(
  "/accounts/{account_id}/r2/buckets",
  "bucket_name",
  { name: string, locationHint: string, storageClass: string },
  object({
    result: object({
      buckets: list({ name: string, location: string, storage_class: string }),
    }),
    result_info: object({ cursor: string }),
  }),
  { cursor: undefined, per_page: 1000 },
);
const bucket = {
  name: "swamp-datastore",
  location: "ENAM",
  storage_class: "Standard",
};
const otherBucket = { ...bucket, name: "other" };
const r2Pages = (q: URLSearchParams) => ({
  success: true,
  result: { buckets: [q.get("cursor") ? bucket : otherBucket] },
  result_info: q.get("cursor") ? {} : { cursor: "next" },
});

test("lookup: an R2 bucket is found in result.buckets, past the first page", async () => {
  const { written, requests } = await runLookup(
    r2,
    { name: "swamp-datastore", storageClass: "Standard" },
    r2Pages,
  );
  assertEquals(written.state, bucket);
  assertEquals(written.lookupResult, {
    found: true,
    filters: { name: "swamp-datastore", storageClass: "Standard" },
    id: "swamp-datastore",
  });
  assertEquals(requests, ["?per_page=100", "?per_page=100&cursor=next"]);
});

test("lookup: an R2 location hint never hides a bucket", async () => {
  const { written } = await runLookup(
    r2,
    { name: "swamp-datastore", locationHint: "weur" },
    r2Pages,
  );
  assertEquals(written.state, bucket);
  assertEquals(written.lookupResult.filters, { name: "swamp-datastore" });
});

test("lookup: a missing R2 bucket is a miss, an unreadable list is not", async () => {
  const args = { name: "nope", storageClass: "Standard" };
  await assertRejects(
    () => runLookup(r2, args, r2Pages),
    Error,
    'No buckets found matching filters: name="nope", storageClass="Standard"',
  );
  const { written } = await runLookup(r2, args, r2Pages, {
    allowMissing: true,
  });
  assertEquals(written, { lookupResult: { found: false, filters: args } });

  await assertRejects(
    () =>
      runLookup(r2, args, () => ({ success: true, result: {} }), {
        allowMissing: true,
      }),
    Error,
    "returned no list in result.buckets",
  );
});

test("lookup: a DNS record past the first 100 is found", async () => {
  const dns = specFor(
    "/zones/{zone_id}/dns_records",
    "dns_record_id",
    { name: string, type: string },
    object({
      result: list({ id: string, name: string, type: string }),
      result_info: object({
        cursor: string,
        total_pages: { type: "number" },
      }),
    }),
    { cursor: undefined, page: undefined, per_page: 5000000 },
  );
  const records = Array.from({ length: 150 }, (_, i) => ({
    id: `id${i}`,
    name: `host${i}.example.com`,
    type: "A",
  }));
  // Like the API, a cursor is only returned to a request that sends one.
  const { written, requests } = await runLookup(
    dns,
    { name: "host149.example.com" },
    (q) => {
      const page = Number(q.get("page") ?? 1);
      return {
        success: true,
        result: records.slice((page - 1) * 100, page * 100),
        result_info: { page, total_pages: 2 },
      };
    },
  );
  assertEquals(written.state.id, "id149");
  assertEquals(requests.length, 2);
});

const namespaces = specFor(
  "/accounts/{account_id}/workers/namespaces",
  "namespace",
  { name: string, tier: string },
  object({ result: list({ namespace_name: string }) }),
  {},
);
const namespaceList = () => ({
  success: true,
  result: [{ namespace_name: "staging" }, { namespace_name: "production" }],
});

test("lookup: arguments the list renames or leaves out", async () => {
  const { written } = await runLookup(
    namespaces,
    { name: "staging", tier: "gold" },
    namespaceList,
  );
  assertEquals(written.state, { namespace_name: "staging" });
  // Only what was compared is recorded.
  assertEquals(written.lookupResult.filters, { name: "staging" });

  await assertRejects(
    () =>
      runLookup(namespaces, { tier: "gold" }, namespaceList, {
        allowMissing: true,
      }),
    Error,
    "Cannot look up by tier",
  );
});
