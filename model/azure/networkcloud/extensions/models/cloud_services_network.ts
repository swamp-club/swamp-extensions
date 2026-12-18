// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/networkcloud/cloud-services-network
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetworkCloud/cloudServicesNetworks.
 *
 * Upon creation, the additional services that are provided by the platform will be allocated and represented in the status of this resource. All resources associated with this cloud services network will be part of the same layer 2 (L2) isolation domain. At least one service network must be created but may be reused across many virtual machines and/or Hybrid AKS clusters.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/cloudServicesNetworks/{cloudServicesNetworkName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/cloudServicesNetworks/{cloudServicesNetworkName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/cloudServicesNetworks/{cloudServicesNetworkName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/cloudServicesNetworks/{cloudServicesNetworkName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/cloudServicesNetworks",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.NetworkCloud/cloudServicesNetworks",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetworkCloud",
    "resourceType": "cloudServicesNetworks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/cloudServicesNetworks/{cloudServicesNetworkName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "cloudServicesNetworkName": "name",
    },
    "knownApiVersions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "properties.storageOptions",
        "2025-09-01",
        null,
      ],
      [
        "properties.storageOptions.mode",
        "2025-09-01",
        null,
      ],
      [
        "properties.storageOptions.sizeMiB",
        "2025-09-01",
        null,
      ],
      [
        "properties.storageOptions.storageApplianceId",
        "2025-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const EndpointDependencyInput = z.object({
  "domainName": z.string().describe("The domain name of the dependency."),
  "port": z.number().int().describe("The port of this endpoint.").nullish(),
});

const EgressEndpointInput = z.object({
  "category": z.string().describe(
    "The descriptive category name of endpoints accessible by the AKS agent node. For example, azure-resource-management, API server, etc. The platform egress endpoints provided by default will use the category 'default'.",
  ),
  "endpoints": z.array(EndpointDependencyInput).describe(
    "The list of endpoint dependencies.",
  ),
});

const CloudServicesNetworkStorageOptionsInput = z.object({
  "mode": z.string().describe(
    "The indicator to enable shared storage on the cloud services network. If not specified, the allocation will align with the standard storage enablement. Known values: None, Standard.",
  ).nullish(),
  "sizeMiB": z.number().int().describe(
    "The requested storage allocation for the volume in Mebibytes.",
  ).nullish(),
  "storageApplianceId": z.string().describe(
    "The resource ID of the storage appliance that hosts the storage.",
  ).nullish(),
});

const CloudServicesNetworkPropertiesInput = z.object({
  "additionalEgressEndpoints": z.array(EgressEndpointInput).describe(
    "The list of egress endpoints. This allows for connection from a Hybrid AKS cluster to the specified endpoint.",
  ).nullish(),
  "enableDefaultEgressEndpoints": z.string().describe(
    "The indicator of whether the platform default endpoints are allowed for the egress traffic. Known values: True, False.",
  ).nullish(),
  "storageOptions": CloudServicesNetworkStorageOptionsInput.describe(
    "The storage options for the cloud services network.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone, CustomLocation.",
  ),
});

const EndpointDependencyCreate: z.ZodType = z.object({
  "domainName": z.string().nullish(),
  "port": z.number().int().nullish(),
});

const EgressEndpointCreate: z.ZodType = z.object({
  "category": z.string().nullish(),
  "endpoints": z.array(EndpointDependencyCreate).nullish(),
});

const CloudServicesNetworkStorageOptionsCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "sizeMiB": z.number().int().nullish(),
  "storageApplianceId": z.string().nullish(),
});

const CloudServicesNetworkPropertiesCreate: z.ZodType = z.object({
  "additionalEgressEndpoints": z.array(EgressEndpointCreate).nullish(),
  "enableDefaultEgressEndpoints": z.string().nullish(),
  "storageOptions": CloudServicesNetworkStorageOptionsCreate.nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const EndpointDependencyUpdate: z.ZodType = z.object({
  "domainName": z.string().nullish(),
  "port": z.number().int().nullish(),
});

const EgressEndpointUpdate: z.ZodType = z.object({
  "category": z.string().nullish(),
  "endpoints": z.array(EndpointDependencyUpdate).nullish(),
});

const CloudServicesNetworkStorageOptionsPatchUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "sizeMiB": z.number().int().nullish(),
  "storageApplianceId": z.string().nullish(),
});

const CloudServicesNetworkPatchPropertiesUpdate: z.ZodType = z.object({
  "additionalEgressEndpoints": z.array(EgressEndpointUpdate).nullish(),
  "enableDefaultEgressEndpoints": z.string().nullish(),
  "storageOptions": CloudServicesNetworkStorageOptionsPatchUpdate.nullish(),
});

