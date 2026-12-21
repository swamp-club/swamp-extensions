import { assertEquals } from "@std/assert";
import { classifyProviderPath, type ProviderScope } from "./providerOps.ts";

const SUB = "/subscriptions/{subscriptionId}";
const RG = `${SUB}/resourceGroups/{resourceGroupName}`;

Deno.test("provider operations: each scope, with the type it names", () => {
  const cases: [string, ProviderScope, string][] = [
    [
      `${SUB}/providers/Microsoft.Storage/checkNameAvailability`,
      "subscription",
      "checkNameAvailability",
    ],
    [
      `${SUB}/providers/Microsoft.Compute/locations/{location}/usages`,
      "subscription",
      "locations/usages",
    ],
    [
      `${SUB}/providers/Microsoft.DBforPostgreSQL/locations/{locationName}/capabilities`,
      "subscription",
      "locations/capabilities",
    ],
    [
      `${SUB}/providers/Microsoft.Commerce/rateCard`,
      "subscription",
      "rateCard",
    ],
    ["/providers/Microsoft.ResourceGraph/resources", "tenant", "resources"],
    [
      `${RG}/providers/Microsoft.Advisor/configurations`,
      "resourceGroup",
      "configurations",
    ],
    ["/{resourceUri}/providers/Microsoft.Insights/metrics", "scope", "metrics"],
    [
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.CostManagement/query",
      "managementGroup",
      "query",
    ],
  ];
  for (const [path, scope, resourceType] of cases) {
    const c = classifyProviderPath(path);
    assertEquals(
      c.provider && { scope: c.scope, resourceType: c.resourceType },
      {
        scope,
        resourceType,
      },
      path,
    );
  }
});

Deno.test("not provider operations: below resources, operations lists, status", () => {
  const cases: [string, string][] = [
    [
      `${RG}/providers/Microsoft.DocumentDB/mongoClusters/{mongoClusterName}/replicas`,
      "below a resource",
    ],
    [
      `${SUB}/providers/Microsoft.ServiceBus/sku/{sku}/regions`,
      "below a resource",
    ],
    ["/providers/Microsoft.Maps/operations", "the provider's operations list"],
    [
      `${SUB}/providers/Microsoft.Maps/operationResults/{operationId}`,
      "operation status",
    ],
    [
      `${SUB}/providers/Microsoft.ApiManagement/locations/{location}/operationResults/{operationId}`,
      "operation status",
    ],
    [
      `${SUB}/providers/Microsoft.Compute/locations/{location}/bulkCreate/asyncOperations/{asyncOperationId}`,
      "operation status",
    ],
    [
      `${SUB}/providers/Microsoft.Web/locations/{location}/operations/{operationId}`,
      "operation status",
    ],
    [
      `${SUB}/providers/Microsoft.Compute/locations/{location}`,
      "addresses a location, not an operation",
    ],
    [
      `${RG}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.Insights/metrics`,
      "below a resource of another type",
    ],
    [
      `${SUB}/providers/{resourceProviderNamespace}/things`,
      "namespace is a parameter",
    ],
    [`${SUB}/resourcegroups`, "no provider namespace"],
  ];
  for (const [path, reason] of cases) {
    const c = classifyProviderPath(path);
    assertEquals(c.provider ? "provider" : c.reason, reason, path);
  }
});
