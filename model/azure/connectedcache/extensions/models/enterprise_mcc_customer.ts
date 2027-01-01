// Copyright (C) 2027 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

// Auto-generated extension model for @swamp/azure/connectedcache/enterprise-mcc-customer
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ConnectedCache/enterpriseMccCustomers.
 *
 * Represents the high level Nodes needed to provision customer resources
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  createOrReplace,
  deleteResource,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedCache/enterpriseMccCustomers/{customerResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-11-30-preview",
      "2023-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedCache/enterpriseMccCustomers/{customerResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-11-30-preview",
      "2023-05-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedCache/enterpriseMccCustomers/{customerResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-11-30-preview",
      "2023-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedCache/enterpriseMccCustomers/{customerResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2024-11-30-preview",
      "2023-05-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedCache/enterpriseMccCustomers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-11-30-preview",
      "2023-05-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ConnectedCache/enterpriseMccCustomers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-11-30-preview",
      "2023-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ConnectedCache",
    "resourceType": "enterpriseMccCustomers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedCache/enterpriseMccCustomers/{customerResourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "customerResourceName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-11-30-preview",
      "2023-05-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const CustomerEntityInput: z.ZodType = z.object({
  "fullyQualifiedResourceId": z.string().describe(
    "Customer resource Azure fully qualified resource Id.",
  ).nullish(),
  "customerName": z.string().describe("Customer resource name.").nullish(),
  "contactEmail": z.string().describe("Customer resource contact email.")
    .nullish(),
  "contactPhone": z.string().describe("Customer resource contact phone.")
    .nullish(),
  "contactName": z.string().describe("Customer resource contact full name.")
    .nullish(),
  "isEntitled": z.boolean().describe(
    "Customer resource entitlement flag as boolean.",
  ).nullish(),
  "releaseVersion": z.number().int().describe(
    "Customer resource Mcc release version.",
  ).nullish(),
  "clientTenantId": z.string().describe(
    "Customer resource client tenant Id of subscription.",
  ).nullish(),
  "isEnterpriseManaged": z.boolean().describe(
    "Customer resource flag for enterprise management as boolean.",
  ).nullish(),
  "shouldMigrate": z.boolean().describe("Customer resource flag for migration.")
    .nullish(),
  "resendSignupCode": z.boolean().describe(
    "Customer resource flag for resending signup code as boolean.",
  ).nullish(),
  "verifySignupCode": z.boolean().describe(
    "Customer resource flag for requiring verification of signup code as boolean.",
  ).nullish(),
  "verifySignupPhrase": z.string().meta({ sensitive: true }).describe(
    "Customer resource phrase for verifying signup.",
  ).nullish(),
});

const AdditionalCustomerPropertiesInput: z.ZodType = z.object({
  "customerEmail": z.string().describe("Customer resource contact email.")
    .nullish(),
  "customerTransitAsn": z.string().describe(
    "Customer resource transit Asn (autonomous system number).",
  ).nullish(),
  "customerTransitState": z.string().describe(
    "Customer resource transit state. Known values: NoTransit, CombinedTransit, TransitOnly.",
  ).nullish(),
  "customerAsn": z.string().describe(
    "Customer resource Asn (autonomous system number).",
  ).nullish(),
  "customerEntitlementSkuId": z.string().describe(
    "Customer resource entitlement Sku Id.",
  ).nullish(),
  "customerEntitlementSkuGuid": z.string().describe(
    "Customer resource entitlement Sku Guid.",
  ).nullish(),
  "customerEntitlementSkuName": z.string().describe(
    "Customer resource entitlement Sku name.",
  ).nullish(),
  "customerEntitlementExpiration": z.string().describe(
    "Customer resource entitlement expiration date string.",
  ).nullish(),
  "optionalProperty1": z.string().describe(
    "Optional property #1 of Mcc response object.",
  ).nullish(),
  "optionalProperty2": z.string().describe(
    "Optional property #2 of Mcc response object.",
  ).nullish(),
  "optionalProperty3": z.string().describe(
    "Optional property #3 of Mcc response object.",
  ).nullish(),
  "optionalProperty4": z.string().describe(
    "Optional property #4 of Mcc response object.",
  ).nullish(),
  "optionalProperty5": z.string().describe(
    "Optional property #5 of Mcc response object.",
  ).nullish(),
});

const CustomerPropertyInput: z.ZodType = z.object({
  "customer": CustomerEntityInput.describe(
    "Mcc customer resource (customer entity).",
  ).nullish(),
  "additionalCustomerProperties": AdditionalCustomerPropertiesInput.describe(
    "Mcc customer resource additional properties.",
  ).nullish(),
});

const CustomerEntityCreate: z.ZodType = z.object({
  "fullyQualifiedResourceId": z.string().nullish(),
  "customerName": z.string().nullish(),
  "contactEmail": z.string().nullish(),
  "contactPhone": z.string().nullish(),
  "contactName": z.string().nullish(),
  "isEntitled": z.boolean().nullish(),
  "releaseVersion": z.number().int().nullish(),
  "clientTenantId": z.string().nullish(),
  "isEnterpriseManaged": z.boolean().nullish(),
  "shouldMigrate": z.boolean().nullish(),
  "resendSignupCode": z.boolean().nullish(),
  "verifySignupCode": z.boolean().nullish(),
  "verifySignupPhrase": z.string().nullish(),
});

