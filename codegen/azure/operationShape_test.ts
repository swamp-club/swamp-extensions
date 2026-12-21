import { assert, assertEquals } from "@std/assert";
import { describeOperation } from "./operationShape.ts";
import { ZodEmitter } from "./zodEmitter.ts";

Deno.test("describeOperation names the path parameters that may span segments", () => {
  const path =
    "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{parentResourcePath}/{resourceType}/{resourceName}/providers/Microsoft.Authorization/roleAssignments";
  const { desc, fields } = describeOperation(
    {
      em: new ZodEmitter({}),
      globalNames: new Set(["accessToken", "endpoint", "subscriptionId"]),
      pathParams: { subscriptionId: "subscriptionId" },
      instanceByType: new Map(),
      opVersions: () => ["2022-04-01"],
    },
    {
      name: "listForResource",
      group: "RoleAssignments",
      kind: "action",
      verb: "GET",
      path,
      lro: false,
      query: [],
      versions: ["2022-04-01"],
    },
    false,
  );
  assertEquals(desc.spanArgs, ["parentResourcePath", "resourceType"]);
  const parent = fields.find((f) => f.arg === "parentResourcePath")!;
  assert(parent.field.includes("may contain / (servers/myserver) or be empty"));
  assert(
    fields.find((f) => f.arg === "resourceType")!.field.includes(
      "may contain / (servers/databases).",
    ),
  );
  // An ordinary parameter is described as before.
  assert(
    fields.find((f) => f.arg === "resourceName")!.field.includes(
      "Path parameter resourceName.",
    ),
  );
});