const SystemData = z.looseObject({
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

const EndpointDependency = z.looseObject({
  "domainName": z.string().describe("The domain name of the dependency.")
    .nullish(),
  "port": z.number().int().describe("The port of this endpoint.").nullish(),
});

const EgressEndpoint = z.looseObject({
  "category": z.string().describe(
    "The descriptive category name of endpoints accessible by the AKS agent node. For example, azure-resource-management, API server, etc. The platform egress endpoints provided by default will use the category 'default'.",
  ).nullish(),
  "endpoints": z.array(EndpointDependency).describe(
    "The list of endpoint dependencies.",
  ).nullish(),
});

const CloudServicesNetworkStorageOptions = z.looseObject({
  "mode": z.string().describe(
    "The indicator to enable shared storage on the cloud services network. If not specified, the allocation will align with the standard storage enablement.",
  ).nullish(),
  "sizeMiB": z.number().int().describe(
    "The requested storage allocation for the volume in Mebibytes.",
  ).nullish(),
  "storageApplianceId": z.string().describe(
    "The resource ID of the storage appliance that hosts the storage.",
  ).nullish(),
});

const CloudServicesNetworkStorageStatus = z.looseObject({
  "mode": z.string().describe(
    "The indicator of if shared storage is enabled on the cloud services network.",
  ).nullish(),
  "sizeMiB": z.number().int().describe(
    "The size in Mebibytes of the storage allocation.",
  ).nullish(),
  "status": z.string().describe(
    "The status of the storage allocation for the cloud services network.",
  ).nullish(),
  "statusMessage": z.string().describe(
    "The description for the status of the shared storage.",
  ).nullish(),
  "volumeId": z.string().describe(
    "The resource ID of the volume created to host the shared storage.",
  ).nullish(),
});

const CloudServicesNetworkProperties = z.looseObject({
  "additionalEgressEndpoints": z.array(EgressEndpoint).describe(
    "The list of egress endpoints. This allows for connection from a Hybrid AKS cluster to the specified endpoint.",
  ).nullish(),
  "enableDefaultEgressEndpoints": z.string().describe(
    "The indicator of whether the platform default endpoints are allowed for the egress traffic.",
  ).nullish(),
  "storageOptions": CloudServicesNetworkStorageOptions.describe(
    "The storage options for the cloud services network.",
  ).nullish(),
  "associatedResourceIds": z.array(z.string()).describe(
    "The list of resource IDs for the other Microsoft.NetworkCloud resources that have attached this network.",
  ).nullish(),
  "clusterId": z.string().describe(
    "The resource ID of the Network Cloud cluster this cloud services network is associated with.",
  ).nullish(),
  "detailedStatus": z.string().describe(
    "The more detailed status of the cloud services network.",
  ).nullish(),
  "detailedStatusMessage": z.string().describe(
    "The descriptive message about the current detailed status.",
  ).nullish(),
  "enabledEgressEndpoints": z.array(EgressEndpoint).describe(
    "The full list of additional and default egress endpoints that are currently enabled.",
  ).nullish(),
  "hybridAksClustersAssociatedIds": z.array(z.string()).describe(
    "Field Deprecated. These fields will be empty/omitted. The list of Hybrid AKS cluster resource IDs that are associated with this cloud services network.",
  ).nullish(),
  "interfaceName": z.string().describe(
    "The name of the interface that will be present in the virtual machine to represent this network.",
  ).nullish(),
  "storageStatus": CloudServicesNetworkStorageStatus.describe(
    "The storage status for the cloud services network.",
  ).nullish(),
  "virtualMachinesAssociatedIds": z.array(z.string()).describe(
    "Field Deprecated. These fields will be empty/omitted. The list of virtual machine resource IDs, excluding any Hybrid AKS virtual machines, that are currently using this cloud services network.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the cloud services network.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const CloudServicesNetwork = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the cloud services network.")
    .nullish(),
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
  "properties": CloudServicesNetworkProperties.describe(
    "The list of the resource properties.",
  ).nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the resource. This property is required when creating the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": CloudServicesNetworkPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": CloudServicesNetworkPatchPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "extendedLocation"];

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
    "Name of the cloud-services-network (path parameter cloudServicesNetworkName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "additionalEgressEndpoints": z.array(EgressEndpointInput).describe(
      "The list of egress endpoints. This allows for connection from a Hybrid AKS cluster to the specified endpoint.",
    ).nullish(),
    "enableDefaultEgressEndpoints": z.string().describe(
      "The indicator of whether the platform default endpoints are allowed for the egress traffic. Known values: True, False.",
    ).nullish(),
    "storageOptions": z.object({
      "mode": z.string().describe(
        "The indicator to enable shared storage on the cloud services network. If not specified, the allocation will align with the standard storage enablement. Known values: None, Standard.",
      ).nullish(),
      "sizeMiB": z.number().int().describe(
        "The requested storage allocation for the volume in Mebibytes.",
      ).nullish(),
      "storageApplianceId": z.string().describe(
        "The resource ID of the storage appliance that hosts the storage.",
      ).nullish(),
    }).describe("The storage options for the cloud services network.")
      .nullish(),
  }).describe("The list of the resource properties.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of the resource. This property is required when creating the resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.NetworkCloud/cloudServicesNetworks. Registered at `@swamp/azure/networkcloud/cloud-services-network`. */
export const model = {
  type: "@swamp/azure/networkcloud/cloud-services-network",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.NetworkCloud/cloudServicesNetworks as last read from Azure",
      schema: CloudServicesNetwork,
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
        "A cloud-services-network found by list, named from its ARM ID",
      schema: CloudServicesNetwork,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cloud-services-network, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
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
      description: "Get properties of the provided cloud services network.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud-services-network is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update properties of the provided cloud services network, or update the tags associated with it. Properties and tag updates can be done independently.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the provided cloud services network.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cloud-services-network resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation. Example: '$top=10'.",
        ).optional(),
        "$skipToken": z.string().describe(
          "The opaque token that the server returns to indicate where to continue listing resources from. This is used for paging through large result sets.",
        ).optional(),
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