const AdditionalCustomerPropertiesCreate: z.ZodType = z.object({
  "customerEmail": z.string().nullish(),
  "customerTransitAsn": z.string().nullish(),
  "customerTransitState": z.string().nullish(),
  "customerAsn": z.string().nullish(),
  "customerEntitlementSkuId": z.string().nullish(),
  "customerEntitlementSkuGuid": z.string().nullish(),
  "customerEntitlementSkuName": z.string().nullish(),
  "customerEntitlementExpiration": z.string().nullish(),
  "optionalProperty1": z.string().nullish(),
  "optionalProperty2": z.string().nullish(),
  "optionalProperty3": z.string().nullish(),
  "optionalProperty4": z.string().nullish(),
  "optionalProperty5": z.string().nullish(),
});

const CustomerPropertyCreate: z.ZodType = z.object({
  "customer": CustomerEntityCreate.nullish(),
  "additionalCustomerProperties": AdditionalCustomerPropertiesCreate.nullish(),
});

const SystemData: z.ZodType = z.looseObject({
  "createdBy": z.string().describe("The identity that created the resource.")
    .nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource.",
  ).nullish(),
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "The identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The timestamp of resource last modification (UTC)",
  ).nullish(),
});

const CustomerEntity: z.ZodType = z.looseObject({
  "fullyQualifiedResourceId": z.string().describe(
    "Customer resource Azure fully qualified resource Id.",
  ).nullish(),
  "customerId": z.string().describe("Customer resource Guid Id.").nullish(),
  "customerName": z.string().describe("Customer resource name.").nullish(),
  "contactEmail": z.string().describe("Customer resource contact email.")
    .nullish(),
  "contactPhone": z.string().describe("Customer resource contact phone.")
    .nullish(),
  "contactName": z.string().describe("Customer resource contact full name.")
    .nullish(),
  "isEntitled": z.boolean().describe(
    "Customer resource entitlement flag as boolean.",
  ).nullish(),
  "releaseVersion": z.number().int().describe(
    "Customer resource Mcc release version.",
  ).nullish(),
  "createAsyncOperationId": z.string().describe(
    "Customer resource create async operation Id.",
  ).nullish(),
  "deleteAsyncOperationId": z.string().describe(
    "Customer resource deletion async operation Id.",
  ).nullish(),
  "clientTenantId": z.string().describe(
    "Customer resource client tenant Id of subscription.",
  ).nullish(),
  "synchWithAzureAttemptsCount": z.number().int().describe(
    "Customer resource sync attempts.",
  ).nullish(),
  "lastSyncWithAzureTimestamp": z.string().describe(
    "Customer resource last Azure sync timestamp.",
  ).nullish(),
  "isEnterpriseManaged": z.boolean().describe(
    "Customer resource flag for enterprise management as boolean.",
  ).nullish(),
  "shouldMigrate": z.boolean().describe("Customer resource flag for migration.")
    .nullish(),
  "resendSignupCode": z.boolean().describe(
    "Customer resource flag for resending signup code as boolean.",
  ).nullish(),
  "verifySignupCode": z.boolean().describe(
    "Customer resource flag for requiring verification of signup code as boolean.",
  ).nullish(),
  "verifySignupPhrase": z.string().meta({ sensitive: true }).describe(
    "Customer resource phrase for verifying signup.",
  ).nullish(),
});

