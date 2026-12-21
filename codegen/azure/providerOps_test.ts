import { assertEquals } from "@std/assert";
import {
  classifyProviderPath,
  isNestedOperation,
  type ProviderScope,
  providerTarget,
  spanningParameters,
} from "./providerOps.ts";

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

Deno.test("nested operations: below a resource, not HEAD, not status or provider-level", () => {
  const cases: [string, string, boolean][] = [
    [
      "GET",
      `${RG}/providers/Microsoft.DocumentDB/mongoClusters/{mongoClusterName}/privateLinkResources`,
      true,
    ],
    [
      "POST",
      `${RG}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/refreshContainers`,
      true,
    ],
    [
      "PUT",
      `${RG}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/policy`,
      true,
    ],
    [
      "POST",
      `${RG}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.Insights/diagnose`,
      true,
    ],
    [
      "HEAD",
      `${RG}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}`,
      false,
    ],
    [
      "GET",
      `${SUB}/providers/Microsoft.Web/locations/{location}/operations/{operationId}`,
      false,
    ],
    ["POST", `${SUB}/providers/Microsoft.Storage/checkNameAvailability`, false],
  ];
  for (const [verb, path, nested] of cases) {
    assertEquals(isNestedOperation(verb, path), nested, `${verb} ${path}`);
  }
});

Deno.test("providerTarget: the namespace after the last /providers/, and the type its path names", () => {
  assertEquals(
    providerTarget(
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountId}/providers/Microsoft.Consumption/charges",
    ),
    { namespace: "Microsoft.Consumption", resourceType: "charges" },
  );
  assertEquals(
    providerTarget(
      `${SUB}/providers/Microsoft.PolicyInsights/policyStates/{policyStatesResource}/queryResults`,
    ),
    {
      namespace: "Microsoft.PolicyInsights",
      resourceType: "policyStates/queryResults",
    },
  );
  assertEquals(
    providerTarget(`${SUB}/providers/{resourceProviderNamespace}/things`),
    null,
  );
});

Deno.test("spanningParameters: mid-path parameters whose value may span segments or be empty", () => {
  assertEquals(
    spanningParameters(
      `${RG}/providers/{resourceProviderNamespace}/{parentResourcePath}/{resourceType}/{resourceName}/providers/Microsoft.Authorization/roleAssignments`,
    ),
    ["parentResourcePath", "resourceType"],
  );
  // The newer form: resourceType after the namespace spans (servers/databases).
  assertEquals(
    spanningParameters(
      `${RG}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}/providers/Microsoft.Authorization/roleAssignments`,
    ),
    ["resourceType"],
  );
  assertEquals(
    spanningParameters(
      `${RG}/providers/Microsoft.DigitalTwins/digitalTwinsInstances/{resourceName}/privateLinkResources/{resourceId}`,
    ),
    [],
  );
  // After a literal segment, resourceType names one type.
  assertEquals(
    spanningParameters(
      `${SUB}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/resourcetypeRegistrations/{resourceType}`,
    ),
    [],
  );
  // A leading scope is filled whole already.
  assertEquals(
    spanningParameters("/{resourceUri}/providers/Microsoft.Insights/metrics"),
    [],
  );
  assertEquals(
    spanningParameters(
      `${SUB}/providers/Microsoft.Compute/locations/{location}/publishers/{publisherName}/types`,
    ),
    [],
  );
});
