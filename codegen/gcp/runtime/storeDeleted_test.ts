import { assertEquals } from "@std/assert";
import { type DeletedResource, storeDeleted } from "./storeDeleted.ts";

type Stored = Record<string, Record<string, unknown> & { gone?: boolean }>;

interface Options {
  identifier?: string;
  existed?: boolean;
  suffix?: string;
  queryData?: null | (() => Promise<unknown[]>);
}

/** The names marked as deleted, or "all" when swamp is left to mark them. */
async function markedBy(
  stored: Stored,
  resource: Omit<DeletedResource, "instanceName">,
  options: Options = {},
): Promise<string[] | "all"> {
  const { parameterOrder } = resource.config;
  const identifier = options.identifier ??
    resource.params[parameterOrder[parameterOrder.length - 1]];
  const names: string[] = [];
  let unmarked = false;
  await storeDeleted(
    {
      modelId: "m",
      dataOutputOverrides: options.suffix
        ? [{ specName: "state", resolvedVarySuffix: options.suffix }]
        : undefined,
      queryData: options.queryData === null
        ? undefined
        : options.queryData ?? (() =>
          Promise.resolve(
            Object.entries(stored).map(([name, { gone, ...attributes }]) => ({
              name,
              specName: "state",
              lifecycle: gone ? "deleted" : "active",
              attributes,
            })),
          )),
      writeResource: (_spec, name, _data, opts) => {
        if (opts?.lifecycle === "deleted") names.push(name);
        else unmarked = true;
        return Promise.resolve({ name });
      },
    },
    { ...resource, instanceName: "web" },
    { identifier, existed: options.existed ?? true, status: "deleted" },
  );
  return unmarked ? "all" : names;
}

/** A resource addressed by its full name, as most APIs do. */
const named = (name: string) => ({
  config: { path: "v1/{+name}", parameterOrder: ["name"] },
  params: { project: "proj", name },
  idPaths: { name: ["name"] },
});
const SECRET = named("projects/proj/secrets/web");

const instance = (id: string) => ({
  config: {
    path: "projects/{project}/zones/{zone}/instances/{instance}",
    parameterOrder: ["project", "zone", "instance"],
  },
  params: { project: "proj", zone: "a", instance: id },
  idPaths: { instance: ["name"], zone: ["zone"] },
});
const COMPUTE = "https://www.googleapis.com/compute/v1/projects/proj";
const vm = (name: string, zone: string, id: string) => ({
  name,
  id,
  zone: `${COMPUTE}/zones/${zone}`,
  selfLink: `${COMPUTE}/zones/${zone}/instances/${name}`,
});

Deno.test("storeDeleted matches full names, with a project's number or ID", async () => {
  const stored = {
    web: { name: "projects/123/secrets/web" },
    projects_proj_secrets_web: { name: "projects/proj/secrets/web" },
    projects_proj_secrets_db: { name: "projects/proj/secrets/db" },
    projects_other_secrets_web: { name: "projects/other/secrets/web" },
  };
  assertEquals(
    await markedBy(stored, SECRET, { identifier: "web" }),
    ["web", "projects_proj_secrets_web"],
  );
});

Deno.test("storeDeleted matches self links and tells zones apart", async () => {
  const stored = {
    web: vm("web", "a", "1"),
    old: vm("web", "b", "2"),
    db: vm("db", "a", "3"),
  };
  assertEquals(await markedBy(stored, instance("web")), ["web"]);
  assertEquals(await markedBy(stored, instance("3")), ["db"], "by number");
  assertEquals(
    await markedBy({ old: stored.old, db: stored.db }, instance("web")),
    ["web"],
    "the one deleted was never stored",
  );
});

Deno.test("storeDeleted takes a zonal self link for the location's resource", async () => {
  const cluster = (name: string) => ({
    name,
    selfLink:
      `https://container.googleapis.com/v1/projects/proj/zones/a/clusters/${name}`,
  });
  assertEquals(
    await markedBy(
      { web: cluster("web"), db: cluster("db") },
      named("projects/proj/locations/a/clusters/db"),
      { identifier: "db" },
    ),
    ["db"],
  );
});