const AdditionalCustomerProperties: z.ZodType = z.looseObject({
  "peeringDbLastUpdateTime": z.string().describe(
    "Customer resource last PeeringDB update timestamp.",
  ).nullish(),
  "customerPropertiesOverviewCacheEfficiency": z.number().describe(
    "Customer resource cache efficiency.",
  ).nullish(),
  "customerPropertiesOverviewAverageEgressMbps": z.number().describe(
    "Customer resource average egress in Mbps.",
  ).nullish(),
  "customerPropertiesOverviewAverageMissMbps": z.number().describe(
    "Customer resource average cache miss throughput in Mbps.",
  ).nullish(),
  "customerPropertiesOverviewEgressMbpsMax": z.number().describe(
    "Customer resource maximum egress in Mbps.",
  ).nullish(),
  "customerPropertiesOverviewEgressMbpsMaxDateTime": z.string().describe(
    "Customer resource peak egress timestamp.",
  ).nullish(),
  "customerPropertiesOverviewMissMbpsMax": z.number().describe(
    "Customer resource maximum cache miss throughput in Mbps.",
  ).nullish(),
  "customerPropertiesOverviewMissMbpsMaxDateTime": z.string().describe(
    "Customer resource peak cache miss throughput timestamp.",
  ).nullish(),
  "customerPropertiesOverviewCacheNodesHealthyCount": z.number().int().describe(
    "Customer resource total healthy cache nodes.",
  ).nullish(),
  "customerPropertiesOverviewCacheNodesUnhealthyCount": z.number().int()
    .describe("Customer resource total unhealthy cache nodes.").nullish(),
  "signupStatus": z.boolean().describe(
    "Customer resource signup status as boolean.",
  ).nullish(),
  "signupStatusCode": z.number().int().describe(
    "Customer resource signup status as integer code.",
  ).nullish(),
  "signupStatusText": z.string().describe(
    "Customer resource signup status as string text.",
  ).nullish(),
  "signupPhaseStatusCode": z.number().int().describe(
    "Customer resource signup phase status code as integer.",
  ).nullish(),
  "signupPhaseStatusText": z.string().describe(
    "Customer resource signup phase status as string text.",
  ).nullish(),
  "peeringDbLastUpdateDate": z.string().describe(
    "Customer resource last PeeringDB update timestamp.",
  ).nullish(),
  "customerOrgName": z.string().describe(
    "Customer resource owner organization name.",
  ).nullish(),
  "customerEmail": z.string().describe("Customer resource contact email.")
    .nullish(),
  "customerTransitAsn": z.string().describe(
    "Customer resource transit Asn (autonomous system number).",
  ).nullish(),
  "customerTransitState": z.string().describe(
    "Customer resource transit state.",
  ).nullish(),
  "customerAsn": z.string().describe(
    "Customer resource Asn (autonomous system number).",
  ).nullish(),
  "customerAsnEstimatedEgressPeekGbps": z.number().describe(
    "Customer resource estimated Asn peering peak in Gbps.",
  ).nullish(),
  "customerEntitlementSkuId": z.string().describe(
    "Customer resource entitlement Sku Id.",
  ).nullish(),
  "customerEntitlementSkuGuid": z.string().describe(
    "Customer resource entitlement Sku Guid.",
  ).nullish(),
  "customerEntitlementSkuName": z.string().describe(
    "Customer resource entitlement Sku name.",
  ).nullish(),
  "customerEntitlementExpiration": z.string().describe(
    "Customer resource entitlement expiration date string.",
  ).nullish(),
  "optionalProperty1": z.string().describe(
    "Optional property #1 of Mcc response object.",
  ).nullish(),
  "optionalProperty2": z.string().describe(
    "Optional property #2 of Mcc response object.",
  ).nullish(),
  "optionalProperty3": z.string().describe(
    "Optional property #3 of Mcc response object.",
  ).nullish(),
  "optionalProperty4": z.string().describe(
    "Optional property #4 of Mcc response object.",
  ).nullish(),
  "optionalProperty5": z.string().describe(
    "Optional property #5 of Mcc response object.",
  ).nullish(),
});

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const CustomerProperty: z.ZodType = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Unknown"),
    z.literal("Accepted"),
    z.literal("Upgrading"),
    z.literal("Deleting"),
  ]).describe("The provisioned state of the resource").nullish(),
  "customer": CustomerEntity.describe(
    "Mcc customer resource (customer entity).",
  ).nullish(),
  "additionalCustomerProperties": AdditionalCustomerProperties.describe(
    "Mcc customer resource additional properties.",
  ).nullish(),
  "statusCode": z.string().describe("Mcc response status code.").nullish(),
  "statusText": z.string().describe(
    "Mcc response status text as string for retrieving status details.",
  ).nullish(),
  "statusDetails": z.string().describe(
    "Mcc response status details for retrieving response inner details.",
  ).nullish(),
  "status": z.string().describe("HTTP error status code.").nullish(),
  "error": ErrorDetail.describe("Mcc response error details.").nullish(),
});

const EnterpriseMccCustomerResource: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Customer resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": CustomerProperty.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": CustomerPropertyCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "name": z.string().describe(
    "Name of the enterprise-mcc-customer (path parameter customerResourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": CustomerPropertyInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ConnectedCache/enterpriseMccCustomers. Registered at `@swamp/azure/connectedcache/enterprise-mcc-customer`. */
export const model = {
  type: "@swamp/azure/connectedcache/enterprise-mcc-customer",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2027.01.01.1",
      description:
        "Descriptions or types updated from the specs; stored attributes need no change",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ConnectedCache/enterpriseMccCustomers as last read from Azure",
      schema: EnterpriseMccCustomerResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    item: {
      description:
        "A enterprise-mcc-customer found by list, named from its ARM ID",
      schema: EnterpriseMccCustomerResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the enterprise-mcc-customer, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        createOrReplace(
          context,
          RESOURCE,
          OPS.create,
          CREATE_BODY,
          REQUIRED,
          args,
        ),
    },
    get: {
      description:
        "Gets the enterprise mcc customer resource information using this get call",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the enterprise-mcc-customer is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "This api updates an existing enterprise mcc customer resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "This api deletes an existing enterprise mcc customer resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List enterprise-mcc-customer resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
      }),
      execute: (
        args: Record<string, unknown> & { listOperation: string },
        context: ModelContext,
      ) =>
        listResources(
          context,
          RESOURCE,
          OPS["list:" + args.listOperation],
          args,
        ),
    },
  },
};