Deno.test("storeDeleted compares the other parameters a record holds", async () => {
  const recordSet = {
    config: {
      path:
        "dns/v1/projects/{project}/managedZones/{managedZone}/rrsets/{name}/{type}",
      parameterOrder: ["project", "managedZone", "name", "type"],
    },
    params: { project: "proj", managedZone: "z", name: "a.com.", type: "A" },
    idPaths: { name: ["name"], type: ["type"] },
  };
  assertEquals(
    await markedBy({
      "a.com.": { name: "a.com.", type: "A" },
      "b.com.": { name: "b.com.", type: "A" },
      other: { name: "a.com.", type: "TXT" },
    }, recordSet),
    ["a.com."],
  );
});

Deno.test("storeDeleted reads identifiers from inside a record", async () => {
  const dataset = {
    config: {
      path: "projects/{+projectId}/datasets/{+datasetId}",
      parameterOrder: ["projectId", "datasetId"],
    },
    params: { projectId: "proj", datasetId: "logs" },
    idPaths: { datasetId: ["datasetReference", "datasetId"] },
  };
  const stored = (id: string) => ({
    id: `proj:${id}`,
    datasetReference: { datasetId: id },
  });
  assertEquals(
    await markedBy({ "0": stored("logs"), "1": stored("raw") }, dataset),
    ["0"],
  );
});

Deno.test("storeDeleted matches records that hold only the last part of the name", async () => {
  const developer = {
    ...named("organizations/o/developers/ann@a.com"),
    idPaths: { name: ["email"] },
  };
  assertEquals(
    await markedBy({
      ann: { email: "ann@a.com", developerId: "1" },
      bob: { email: "bob@a.com", developerId: "2" },
    }, developer),
    ["ann"],
  );
});

Deno.test("storeDeleted does not take the path of a request for its target", async () => {
  const volume = {
    config: {
      path: "books/v1/mylibrary/bookshelves/{shelf}/removeVolume",
      parameterOrder: ["shelf", "volumeId"],
    },
    params: { shelf: "7", volumeId: "v" },
    idPaths: { volumeId: ["id"] },
  };
  const shelf = (id: string) => ({
    id,
    selfLink:
      `https://www.googleapis.com/books/v1/mylibrary/bookshelves/${id}/removeVolume`,
  });
  assertEquals(await markedBy({ a: shelf("7"), b: shelf("8") }, volume), [
    "web",
  ]);
});

Deno.test("storeDeleted leaves it to swamp when a record might be the resource", async () => {
  const user = {
    config: {
      path: "admin/directory/v1/users/{userKey}",
      parameterOrder: ["userKey"],
    },
    params: { userKey: "Ann@a.com" },
    idPaths: { userKey: ["id"] },
  };
  const ann = { id: "1", primaryEmail: "ann@a.com" };
  const bob = { id: "2", primaryEmail: "bob@a.com" };
  assertEquals(await markedBy({ ann, bob }, user), "all");
  assertEquals(await markedBy({ ann, bob }, user, { existed: false }), [
    "web",
  ]);
  assertEquals(
    await markedBy({ ann: { ...ann, gone: true }, bob }, user),
    ["web"],
  );
  assertEquals(await markedBy({ x: { state: "ACTIVE" } }, SECRET), "all");
  assertEquals(await markedBy({}, SECRET, { queryData: null }), "all");
  assertEquals(
    await markedBy({}, SECRET, {
      queryData: () => Promise.reject(new Error("x")),
    }),
    "all",
  );
});

Deno.test("storeDeleted does not take a malformed request's 404 for the resource", async () => {
  const full = "projects/proj/secrets/web";
  assertEquals(
    await markedBy(
      { web: { name: full } },
      named(`projects/proj/secrets/${full}`),
      { identifier: full, existed: false },
    ),
    ["projects_proj_secrets_web"],
  );
});

Deno.test("storeDeleted finds the state of an earlier delete", async () => {
  assertEquals(
    await markedBy({ gone: { identifier: "web", gone: true } }, SECRET, {
      identifier: "web",
      existed: false,
    }),
    ["gone"],
  );
});

Deno.test("storeDeleted never writes a resource without records over another", async () => {
  assertEquals(
    await markedBy({ web: { name: "projects/proj/secrets/db" } }, SECRET, {
      identifier: "x",
    }),
    ["x"],
  );
});

Deno.test("storeDeleted takes a workflow's vary suffix off the names", async () => {
  const web = { name: "projects/proj/secrets/web" };
  assertEquals(
    await markedBy({ "web-eu": web }, SECRET, { suffix: "eu" }),
    ["web"],
  );
  assertEquals(
    await markedBy({ "web-us": web }, SECRET, { suffix: "eu" }),
    "all",
  );
});
